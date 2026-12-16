/* Night sky + two realistic 3D hearts. Everything is optional: any failure leaves the CSS/SVG fallback in place.
   Listens to `hh:state` ({stage:'intro'|'quiz'|'hand'|'res', progress:0..1, score, active, pulse}) fired by app.js. */
(async () => {
  const root = document.documentElement;
  try {
    const canvas = document.getElementById('sky');
    if (!canvas || !window.WebGLRenderingContext) return;
    const [THREE, env, utils] = await Promise.all([
      import('three'),
      import('three/addons/environments/RoomEnvironment.js'),
      import('three/addons/utils/BufferGeometryUtils.js')
    ]);
    start(THREE, env.RoomEnvironment, utils.mergeVertices, canvas);
  } catch (err) {
    root.classList.remove('try3d', 'has3d');
    console.warn('3D scene unavailable, CSS fallback in use.', err);
  }

  function start(THREE, RoomEnvironment, mergeVertices, canvas) {
    const rmq = matchMedia('(prefers-reduced-motion: reduce)');
    let RM = rmq.matches;
    let dirty = true;
    rmq.addEventListener && rmq.addEventListener('change', e => { RM = e.matches; uni.uTw.value = RM ? 0 : 1; dirty = true; });

    const small = () => innerWidth < 700;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const easeOut = t => 1 - Math.pow(1 - t, 3);
    const easeSm = t => t * t * (3 - 2 * t);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.autoClear = false;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    root.classList.add('try3d'); // lets the layout reserve the heart bands while the first frame is prepared

    let W = innerWidth, H = innerHeight, dpr = 1, K = 1;
    const D = 18, FOV = 30;
    const camera = new THREE.PerspectiveCamera(FOV, W / H, .1, 100);
    camera.position.set(0, 0, D);
    const skyCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    /* ---------- sky: milky way, stars, shooting star ---------- */
    const skyScene = new THREE.Scene();
    const uni = {
      uRes: { value: new THREE.Vector2(W, H) },
      uTime: { value: 0 },
      uTw: { value: RM ? 0 : 1 },
      uDpr: { value: 1 }
    };

    const mw = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: { uRes: uni.uRes, uShift: { value: new THREE.Vector2() } },
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `precision highp float;varying vec2 vUv;uniform vec2 uRes,uShift;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
void main(){
  vec2 px=vec2(vUv.x,1.-vUv.y)*uRes+uShift;float m=max(uRes.x,uRes.y);
  vec2 q=(px-uRes*.5)/m;float an=-.62;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q;
  float band=exp(-pow(q.y/.17,2.));
  float d=fbm(q*5.+vec2(0.,3.))*1.1;
  float dust=smoothstep(.45,.75,fbm(q*9.+7.));
  float a=band*(.25+.75*d)*(1.-.55*dust*band)*.30;
  vec3 c=mix(vec3(.45,.5,.95),vec3(.95,.6,.85),fbm(q*3.+2.));
  gl_FragColor=vec4(c,a);
}`
    }));
    mw.frustumCulled = false;
    skyScene.add(mw);

    const starVS = `uniform vec2 uRes,uOff;uniform float uTime,uTw,uDpr,uBase;attribute vec4 aData;varying float vA;varying vec3 vC;
void main(){
  vec2 p=position.xy*uRes+uOff;p=mod(p+40.,uRes+80.)-40.;
  gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);
  float tw=.55+.45*sin(uTime*aData.z+aData.y);tw=mix(1.,tw,uTw);
  vA=uBase*tw;gl_PointSize=aData.x*uDpr*mix(1.,.82+.3*tw,uTw);
  float t=aData.w;vC=t<.6?vec3(.88,.92,1.):t<.85?vec3(1.,.9,.74):vec3(.7,.8,1.);
}`;
    const starFS = 'precision mediump float;varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,0.,d);gl_FragColor=vec4(vC,vA*a*a);}';
    const nStars = small() ? 1200 : 3200;
    const layers = [
      { share: .55, size: [1.2, 2.1], par: 4, scr: .02, base: .75 },
      { share: .30, size: [1.6, 2.9], par: 10, scr: .05, base: .85 },
      { share: .15, size: [2.2, 4.4], par: 20, scr: .1, base: .95 }
    ].map(L => {
      const n = Math.round(nStars * L.share), pos = new Float32Array(n * 3), dat = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) {
        pos[i * 3] = Math.random(); pos[i * 3 + 1] = Math.random();
        const bright = Math.pow(Math.random(), 2.2);
        dat[i * 4] = L.size[0] + (L.size[1] - L.size[0]) * bright;
        dat[i * 4 + 1] = Math.random() * 6.283;
        dat[i * 4 + 2] = .6 + Math.random() * 2.4;
        dat[i * 4 + 3] = Math.random();
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aData', new THREE.BufferAttribute(dat, 4));
      const m = new THREE.ShaderMaterial({
        uniforms: { uRes: uni.uRes, uTime: uni.uTime, uTw: uni.uTw, uDpr: uni.uDpr, uOff: { value: new THREE.Vector2() }, uBase: { value: L.base } },
        vertexShader: starVS, fragmentShader: starFS, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const pts = new THREE.Points(g, m); pts.frustumCulled = false; skyScene.add(pts);
      return Object.assign(L, { m });
    });

    const shootGeo = new THREE.PlaneGeometry(1, 1);
    const shootMat = new THREE.ShaderMaterial({
      uniforms: { uRes: uni.uRes, uHead: { value: new THREE.Vector2() }, uDir: { value: new THREE.Vector2(1, 0) }, uLen: { value: 120 }, uWid: { value: 2.2 }, uAlpha: { value: 0 } },
      transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform vec2 uRes,uHead,uDir;uniform float uLen,uWid;varying float vT;varying float vS;
void main(){float t=position.x+.5;vT=t;vS=position.y*2.;vec2 pe=vec2(-uDir.y,uDir.x);
vec2 p=uHead-uDir*uLen*t+pe*position.y*uWid*(1.-t*.8);gl_Position=vec4(p.x/uRes.x*2.-1.,1.-p.y/uRes.y*2.,0.,1.);}`,
      fragmentShader: 'precision mediump float;varying float vT;varying float vS;uniform float uAlpha;void main(){float a=pow(1.-vT,2.4)*(1.-abs(vS))*uAlpha;gl_FragColor=vec4(.86,.93,1.,a);}'
    });
    const shooter = new THREE.Mesh(shootGeo, shootMat); shooter.frustumCulled = false; shooter.visible = false; skyScene.add(shooter);
    let shot = null, nextShot = 3 + Math.random() * 4;

    /* ---------- hearts ---------- */
    const scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
    if ('environmentIntensity' in scene) scene.environmentIntensity = .7;
    const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(1.5, 2.5, 6); scene.add(key);
    const rim = new THREE.DirectionalLight(0xb9c6ff, 2.6); rim.position.set(-3, 2.5, -5); scene.add(rim);
    const rim2 = new THREE.DirectionalLight(0xffb59a, 1.8); rim2.position.set(4, -1.5, -4); scene.add(rim2);

    /* inflated "pillow" heart: the outline is scaled towards its centre ring by ring while z follows a sphere profile,
       which gives a smooth, puffy body with a round edge and a groove at the cleft (no bevel artefacts at the tip) */
    function heartGeometry() {
      const S = 200, M = 56, T = .52, cy = -.1;
      let c = [];
      for (let i = 0; i < S; i++) {
        const t = i / S * Math.PI * 2;
        c.push([16 * Math.pow(Math.sin(t), 3) / 16, (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 - cy]);
      }
      for (let k = 0; k < 3; k++) c = c.map((p, i) => { const a = c[(i + S - 1) % S], b = c[(i + 1) % S]; return [a[0] * .25 + p[0] * .5 + b[0] * .25, a[1] * .25 + p[1] * .5 + b[1] * .25]; });
      const pos = [], idx = [];
      for (let j = 0; j <= M; j++) {
        const ph = j / M * Math.PI, r = Math.sin(ph), z = T * Math.cos(ph);
        for (let i = 0; i < S; i++) pos.push(c[i][0] * r, c[i][1] * r, z);
      }
      for (let j = 0; j < M; j++) for (let i = 0; i < S; i++) {
        const a = j * S + i, b = j * S + (i + 1) % S, d = (j + 1) * S + i, e = (j + 1) * S + (i + 1) % S;
        idx.push(a, d, b, b, d, e);
      }
      let g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g = mergeVertices(g, 1e-5);
      g.computeVertexNormals();
      g.computeBoundingBox();
      const w = g.boundingBox.max.x - g.boundingBox.min.x, ctr = g.boundingBox.getCenter(new THREE.Vector3());
      g.translate(-ctr.x, -ctr.y, -ctr.z);
      g.scale(1 / w, 1 / w, 1 / w);
      return g;
    }
    const geo = heartGeometry();
    const COL = { a: new THREE.Color(0xff4f7b), b: new THREE.Color(0x3fd1c4), ma: new THREE.Color(0xe02a5c), mb: new THREE.Color(0x12b0a2), fuse: new THREE.Color(0xd0409e), peach: new THREE.Color(0xffab8c) };
    const mkMat = c => new THREE.MeshPhysicalMaterial({
      color: c, roughness: .25, metalness: 0, clearcoat: 1, clearcoatRoughness: .1,
      sheen: .6, sheenRoughness: .5, sheenColor: c.clone().lerp(new THREE.Color(1, 1, 1), .25),
      emissive: c, emissiveIntensity: .1, envMapIntensity: .8
    });

    function radialTex(stops) {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      stops.forEach(s => g.addColorStop(s[0], s[1]));
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    }
    const glowTex = radialTex([[0, 'rgba(255,255,255,1)'], [.25, 'rgba(255,255,255,.45)'], [.6, 'rgba(255,255,255,.1)'], [1, 'rgba(255,255,255,0)']]);
    const sparkTex = radialTex([[0, 'rgba(255,255,255,1)'], [.2, 'rgba(255,255,255,.7)'], [.5, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]);
    const heartTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const x = c.getContext('2d'); x.translate(32, 33); x.scale(1.5, -1.5); x.fillStyle = '#fff'; x.shadowColor = '#fff'; x.shadowBlur = 5;
      x.beginPath();
      for (let i = 0; i <= 60; i++) { const t = i / 60 * Math.PI * 2; const px = 16 * Math.pow(Math.sin(t), 3) / 1.1, py = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 1.1 - 2; i ? x.lineTo(px, py) : x.moveTo(px, py); }
      x.fill();
      return new THREE.CanvasTexture(c);
    })();

    const hearts = [0, 1].map(i => {
      const color = i ? COL.b : COL.a, mcol = i ? COL.mb : COL.ma;
      const mat = mkMat(mcol.clone());
      const mesh = new THREE.Mesh(geo, mat); scene.add(mesh);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: color.clone(), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, opacity: .5, toneMapped: false }));
      scene.add(glow);
      return { mesh, mat, glow, base: mcol, gcol: color, gl: .6, pulse: 0 };
    });
    const flashSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xfff1e6, blending: THREE.AdditiveBlending, transparent: true, depthTest: false, depthWrite: false, opacity: 0, toneMapped: false }));
    flashSprite.renderOrder = 20; scene.add(flashSprite);

    /* burst particles (px space, converted each frame) */
    function mkParticles(n, tex) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(n), 1));
      g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(n), 1));
      const m = new THREE.ShaderMaterial({
        uniforms: { map: { value: tex }, uDpr: uni.uDpr }, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
        vertexShader: 'attribute vec3 aColor;attribute float aAlpha,aSize;uniform float uDpr;varying vec3 vC;varying float vA;void main(){vC=aColor;vA=aAlpha;gl_PointSize=aSize*uDpr;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'precision mediump float;uniform sampler2D map;varying vec3 vC;varying float vA;void main(){vec4 t=texture2D(map,gl_PointCoord);gl_FragColor=vec4(vC,t.a*vA);}'
      });
      const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.renderOrder = 21; pts.visible = false; scene.add(pts);
      return { pts, n, d: [], g };
    }
    const pHearts = mkParticles(48, heartTex), pSparks = mkParticles(96, sparkTex);

    function burst(cx, cy, size) {
      const cols = [COL.a, COL.b, COL.peach, new THREE.Color(1, 1, 1)];
      for (const P of [pHearts, pSparks]) {
        P.d = [];
        for (let i = 0; i < P.n; i++) {
          const a = Math.random() * 6.283, sp = (P === pHearts ? 110 : 160) + Math.random() * 330;
          const c = cols[Math.floor(Math.random() * cols.length)];
          P.d.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 40, age: 0, life: 1.0 + Math.random() * .9, size: P === pHearts ? 12 + Math.random() * 16 : 5 + Math.random() * 12, c });
        }
        P.pts.visible = true;
      }
    }
    function stepParticles(P, dt) {
      if (!P.pts.visible) return;
      const pos = P.g.attributes.position, col = P.g.attributes.aColor, al = P.g.attributes.aAlpha, sz = P.g.attributes.aSize;
      let alive = 0;
      P.d.forEach((p, i) => {
        p.age += dt;
        const f = Math.exp(-dt * 2.2); p.vx *= f; p.vy = p.vy * f + 60 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
        const u = p.age / p.life, a = u >= 1 ? 0 : Math.pow(1 - u, 1.4) * Math.min(1, p.age * 12);
        if (a > 0) alive++;
        pos.setXYZ(i, (p.x - W / 2) * K, (H / 2 - p.y) * K, 1);
        col.setXYZ(i, p.c.r, p.c.g, p.c.b); al.setX(i, a); sz.setX(i, p.size * (.6 + .4 * (1 - u)));
      });
      pos.needsUpdate = col.needsUpdate = al.needsUpdate = sz.needsUpdate = true;
      if (!alive) P.pts.visible = false;
    }

    /* ---------- layout state ---------- */
    const st = { stage: 'intro', progress: 0, score: null, active: -1 };
    const cur = { size: 100, gap: 200, init: false };
    const off = { x: 0, y: 0 };
    const eff = { cx: W / 2, cy: 120 };
    let pend = false, prevEff = null;
    let resT = -1, g0 = 200, flashed = false, flash = 0;
    let time = 0, theta = 0;
    const pt = { x: 0, y: 0, tx: 0, ty: 0 };
    const sel = { intro: '#heroArt', quiz: '#quiz .hband', hand: '#hand .hband', res: '#res .hband' };
    const els = {}; for (const k in sel) els[k] = document.querySelector(sel[k]);

    function rectFor(stage) {
      const el = els[stage];
      if (el && el.getClientRects().length) { const r = el.getBoundingClientRect(); if (r.width > 0 && r.height > 0) return r; }
      const w = Math.min(W * .9, 560); return { left: (W - w) / 2, top: 56, width: w, height: stage === 'res' ? 190 : 110 };
    }
    function finalGap(size) {
      const s = st.score == null ? 60 : st.score;
      if (s >= 85) return size * .1;
      if (s < 55) return size * 1.02;
      return size * (1.02 - (s - 55) / 30 * .92);
    }
    function target() {
      const r = rectFor(st.stage), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let size, gap;
      if (st.stage === 'intro') {
        size = Math.min(r.height * .6, r.width * .34, 210); gap = Math.min(r.width * .52, size * 2.3);
      } else if (st.stage === 'res') {
        size = Math.min(r.height * .55, r.width * .3, 130); gap = finalGap(size);
      } else {
        size = Math.min(r.height * .6, r.width * .2, 84);
        const far = Math.min(r.width * .64, 560), near = size * .9;
        gap = far + (near - far) * easeSm(clamp(st.progress, 0, 1));
      }
      return { cx, cy, size, gap };
    }

    function setState(d) {
      if (!d || !d.stage) return;
      const prev = st.stage;
      st.progress = +d.progress || 0;
      st.score = d.score == null ? st.score : d.score;
      st.active = d.active == null ? -1 : d.active;
      if (d.pulse && (st.active === 0 || st.active === 1) && !RM) hearts[st.active].pulse = 1;
      if (d.stage !== prev) {
        st.stage = d.stage;
        pend = true; prevEff = { cx: eff.cx, cy: eff.cy };
        if (d.stage === 'res') {
          if (RM) { resT = 999; flashed = true; } else { resT = 0; flashed = false; g0 = cur.gap; }
        } else resT = -1;
      }
      dirty = true;
    }
    addEventListener('hh:state', e => setState(e.detail));
    if (window.__hhState) setState(window.__hhState);

    function resize() {
      W = innerWidth; H = innerHeight;
      dpr = Math.min(devicePixelRatio || 1, small() ? 1.5 : 1.75);
      renderer.setPixelRatio(dpr); renderer.setSize(W, H, false);
      uni.uRes.value.set(W, H); uni.uDpr.value = dpr;
      camera.aspect = W / H; camera.updateProjectionMatrix();
      K = 2 * D * Math.tan(FOV * Math.PI / 360) / H;
      dirty = true;
    }
    resize();
    addEventListener('resize', resize);
    addEventListener('scroll', () => { dirty = true; }, { passive: true });
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; pt.tx = e.clientX / W * 2 - 1; pt.ty = e.clientY / H * 2 - 1; dirty = true; }, { passive: true });

    /* ---------- per-frame ---------- */
    const dmp = (dt, r) => 1 - Math.exp(-r * dt);
    function update(dt) {
      time += dt; uni.uTime.value = time;
      pt.x += (pt.tx - pt.x) * dmp(dt, 4); pt.y += (pt.ty - pt.y) * dmp(dt, 4);
      const tg = target();
      if (!cur.init || RM) { cur.size = tg.size; cur.gap = tg.gap; cur.init = true; }
      else { const k = dmp(dt, 3.2); cur.size += (tg.size - cur.size) * k; cur.gap += (tg.gap - cur.gap) * k; }
      if (pend) { if (prevEff && !RM) { off.x = prevEff.cx - tg.cx; off.y = prevEff.cy - tg.cy; } else off.x = off.y = 0; pend = false; }
      const kk = Math.exp(-3.2 * dt); off.x *= kk; off.y *= kk;
      if (RM) off.x = off.y = 0;
      eff.cx = tg.cx + off.x; eff.cy = tg.cy + off.y;

      let gap = cur.gap; theta = 0;
      if (st.stage === 'res') {
        const fg = finalGap(cur.size), T1 = 1.1;
        if (RM) gap = fg;
        else {
          resT += dt;
          if (resT < T1) gap = g0 * (1 - easeIO(clamp(resT / T1, 0, 1)));
          else {
            if (!flashed) { flashed = true; flash = 1; burst(eff.cx, eff.cy, cur.size); }
            gap = fg * easeOut(clamp((resT - T1) / 1.4, 0, 1)); theta = (resT - T1) * .5;
          }
        }
        cur.gap = gap;
      }
      flash *= Math.exp(-dt * 2.6);

      const sx = scrollY;
      layers.forEach((L, i) => L.m.uniforms.uOff.value.set(-pt.x * L.par, -pt.y * L.par * .7 - (RM ? 0 : sx * L.scr)));
      mw.material.uniforms.uShift.value.set(-pt.x * 3, -sx * .012);

      // shooting star
      if (!RM) {
        if (!shot && time > nextShot) {
          const a = .25 + Math.random() * .4, dir = Math.random() < .5 ? 1 : -1;
          shot = { t: 0, dur: .9 + Math.random() * .4, x: W * (dir > 0 ? .05 + Math.random() * .5 : .45 + Math.random() * .5), y: H * Math.random() * .4, dx: Math.cos(a) * dir, dy: Math.sin(a), sp: Math.max(420, W * .75) };
        }
        if (shot) {
          shot.t += dt; const u = shot.t / shot.dur;
          if (u >= 1) { shot = null; shooter.visible = false; nextShot = time + 8 + Math.random() * 7; }
          else {
            shooter.visible = true;
            shootMat.uniforms.uHead.value.set(shot.x + shot.dx * shot.sp * shot.t, shot.y + shot.dy * shot.sp * shot.t);
            shootMat.uniforms.uDir.value.set(shot.dx, shot.dy);
            shootMat.uniforms.uAlpha.value = Math.sin(Math.PI * u) * .9;
          }
        }
      } else shooter.visible = false;

      // hearts
      const hx = RM ? 0 : pt.x * 7, hy = RM ? 0 : pt.y * 5;
      const fuse = st.stage === 'res' ? clamp(1 - gap / cur.size, 0, 1) : 0;
      hearts.forEach((h, i) => {
        const sg = i ? 1 : -1;
        const ox = Math.cos(theta) * gap / 2 * sg, oy = Math.sin(theta) * gap / 2 * .2 * sg, oz = Math.sin(theta) * gap / 2 * .9 * sg + sg * cur.size * .12;
        const bob = RM ? 0 : Math.sin(time * .9 + i * 1.7) * cur.size * .045;
        const px = eff.cx + ox + hx, py = eff.cy + oy + hy + bob;
        const act = (st.stage === 'quiz' || st.stage === 'hand') ? (st.active === i ? 1 : 0) : .5;
        const tgl = st.stage === 'quiz' || st.stage === 'hand' ? (act ? 1 : .42) : .72;
        h.gl += (tgl - h.gl) * (RM ? 1 : dmp(dt, 6));
        h.pulse *= Math.exp(-dt * 3.2);
        const mul = 1 + (act === 1 ? .05 : 0) + h.pulse * .14;
        const sz = cur.size * mul;
        h.mesh.position.set((px - W / 2) * K, (H / 2 - py) * K, oz * K);
        h.mesh.scale.setScalar(sz * K);
        const ry = RM ? (i ? -.25 : .25) : Math.sin(time * .55 + i * 1.7) * .42 + (st.stage === 'res' ? theta * .3 : 0);
        h.mesh.rotation.set(RM ? 0 : Math.sin(time * .43 + i) * .08 - pt.y * .12, ry + (RM ? 0 : pt.x * .15), (i ? -.1 : .1) + (RM ? 0 : Math.sin(time * .7 + i) * .04));
        const c = h.mat.color; c.copy(h.base).lerp(COL.fuse, fuse * .85); h.mat.emissive.copy(c);
        h.mat.emissiveIntensity = .08 + .2 * h.gl + h.pulse * .5 + flash * .9;
        h.glow.material.color.copy(h.gcol).lerp(COL.fuse, fuse * .85);
        h.glow.material.opacity = clamp(h.gl * .62 * (1 + h.pulse * .9) + flash * .5, 0, 1);
        h.glow.position.set(h.mesh.position.x, h.mesh.position.y, h.mesh.position.z - sz * K * .6);
        h.glow.scale.setScalar(sz * K * 2.5);
      });
      flashSprite.position.set((eff.cx - W / 2) * K, (H / 2 - eff.cy) * K, 1);
      flashSprite.material.opacity = clamp(flash, 0, 1) * .85;
      flashSprite.scale.setScalar(cur.size * K * (2.2 + (1 - flash) * 5));
      stepParticles(pHearts, dt); stepParticles(pSparks, dt);
    }

    let ready = false, lost = false, raf = 0, last = performance.now();
    function render() {
      renderer.clear();
      renderer.render(skyScene, skyCam);
      renderer.clearDepth();
      renderer.render(scene, camera);
      if (!ready && !lost) { ready = true; root.classList.add('has3d'); }
    }
    function frame(now) {
      raf = 0;
      if (document.hidden || lost) return;
      const dt = Math.min(.1, Math.max(0, (now - last) / 1000)); last = now;
      try {
        if (!RM || dirty) { update(dt); render(); dirty = false; }
      } catch (err) {
        console.warn('3D render failed, CSS fallback in use.', err);
        root.classList.remove('has3d', 'try3d'); return;
      }
      raf = requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !raf && !lost) { last = performance.now(); raf = requestAnimationFrame(frame); } });
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; ready = false; root.classList.remove('has3d'); });
    canvas.addEventListener('webglcontextrestored', () => { lost = false; dirty = true; last = performance.now(); if (!raf) raf = requestAnimationFrame(frame); });
    raf = requestAnimationFrame(frame);
  }
})();
