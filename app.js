{
const L=[
{n:'Үгээр илэрхийлэх',sh:'Үг',d:'Магтаал, урам, «хайртай шүү» гэдэг үг зүрхэнд хамгийн шууд хүрдэг.',
s:[{f:'Намайг гоё харагдаж байна гэж хэлэх',m:'Намайг царайлаг, гоё харагдаж байна гэж хэлэх'},'«Чамаараа бахархаж байна» гэж хэлэх','Өдрийн дундуур «чамайг санаж байна» гэж бичих','Миний хийснийг бусдын өмнө магтах','«Хайртай шүү» гэж үгээр хэлэх','Хэцүү үед урам өгөх үг хэлэх','Миний хийсэн зүйлд баярласнаа хэлэх',{f:'Сэтгэлээ илэрхийлсэн урт захидал бичих',m:'Миний ур чадвар, ухааныг үнэлж хэлэх'}],
t:['Өдөрт нэг удаа түүний сайн чанарыг үгээр нэрлэ.','Шалтгаангүйгээр «хайртай шүү» гэж бич.','Бусдын өмнө магт, шүүмжээ ганцаарчлан зөөлөн хэл.']},
{n:'Хамтдаа өнгөрүүлэх цаг',sh:'Цаг',d:'Бүрэн анхаарал, утасгүй хамт байх мөч хамгийн их хайрыг мэдрүүлдэг.',
s:['Утсаа хойш тавиад зөвхөн надтай ярилцах','Хоёулаа хамт аялалд гарах','Орой хамт алхаж, юм юмаар ярих','Миний яриаг бүрэн анхааралтай сонсох','Хамтдаа шинэ зүйл туршиж үзэх','Амралтын өдрөө бүхэлд нь надтай өнгөрүүлэх',{f:'Гүнзгий, чин сэтгэлийн яриа өрнүүлэх',m:'Миний дуртай зүйлийг (спорт, тоглоом, загас агнах) хамт хийх'},'Хамт кино үзэж, хоол идэх'],
t:['Долоо хоногт нэг «утасгүй орой» товло.','Ярихад нь нүд рүү нь харж, бүрэн сонс.','Хамтдаа шинэ зүйл турш: хоол хийх, алхах, аялах.']},
{n:'Туслах үйлдэл',sh:'Тусламж',d:'Үгнээс илүү хийсэн үйлдэл, ачааг нь хөнгөлөх нь хайр гэдгийг баталдаг.',
s:['Намайг ядарсан үед гэрийн ажлыг хийчихсэн байх','Хэлээгүй байхад хэрэгтэй зүйлийг минь хийж өгөх','Ачааллыг минь хөнгөлөхөөр туслах','Өглөө надад цай, кофе бэлдэж өгөх',{f:'Эвдэрсэн зүйлийг засаж өгөх',m:'Ажлын өмнө хувцас, юмыг минь бэлдэж өгөх'},'Өвдсөн үед минь асарч халамжлах','Ажилд минь гар бие оролцож туслах',{f:'Намайг хүргэж өгөх, тосож авах',m:'Миний дуртай хоолыг хийж өгөх'}],
t:['Түүний дургүй нэг ажлыг асуулгүй хийчих.','«Өнөөдөр юугаар туслах вэ?» гэж асуу.','Амласан жижиг зүйлээ заавал биелүүл.']},
{n:'Бэлэг',sh:'Бэлэг',d:'Үнэ биш, «чамайг санаж явсан» гэдгийг харуулсан бэлэг сэтгэлд хүрдэг.',
s:['Ямар ч шалтгаангүйгээр жижиг бэлэг авчрах','Аяллаас надад дурсгал авчрах','Миний хүсч байсныг санаж аваад бэлэглэх','Төрсөн өдөр, ойг маань санаж бэлэг бэлдэх',{f:'Цэцэг барих',m:'Миний хоббид хэрэгтэй зүйл бэлэглэх'},'Миний дуртай хоол, ундааг санаандгүй авчрах',{f:'Өөрийн гараар хийсэн бэлэг өгөх',m:'Хүсч байсан хувцас, гутлыг минь гэнэт авч өгөх'},{f:'Бидний дурсамжтай холбоотой бэлэг өгөх',m:'Шинэ гаджет, хэрэгтэй хэрэгсэл бэлэглэх'}],
t:['Үнэтэй байх албагүй: дуртай амттан нь ч болно.','Түүний хэлсэн хүслийг утсандаа тэмдэглэж ав.','Ой, онцгой өдрүүдийг хэзээ ч бүү март.']},
{n:'Биеийн хүрэлцээ',sh:'Хүрэлцээ',d:'Тэврэлт, гар хөтлөлт, зөөлөн хүрэлт хамгийн их аюулгүй, хайртай гэдгийг мэдрүүлдэг.',
s:['Гадуур явахдаа гараас хөтлөх','Уулзахдаа чанга тэврэх','Кино үзэхдээ тэврэлдэж суух','Ядарсан үед мөр, нуруу иллэх','Уулзах, салахдаа үнсэх','Хажуугаар өнгөрөхдөө мөрөн дээр минь гар тавих','Хэцүү үед зүгээр л тэврээд байх',{f:'Үсийг минь илэх',m:'Хажууд нь толгойгоо тавьж хэвтэх'}],
t:['Уулзах, салахдаа заавал тэвэр.','Хажуугаар нь өнгөрөхдөө зөөлөн хүр.','Хэцүү үед нь үг хэлэлгүй тэвэрч өг.']}
];
const $=id=>document.getElementById(id);
$('yr').textContent=new Date().getFullYear();
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let r=7;const rnd=()=>{r=(r*16807)%2147483647;return r/2147483647};
const Q=[],used=[0,0,0,0,0];
for(let k=0;k<2;k++)for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)Q.push(rnd()<.5?[i,j]:[j,i]);
for(let i=Q.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[Q[i],Q[j]]=[Q[j],Q[i]]}
const QS=Q.map(p=>p.map(l=>({l,i:used[l]++})));
const txt=(o,g)=>{const t=L[o.l].s[o.i];return typeof t==='string'?t:t[g]};
const N=QS.length;
const S={names:['',''],g:['f','f'],z:[0,0],y:[2000,2000],sc:[null,null],p:0,q:0,ans:[],score:null};
const emit=(stage,extra)=>{const progress=stage==='intro'?0:stage==='res'?1:stage==='hand'?.5:Math.min(1,(S.p*N+S.q)/(2*N));
  const detail=Object.assign({stage,progress,score:stage==='res'?S.score:undefined,active:stage==='quiz'?S.p:stage==='hand'?1:-1},extra);
  window.__hhState=detail;window.dispatchEvent(new CustomEvent('hh:state',{detail}))};
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(){try{return sessionStorage.getItem('hh-progress')}catch(e){return null}},set(v){try{sessionStorage.setItem('hh-progress',v)}catch(e){}},del(){try{sessionStorage.removeItem('hh-progress')}catch(e){}}};
function save(st){store.set(JSON.stringify({v:1,st,names:S.names,g:S.g,z:S.z,y:S.y,sc:S.sc,p:S.p,q:S.q,ans:S.ans}))}
function stage(id){const n=$('stages');n.hidden=id==='intro';if(id==='intro')return;
  const cur=id==='quiz'?1+S.p:id==='hand'?2:3,li=n.querySelectorAll('li');
  li[1].textContent=S.names[0]||'1-р хүн';li[2].textContent=S.names[1]||'2-р хүн';
  li.forEach((e,i)=>{e.className=i===cur?'cur':i<cur?'done':'';e.style.setProperty('--c',['var(--mut)','var(--a)','var(--b)','var(--pe)'][i]);if(i===cur)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current')})}
const show=id=>{for(const s of ['intro','quiz','hand','res'])$(s).hidden=s!==id;$('foot').hidden=id==='quiz';$('resume').hidden=true;stage(id);scrollTo({top:0,behavior:'instant'});emit(id)};
const col=p=>p?'var(--b)':'var(--a)';
function startQuiz(p){S.p=p;S.q=0;S.ans=[];lock=false;show('quiz');renderQ();save('quiz')}
function renderQ(){
  const c=col(S.p);document.documentElement.style.setProperty('--cur',c);
  $('who').innerHTML='<span class="dot" style="background:'+c+'"></span>'+esc(S.names[S.p])+': таны ээлж';
  $('cnt').textContent=(S.q+1)+' / '+N;
  $('bar').style.width=(S.q/N*100)+'%';$('bar').style.background=c;
  QS[S.q].forEach((o,i)=>$('o'+i).textContent=txt(o,S.g[S.p]));
  $('back').style.visibility=S.q?'visible':'hidden';
  $('o0').classList.remove('sel');$('o1').classList.remove('sel');
  const ob=document.querySelector('.opts');ob.classList.remove('in');void ob.offsetWidth;ob.classList.add('in');
}
let lock=false;
function showHand(){
  $('handT').textContent='Баярлалаа, '+S.names[0]+'!';
  $('handP').textContent='Одоо утсаа '+S.names[1]+' хүнд өгөөрэй. Хариултуудаа харуулахгүй байх нь илүү шударга.';
  $('handBtn').textContent=S.names[1]+': эхлэх';
  $('codeOut').value=enc(S.names[0],S.sc[0],S.g[0],S.z[0],S.y[0]);show('hand');
}
function pick(i){
  if(lock||$('quiz').hidden)return;
  lock=true;$('o'+i).classList.add('sel');
  setTimeout(()=>{
    lock=false;
    S.ans[S.q]=QS[S.q][i].l;S.q++;emit('quiz',{pulse:true});
    if(S.q<N){renderQ();save('quiz');return}
    const sc=[0,0,0,0,0];S.ans.slice(0,N).forEach(l=>sc[l]++);S.sc[S.p]=sc;
    if(S.p===0){save('hand');showHand()}
    else results();
  },220);
}
const enc=(n,sc,g,z,y)=>'LOVE-'+btoa(unescape(encodeURIComponent(JSON.stringify({n,s:sc,g,z,y}))));
const Y=[['Хулгана','хулгана','ухаалаг, сэргэлэн'],['Үхэр','үхэр','тэвчээртэй, найдвартай'],['Бар','бар','зоригтой, хүсэл тэмүүлэлтэй'],['Туулай','туулай','эелдэг, зөөлөн'],['Луу','луу','эрч хүчтэй, өөртөө итгэлтэй'],['Могой','могой','ухаалаг, нууцлаг'],['Морь','морин','эрх чөлөөнд дуртай, идэвхтэй'],['Хонь','хонин','уян зөөлөн, халамжтай'],['Бич','бичин','сэргэлэн, хөгжилтэй'],['Тахиа','тахиа','нягт нямбай, шулуун'],['Нохой','нохой','үнэнч, шударга'],['Гахай','гахай','өгөөмөр, нээлттэй']];
const YC=['Цагаан','Хар','Хөх','Улаан','Шар'];
const an=y=>((y-4)%12+12)%12,yname=y=>YC[Math.floor((y%10)/2)]+' '+Y[an(y)][1]+' жил';
function lunar(v){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');if(!m)return null;const y=+m[1],md=+m[2]*100+ +m[3];if(md>=221)return{y};if(md<121)return{y:y-1};return{amb:[y-1,y]}}
function updY(k){const l=lunar($('b'+k).value),box=$('y'+k);if(!l){box.textContent='';return}
  if(l.amb)box.innerHTML='<label for="ys'+k+'">Цагаан сарын үеэр төрсөн тул жилээ сонгоно уу</label><select id="ys'+k+'"><option value="">Сонгох</option>'+l.amb.map((y,i)=>'<option value="'+y+'">'+yname(y)+(i?' (Цагаан сараас хойш)':' (Цагаан сараас өмнө)')+'</option>').join('')+'</select>';
  else box.textContent='Жил: '+yname(l.y)}
function getY(k){const l=lunar($('b'+k).value);if(!l)return -1;if(l.amb){const v=$('ys'+k)&&$('ys'+k).value;return v?+v:-1}return l.y}
for(const k of ['A','B']){$('b'+k).addEventListener('change',()=>updY(k));$('b'+k).addEventListener('input',()=>updY(k))}
function ycomp(a,b){
  if(Math.abs(a-b)===6)return[40,'Эсрэг жил','Уламжлалаар эсрэг жилүүд гэж үздэг: зан ааш, хэмнэл тань эсрэг тул маргаан гарах нь элбэг. Гэхдээ бие биеийнхээ дутууг нөхөж чадвал хүчтэй хос болно.'];
  if((a+b)%12===7)return[48,'Хор жил','Уламжлалаар бие биедээ «хор»-той гэж үздэг: жижиг үл ойлголцол хуримтлагдах хандлагатай тул гомдлоо дотроо хадгалалгүй ярилцаарай.'];
  if((a+b)%12===1)return[88,'Хос жил','Уламжлалаар нэг нэгнээ нөхдөг «хос» жилүүд: нэг нь нөгөөгийнхөө сул талыг дүүргэдэг.'];
  if(a===b)return[72,'Ижил жил','Ижил жилтэй: бие биеэ сайн ойлгоно, гэхдээ ижил сул талтай тул хоёулаа зөрүүдлэх үе гарна.'];
  if(a%4===b%4)return[90,'Гурвалсан зохицол','Уламжлалаар хамгийн сайн зохицолтой «гурвалсан» бүлгийн жилүүд: үзэл бодол, хэмнэл тань ойр.'];
  return[65,'Энгийн зохицол','Онцгой зохицол ч, зөрчил ч байхгүй: харилцаа тань жилээс бус, хоёулаа хэр хичээхээс хамаарна.']}
const Z=[['Хуц','♈',0,4],['Үхэр','♉',1,3],['Ихэр','♊',2,0],['Мэлхий','♋',3,1],['Арслан','♌',0,0],['Охин','♍',1,2],['Жинлүүр','♎',2,1],['Хилэнц','♏',3,4],['Нум','♐',0,1],['Матар','♑',1,2],['Хумх','♒',2,1],['Загас','♓',3,0]];
/* constellations: p = stars [x,y] in a 100x80 box, l = lines between star indexes */
const ZC=[
{p:[[8,56],[34,42],[60,36],[84,22]],l:[[0,1],[1,2],[2,3]]},
{p:[[8,14],[34,36],[50,46],[40,64],[64,60],[70,34],[92,12]],l:[[0,1],[1,2],[2,5],[5,6],[2,3],[2,4]]},
{p:[[26,8],[52,10],[28,30],[52,32],[22,52],[48,54],[30,72],[62,70]],l:[[0,2],[2,4],[4,6],[1,3],[3,5],[5,7],[2,3]]},
{p:[[26,72],[50,46],[80,66],[48,28],[62,8]],l:[[0,1],[1,2],[1,3],[3,4]]},
{p:[[12,66],[20,50],[30,36],[38,20],[52,12],[64,28],[66,52],[90,42]],l:[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[5,7]]},
{p:[[34,72],[44,56],[56,42],[74,32],[90,16],[40,28],[22,14]],l:[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6]]},
{p:[[22,52],[50,16],[78,40],[46,66],[88,70]],l:[[0,1],[1,2],[2,3],[3,0],[2,4]]},
{p:[[12,14],[26,10],[26,26],[32,38],[40,52],[52,64],[68,68],[82,58],[88,42]],l:[[0,2],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8]]},
{p:[[16,50],[34,54],[44,34],[62,38],[70,58],[50,68],[56,16],[88,32]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,1],[2,6],[6,3],[3,7]]},
{p:[[10,18],[40,30],[84,16],[88,36],[66,64],[34,54]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,1]]},
{p:[[18,22],[34,14],[46,28],[30,36],[56,48],[68,38],[78,54],[90,44]],l:[[0,1],[1,2],[2,3],[3,0],[2,4],[4,5],[5,6],[6,7]]},
{p:[[8,18],[20,10],[28,24],[14,30],[46,48],[64,58],[78,44],[90,60]],l:[[0,1],[1,2],[2,3],[3,0],[2,4],[4,5],[5,6],[6,7]]}
];
const cons=z=>{const c=ZC[z];return '<svg class="cons" viewBox="0 0 100 80" aria-hidden="true" focusable="false">'+
  c.l.map(([i,j],k)=>'<path pathLength="1" d="M'+c.p[i].join(' ')+'L'+c.p[j].join(' ')+'" style="animation-delay:'+(k*.15).toFixed(2)+'s"/>').join('')+
  c.p.map(([x,y],k)=>'<circle class="hl" cx="'+x+'" cy="'+y+'" r="5" style="animation-delay:'+(.2+k*.1).toFixed(2)+'s"/><circle class="st" cx="'+x+'" cy="'+y+'" r="2.4" style="animation-delay:'+(.2+k*.1).toFixed(2)+'s"/><circle class="co" cx="'+x+'" cy="'+y+'" r="1" style="animation-delay:'+(.2+k*.1).toFixed(2)+'s"/>').join('')+'</svg>'};
const E=[['Гал','хүсэл тэмүүлэлтэй, идэвхтэй, шулуун'],['Шороо','тогтвортой, бодитой, үнэнч'],['Агаар','яриа хөөрөөтэй, оюунлаг, эрх чөлөөнд дуртай'],['Ус','мэдрэмжтэй, гүнзгий, халамжтай']];
const EP={'0-2':'Агаар галыг дэвэргэдэг: хамтдаа эрч хүчтэй, адал явдалтай хос.','1-3':'Ус шороог тэжээдэг: тогтвортой, халамжтай, бат холбоо.','0-1':'Гал хурдан, шороо тайван: хэмнэлээ тааруулж сурах хэрэгтэй.','0-3':'Гал ус хоёр: хүчтэй татагдалтай ч мэдрэмж мөргөлдөж болно.','2-3':'Агаар бодлоор, ус мэдрэмжээр ханддаг: бие биеэ ойлгох гүүр хэрэгтэй.','1-2':'Агаар чөлөөт, шороо тогтвортой: ялгаа нь бие биеэ тэнцвэржүүлж чадна.'};
function sign(v){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(v||'');if(!m)return -1;const md=+m[2]*100+ +m[3];const st=[[120,10],[219,11],[321,0],[420,1],[521,2],[621,3],[723,4],[823,5],[923,6],[1023,7],[1122,8],[1222,9]];let r=9;for(const [a,i] of st)if(md>=a)r=i;return r}
const gv=n=>(document.querySelector('input[name='+n+']:checked')||{}).value;
function dec(c){try{const o=JSON.parse(decodeURIComponent(escape(atob(c.trim().replace(/^LOVE-/i,'')))));if(typeof o.n==='string'&&Array.isArray(o.s)&&o.s.length===5&&o.s.every(x=>Number.isInteger(x)&&x>=0&&x<=8)&&Number.isInteger(o.z)&&o.z>=0&&o.z<12&&Number.isInteger(o.y)&&o.y>1900&&o.y<2100)return o}catch(e){}return null}
$('o0').onclick=()=>pick(0);$('o1').onclick=()=>pick(1);
const goBack=()=>{if(!lock&&S.q>0){S.q--;renderQ();save('quiz');emit('quiz')}};
$('back').onclick=goBack;
document.addEventListener('keydown',e=>{
  if($('quiz').hidden||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  if(e.key==='1'||e.key==='2'){e.preventDefault();pick(+e.key-1)}
  else if(e.key==='Backspace'){e.preventDefault();goBack()}
});
$('startForm').onsubmit=e=>{e.preventDefault();const a=$('nA').value.trim(),b=$('nB').value.trim();
  if(!a||!b){$('err1').textContent='Хоёулаа нэрээ бичнэ үү.';return}
  if(a===b){$('err1').textContent='Хоёр өөр нэр бичнэ үү.';return}
  const ga=gv('gA'),gb=gv('gB');if(!ga||!gb){$('err1').textContent='Хоёулаа хүйсээ сонгоно уу.';return}
  const za=sign($('bA').value),zb=sign($('bB').value);if(za<0||zb<0){$('err1').textContent='Хоёулаа төрсөн өдрөө оруулна уу.';return}
  const ya=getY('A'),yb=getY('B');if(ya<0||yb<0){$('err1').textContent='Цагаан сарын үеэр төрсөн бол жилээ сонгоно уу.';return}
  $('err1').textContent='';S.names=[a,b];S.g=[ga,gb];S.z=[za,zb];S.y=[ya,yb];startQuiz(0)};
$('codeBtn').onclick=()=>{const o=dec($('codeIn').value),b=$('nB').value.trim();
  if(!o){$('err2').textContent='Код буруу байна. Бүтнээр нь хуулж буулгана уу.';return}
  if(!b){$('err2').textContent='Дээрх «Хайртай хүний тань нэр» талбарт өөрийн нэрээ бичнэ үү.';return}
  const gb=gv('gB');if(!gb){$('err2').textContent='Дээр өөрийн хүйсээ сонгоно уу.';return}
  const zb=sign($('bB').value);if(zb<0){$('err2').textContent='Дээр өөрийн төрсөн өдрөө оруулна уу.';return}
  const yb=getY('B');if(yb<0){$('err2').textContent='Дээр өөрийн жилээ сонгоно уу.';return}
  $('err2').textContent='';S.names=[o.n.slice(0,20),b];S.g=[o.g==='m'?'m':'f',gb];S.z=[o.z,zb];S.y=[o.y,yb];S.sc[0]=o.s;startQuiz(1)};
$('handBtn').onclick=()=>startQuiz(1);
function fallbackCopy(txt){const t=document.createElement('textarea');t.value=txt;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok}
function copy(txt,btn){const old=btn.textContent;const done=ok=>{btn.textContent=ok?'Хуулагдлаа ✓':'Гараар хуулна уу';setTimeout(()=>btn.textContent=old,1800)};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(()=>done(true),()=>done(fallbackCopy(txt)));else done(fallbackCopy(txt))}
$('copyCode').onclick=e=>{$('codeOut').select();copy($('codeOut').value,e.currentTarget)};
$('again').onclick=()=>{S.sc=[null,null];S.score=null;$('codeIn').value='';store.del();show('intro')};
const okSc=a=>Array.isArray(a)&&a.length===5&&a.every(x=>Number.isInteger(x)&&x>=0&&x<=N);
function loadSaved(){const raw=store.get();if(!raw)return null;
  try{const o=JSON.parse(raw),two=(a,f)=>Array.isArray(a)&&a.length===2&&a.every(f);
    if(o&&two(o.names,x=>typeof x==='string'&&x.length>0&&x.length<=20)&&two(o.g,x=>x==='m'||x==='f')&&two(o.z,x=>Number.isInteger(x)&&x>=0&&x<12)&&two(o.y,x=>Number.isInteger(x)&&x>1900&&x<2100)
      &&two(o.sc,x=>x===null||okSc(x))&&(o.p===0||o.p===1)&&Number.isInteger(o.q)&&o.q>=0&&o.q<=N&&Array.isArray(o.ans)&&o.ans.length>=o.q&&o.ans.every(x=>Number.isInteger(x)&&x>=0&&x<5)
      &&(o.st==='hand'?o.p===0&&okSc(o.sc[0]):o.st==='quiz'&&o.q<N&&(o.p===0||okSc(o.sc[0]))))return o}catch(e){}
  store.del();return null}
const saved=loadSaved();
if(saved){$('resume').hidden=false;
  $('resumeYes').onclick=()=>{S.names=saved.names;S.g=saved.g;S.z=saved.z;S.y=saved.y;S.sc=saved.sc;S.p=saved.p;S.q=saved.q;S.ans=saved.ans.slice();lock=false;
    if(saved.st==='hand')showHand();else{show('quiz');renderQ()}};
  $('resumeNo').onclick=()=>{store.del();$('resume').hidden=true}}

emit('intro');
function tops(sc){const m=Math.max(...sc);return sc.map((v,i)=>v===m?i:-1).filter(i=>i>=0)}
const nm=ix=>ix.map(i=>'«'+L[i].n+'»').join(' ба ');
let last='';
function results(){
  const [A,B]=S.names,pa=S.sc[0].map(v=>v/N*100),pb=S.sc[1].map(v=>v/N*100);
  const tv=pa.reduce((s,v,i)=>s+Math.abs(v-pb[i]),0)/2;
  const ta=tops(S.sc[0]),tb=tops(S.sc[1]),same=ta.some(i=>tb.includes(i));
  const pct=Math.max(0,Math.min(100,Math.round(100-tv+(same?5:0))));
  const za=S.z[0],zb=S.z[1],dz0=Math.abs(za-zb),dz=Math.min(dz0,12-dz0),zp=[78,58,84,50,92,45,70][dz],ya=S.y[0],yb=S.y[1],yr=ycomp(an(ya),an(yb)),yp=yr[0],hiL=pct>=70,hiZ=zp>=70,hiY=yp>=70,na=hiZ+hiY;
  $('ring').style.setProperty('--p',pct);$('pct').textContent=pct+'%';$('ring2').style.setProperty('--p',zp);$('pct2').textContent=zp+'%';$('ring3').style.setProperty('--p',yp);$('pct3').textContent=yp+'%';
  const lv=pct>=85?['Маш сайн зохицолтой','Та хоёр хайраа бараг ижил хэлээр ярьдаг.']:pct>=70?['Сайн зохицолтой','Ихэнх зүйлд нийцдэг, хэдэн жижиг ялгаа бий.']:pct>=55?['Дунд зэрэг','Ялгаа мэдэгдэхүйц ч бие биеийнхээ хэлийг сурвал ойртоно.']:['Өөр өөр хэлээр ярьдаг','Энэ муу биш: зүгээр л бие биеийнхээ хэлийг илүү ухамсартай сурах хэрэгтэй.'];
  const hs=[hiL&&'зүрх',hiZ&&'од',hiY&&'жил'].filter(Boolean),lvT=hs.length===3?'Зүрх, од, жил гурвуулаа нийцсэн хос':hs.length?hs.join(' ба ').replace(/^./,c=>c.toUpperCase())+' нийцсэн хос':'Өөр өөр ч сонирхолтой хос';
  $('lvl').textContent=lvT;$('lvlP').textContent=(hiL?'Хайрын хэл тань нийцтэй':'Хайрын хэл тань ялгаатай')+'; ордны зохицол '+(hiZ?'сайн':'сул')+', жилийн зохицол '+(hiY?'сайн':'сул')+'. Гурван оноог нийлүүлэхгүй: хайрын хэл та хоёрын хариултаас, орд ба жил зөвхөн төрсөн өдрөөс гардаг.';
  const ea=Z[za][2],eb=Z[zb][2],ek=Math.min(ea,eb)+'-'+Math.max(ea,eb);
  const zc=(n,z,c)=>'<div class="zs" style="--c:var('+c+')">'+cons(z)+'<div class="n"><span class="gl" aria-hidden="true">'+Z[z][1]+'︎</span>'+Z[z][0]+'</div><div class="small mut">'+esc(n)+' · '+E[Z[z][2]][0]+' махбодь</div></div>';
  $('zrow').innerHTML=zc(A,za,'--a')+'<div class="zm"><b>'+zp+'%</b><span class="small mut">ордны зохицол</span></div>'+zc(B,zb,'--b');
  const zl=[];
  zl.push(ea===eb?'Хоёулаа '+E[ea][0]+' махбодьтой ('+E[ea][1]+'): бие биеэ хэлэлгүй ойлгох нь амархан, гэхдээ ижил сул талаа давхар авна.':esc(A)+' '+E[ea][0]+' махбодьтой ('+E[ea][1]+'), '+esc(B)+' '+E[eb][0]+' махбодьтой ('+E[eb][1]+'). '+EP[ek]);
  if(dz===6)zl.push('Та хоёр эсрэг орд: эсрэг туйлууд шиг татагдаж, бие биеийнхээ дутууг нөхдөг.');
  if(dz===0)zl.push('Ижил орд: толинд харж буй мэт ойлголцоно, гэхдээ хоёулаа зөрүүдлэх үе гарч болно.');
  const mt=[[A,za,ta],[B,zb,tb]].map(([n,z,t])=>{const x=Z[z][3];return t.includes(x)?esc(n)+': '+Z[z][0]+' орд «'+L[x].n+'» хэлтэй ойр гэж үздэг бөгөөд тест ч яг тэгж гарлаа. Од, зүрх хоёр нэг дуугаар ярьж байна.':esc(n)+': '+Z[z][0]+' орд «'+L[x].n+'» хэлтэй ойр гэж үздэг ч тест «'+L[t[0]].n+'» гэж гарлаа. Ордноос илүү өөрийн хариулт тань үнэн.'});
  $('zt').innerHTML=zl.concat(mt).map(x=>'<li>'+x+'</li>').join('');
  const yc=(n,y,c)=>'<div class="zs" style="--c:var('+c+')"><div class="n" style="color:var('+c+')">'+yname(y)+'</div><div class="small mut">'+esc(n)+' · '+y+' он</div><div class="small">'+Y[an(y)][2]+'</div></div>';
  $('yrow').innerHTML=yc(A,ya,'--a')+'<div class="zm"><b>'+yp+'%</b><span class="small mut">'+yr[1].toLowerCase()+'</span></div>'+yc(B,yb,'--b');
  $('yt').innerHTML='<li>'+yr[2]+'</li><li>'+esc(A)+' ('+Y[an(ya)][0]+'): '+Y[an(ya)][2]+'. '+esc(B)+' ('+Y[an(yb)][0]+'): '+Y[an(yb)][2]+'.</li>';
  $('tops').innerHTML=[[A,ta,'--a'],[B,tb,'--b']].map(([n,t,c])=>'<div class="card top" style="--c:var('+c+')"><span class="mut small">'+esc(n)+' хүний гол хайрын хэл</span><div class="k">'+t.map(i=>esc(L[i].n)).join(' + ')+'</div><p class="small mut" style="margin:0">'+esc(L[t[0]].d)+'</p></div>').join('');
  $('leg').innerHTML='<span><span class="dot" style="background:var(--a)"></span>'+esc(A)+'</span><span><span class="dot" style="background:var(--b)"></span>'+esc(B)+'</span>';
  $('bars').innerHTML=L.map((l,i)=>'<div class="l">'+esc(l.n)+'</div>'+[[A,pa[i],'--a'],[B,pb[i],'--b']].map(([n,v,c])=>'<div class="b"><span>'+esc(n)+'</span><span class="t"><i style="width:'+(v/40*100)+'%;background:var('+c+')"></i></span><span class="v">'+Math.round(v)+'%</span></div>').join('')).join('');
  const ok=[],no=[];
  if(same)ok.push('Та хоёрын гол хайрын хэл ижил: '+nm(ta.filter(i=>tb.includes(i)))+'. Хайраа илэрхийлэх байгалийн арга тань нөгөөдөө шууд хүрнэ.');
  L.forEach((l,i)=>{const a=pa[i],b=pb[i],d=Math.abs(a-b);
    if(a>=20&&b>=20&&!(same&&ta.includes(i)&&tb.includes(i)))ok.push('«'+l.n+'» хоёуланд тань чухал ('+Math.round(a)+'% ба '+Math.round(b)+'%).');
    else if(a<=10&&b<=10)ok.push('«'+l.n+'» хоёуланд тань төдийлөн чухал биш тул энэ талаар бие биедээ гомдох нь ховор.');
    if(d>=15){const [hi,lo,hv,lv2]=a>b?[A,B,a,b]:[B,A,b,a];no.push('«'+l.n+'»: '+esc(hi)+' хүний хувьд '+Math.round(hv)+'%, харин '+esc(lo)+' хүний хувьд '+Math.round(lv2)+'%. '+esc(lo)+' үүнийг өөрөө төдийлөн хэрэгтэй гэж үздэггүй тул '+esc(hi)+' хүний хэрэгцээг анзааралгүй өнгөрч мэднэ.')}});
  if(!same)no.unshift(esc(A)+' хамгийн их '+nm(ta)+' хэлээр хайрыг мэдэрдэг бол '+esc(B)+' '+nm(tb)+' хэлээр мэдэрдэг. Нэг нь их хичээж байхад нөгөө нь анзаарахгүй байх эрсдэл бий.');
  if(!ok.length)ok.push('Хоёуланд ижил өндөр хэл алга. Гэхдээ энэ нь бие биеэсээ шинэ зүйл сурах боломж.');
  if(!no.length)no.push('Томоохон зөрүү алга. Хэл тус бүрийн ялгаа 15%-иас бага.');
  $('ok').innerHTML=ok.map(x=>'<li>'+x+'</li>').join('');
  $('no').innerHTML=no.map(x=>'<li>'+x+'</li>').join('');
  const low=L.map((l,i)=>i).filter(i=>pa[i]<=10&&pb[i]<=10);
  const p=[];
  if(same)p.push('Та хоёр ижил '+nm(ta.filter(i=>tb.includes(i)))+' хэлээр ярьдаг нь том давуу тал. Нэг нь хайраа илэрхийлэхэд нөгөө нь шууд ойлгоно. Харин ижил хэлтэй хосууд бусад хэлийг умартах хандлагатай тул хоёр дахь хэлээ ч анхаараарай.');
  else p.push('Хүмүүс ихэвчлэн өөрт таалагддаг хэлээрээ хайраа өгдөг. '+esc(A)+' хүний хувьд '+nm(ta)+' чухал тул тэр хайраа ийм хэлбэрээр илэрхийлэх магадлалтай, харин '+esc(B)+' хүний сэтгэлд '+nm(tb)+' илүү хүрдэг. Тиймээс хоёулаа хичээж байгаа ч «намайг анзаарахгүй байна» гэж мэдрэх үе гарч болно. Шийдэл нь энгийн: өөрийн биш, ханийнхаа хэлээр хайраа илэрхийлж сур.');
  p.unshift(hiL&&na===2?'Зүрх, од, жил гурвуулаа та хоёрыг дэмжиж байна. Зурхайн хувьд байгалийн татагдалтай, хайраа илэрхийлэх арга тань ч нийцдэг. Энэ давуу талаа хайхрамжгүй орхилгүй, жижиг анхаарлаа өдөр бүр үргэлжлүүлээрэй.':hiL?'Орд, жилийн зохицол '+(na?'холимог':'сул')+' гарсан ч хайрын хэл тань нийцтэй. Өдөр тутамд хайраа хэрхэн өгч, хүлээж авах нь од, жилээс хамаагүй илүү харилцааг тодорхойлдог тул энэ бол сайн мэдээ.':na?(na===2?'Орд ч, жил ч сайн таарч':(hiZ?'Ордны':'Жилийн')+' хувьд сайн таарч')+', байгалийн татагдал бий. Гэхдээ хайраа илэрхийлэх арга тань ялгаатай. Татагдал харилцааг эхлүүлдэг бол хайрыг тогтоон барьдаг нь бие биеийнхээ хэлээр ярих чадвар юм.':'Хайрын хэл, орд, жил гурвуулаа өөр өөр гэж гарлаа. Энэ нь та хоёр бие биеэсээ их зүйл сурах боломжтой гэсэн үг. Ялгаагаа ойлгож, ярилцаж чаддаг хосууд хамгийн бат бөх болдог.');
  p.push('Хайрын хэлний зохицол '+pct+'%: '+lv[1]+' Ордны зохицол '+zp+'%: '+(ea===eb?'ижил махбодь.':EP[ek])+' Жилийн зохицол '+yp+'%: '+yr[1].toLowerCase()+'.');
  if(low.length)p.push(nm(low)+' хоёуланд тань бага ач холбогдолтой. Энэ асуудал биш, зүгээр л та хоёрын анхаарал өөр зүйлд байдаг.');
  p.push('Дараагийн алхам: доорх зөвлөгөөнөөс тус бүр нэгийг сонгоод энэ долоо хоногт хэрэгжүүлээд үзээрэй.');
  $('sumT').innerHTML=p.map(x=>'<p>'+x+'</p>').join('');
  const tip=(g,t,ix,c)=>'<div class="card" style="border-top:6px solid var('+c+')"><h3>'+esc(g)+' → '+esc(t)+'</h3><p class="mut small">'+esc(t)+' хүнд хайраа '+esc(L[ix].n.toLowerCase())+' хэлээр илэрхийлэх нь:</p><ol>'+L[ix].t.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ol></div>';
  $('tips').innerHTML=tip(A,B,tb[0],'--b')+tip(B,A,ta[0],'--a');
  const tx=h=>h.replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
  last='Хосын хайрын хэлний тест\n'+A+': '+ta.map(i=>L[i].n).join(', ')+'\n'+B+': '+tb.map(i=>L[i].n).join(', ')+'\n'+lvT+'\nХайрын хэлний зохицол: '+pct+'%, Ордны зохицол: '+zp+'% ('+Z[za][0]+' + '+Z[zb][0]+'), Жилийн зохицол: '+yp+'% ('+yname(ya)+' + '+yname(yb)+')\n\n'+L.map((l,i)=>l.n+': '+A+' '+Math.round(pa[i])+'%, '+B+' '+Math.round(pb[i])+'%').join('\n')+'\n\nНийцэх тал:\n- '+ok.map(tx).join('\n- ')+'\n\nЗөрөх тал:\n- '+no.map(tx).join('\n- ')+'\n\nДүгнэлт:\n'+p.map(tx).join('\n')+'\n\n'+location.href.split('#')[0];
  store.del();S.score=pct;show('res');emit('res');S.ra=pa;S.rb=pb;draw();
  $('bars').querySelectorAll('.t i').forEach(e=>e.dataset.w=e.style.width);
  animRes([['ring','pct',pct],['ring2','pct2',zp],['ring3','pct3',yp]]);reveal();
}
function animRes(R3){
  if(reduce())return;
  R3.forEach(([r,t])=>{$(r).style.setProperty('--p',0);$(t).textContent='0%'});
  $('bars').querySelectorAll('.t i').forEach(e=>{e.style.transition='none';e.style.width='0';void e.offsetWidth;e.style.transition=''});
  const t0=performance.now(),D=800;
  const step=now=>{const k=Math.min(1,(now-t0)/D),v=1-Math.pow(1-k,3);
    R3.forEach(([r,t,val])=>{const x=Math.round(val*v);$(r).style.setProperty('--p',x);$(t).textContent=x+'%'});
    if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
  requestAnimationFrame(()=>$('bars').querySelectorAll('.t i').forEach(e=>e.style.width=e.dataset.w));
}
let rio=null;
function reveal(){
  if(rio){rio.disconnect();rio=null}
  const cs=document.querySelectorAll('#res .card,#res .acts');
  cs.forEach(c=>c.classList.remove('rv','in'));
  if(reduce()||!('IntersectionObserver' in window))return;
  rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.08});
  cs.forEach(c=>{c.classList.add('rv');rio.observe(c)});
}
document.querySelectorAll('.chips a').forEach(a=>a.addEventListener('click',e=>{
  const t=document.getElementById(a.getAttribute('href').slice(1));if(!t)return;
  e.preventDefault();t.scrollIntoView({behavior:reduce()?'auto':'smooth',block:'start'})}));
$('copyRes').onclick=e=>copy(last,e.currentTarget);
const sv=$('radar');
function draw(){
  if(!S.ra)return;const W=sv.clientWidth,H=sv.clientHeight;if(!W)return;
  const nar=W<420,cx=W/2,cy=H/2+4,R=Math.min(W/2-(nar?34:80),H/2-(nar?30:34)),M=40;
  const pt=(i,v)=>{const a=-Math.PI/2+i*2*Math.PI/5;return[cx+Math.cos(a)*R*v/M,cy+Math.sin(a)*R*v/M]};
  let h='';
  for(const g of [10,20,30,40])h+='<polygon points="'+L.map((_,i)=>pt(i,g).join(',')).join(' ')+'" fill="none" stroke="var(--line)" stroke-width="1"/>';
  L.forEach((l,i)=>{const [x,y]=pt(i,40);h+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="var(--line)"/>';
    let lx,ly,an;
    if(nar){lx=Math.max(30,Math.min(W-30,x));ly=y<cy?y-9:y+17;an='middle'}
    else{[lx,ly]=pt(i,48);an=Math.abs(lx-cx)<8?'middle':lx>cx?'start':'end';ly+=ly<cy-R*.5?-2:5}
    h+='<text x="'+lx+'" y="'+ly+'" text-anchor="'+an+'" font-size="'+(nar?12:14)+'" font-weight="800" fill="var(--ink)">'+esc(nar?l.sh:l.n)+'</text>'});
  for(const [d,c] of [[S.ra,'var(--a)'],[S.rb,'var(--b)']]){
    const ps=d.map((v,i)=>pt(i,Math.max(v,1.5)));
    h+='<polygon points="'+ps.map(p=>p.join(',')).join(' ')+'" fill="'+c+'" fill-opacity=".22" stroke="'+c+'" stroke-width="3" stroke-linejoin="round"/>';
    h+=ps.map(p=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.5" fill="'+c+'"/>').join('')}
  sv.innerHTML=h;
}
const ro=new ResizeObserver(draw);ro.observe(sv);
}
