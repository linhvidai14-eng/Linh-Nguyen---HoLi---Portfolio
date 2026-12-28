const $=s=>document.querySelector(s);
const cap=k=>k.startsWith('cv')&&!P[k]?'Trang '+k.slice(2)+' trên 15':P[k][0]+'. '+P[k][2]+(P[k][1]?', '+P[k][1]:'');
// mục đã bỏ khỏi trang: áp dụng ngay từ bộ nhớ đệm, sau đó cập nhật theo dữ liệu chung
const ORD=Object.assign({},window.THUTU),DAY={};try{const o=JSON.parse(localStorage.getItem('ord'));if(o&&!window.THUTU)Object.assign(ORD,o)}catch{}function xep(g,A,f){const o=ORD[g];if(o){const m=new Map(o.map((k,i)=>[k,i]));let p=-1;A=A.map(a=>{const k=f(a);p=m.has(k)?m.get(k):p+.001;return[p,a]}).sort((a,b)=>a[0]-b[0]).map(a=>a[1])}DAY[g]=A.map(f);return A}
const HID=new Set();try{JSON.parse(localStorage.getItem('hid')||'[]').forEach(k=>HID.add(k))}catch{}
const R7=R.map(r=>r[7]),liveR=()=>R.forEach((r,i)=>{const a=R7[i].filter(k=>!HID.has(k));r[7]=a.length?a:R7[i]});liveR();
// thư viện
const CAT={'':'Tất cả',b:'Bất động sản',s:'Sự kiện',n:'Nhận diện',p:'Bao bì'},GX=new Set(['pearl','pearl2','sky2','halong','vista','tokyu']),KS=Object.keys(P).filter(k=>!GX.has(k));let cur=KS,cat='',shown=28,edit=false;
const chips=Object.keys(CAT).map(c=>{const b=document.createElement('button');b.className='chip';b.onclick=()=>{cat=c;shown=28;show()};fl.append(b);return[c,b]});
const IO=new IntersectionObserver(es=>es.forEach((e,i)=>{if(e.isIntersecting){IO.unobserve(e.target);if(!RM)e.target.animate([{opacity:.0,transform:'translateY(46px)'},{opacity:1,transform:'none'}],{duration:800,delay:i%4*70,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}}),{rootMargin:'0px 0px -4%'});
const card={};function mk(k){if(card[k])return card[k];const p=P[k],d=document.createElement('div'),b=document.createElement('button');d.className='it';d.dataset.k=k;b.innerHTML=`<span class="f"><img loading="lazy" width="${p[4]}" height="${p[5]}" alt="" src="img/${k}-s.webp"></span><b>${p[0]}</b><small>${p[2]}</small>`;b.onclick=()=>box(k,cur);const x=document.createElement('button');x.className='rx';x.textContent='Xóa';x.setAttribute('aria-label','Xóa '+p[0]);x.onclick=()=>drop(k);d.append(b,x);IO.observe(d);return card[k]=d}
let nc=0;function show(){const L=xep('tp',KS,k=>k).filter(k=>!HID.has(k));chips.forEach(([c,b])=>{b.textContent=CAT[c]+' '+(c?L.filter(k=>P[k][3]==c).length:L.length);b.setAttribute('aria-pressed',c==cat)});cur=L.filter(k=>!cat||P[k][3]==cat);
const W=gal.clientWidth;nc=W<700?2:W<1000?3:4;const col=Array.from({length:nc},()=>{const e=document.createElement('div');e.className='co';return[e,0]});cur.slice(0,shown).forEach(k=>{const m=col.reduce((a,b)=>b[1]<a[1]-.02?b:a);m[0].append(mk(k));m[1]+=P[k][5]/P[k][4]+.22});gal.replaceChildren(...col.map(c=>c[0]));mr.hidden=shown>=cur.length;mr.textContent='Xem thêm '+Math.min(28,cur.length-shown)+' trong '+(cur.length-shown)+' tác phẩm'}
mr.onclick=()=>{shown+=28;show()};addEventListener('resize',()=>{const W=gal.clientWidth;if(nc!=(W<700?2:W<1000?3:4))show()});
// xem ảnh lớn
let set=[],at=0;function box(k,s){set=s.filter(x=>x==k||!HID.has(x));at=s.indexOf(k);draw();dl.open||dl.showModal()}function draw(){const k=set[at];lb.querySelector('img').src=`img/${k}.webp`;lb.querySelector('img').alt=lb.querySelector('p').textContent=cap(k);lp.hidden=ln.hidden=set.length<2;lx.hidden=!(edit&&P[k])}
lx.onclick=async()=>{const k=set[at];if(await drop(k)){set=set.filter(x=>x!=k);if(!set.length)return dl.close();at%=set.length;draw()}};
const go=d=>{at=(at+d+set.length)%set.length;draw()};lp.onclick=()=>go(-1);ln.onclick=()=>go(1);lc.onclick=()=>dl.close();dl.onclick=e=>{if(e.target==dl||e.target==lb)dl.close()};dl.onkeydown=e=>{if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)};
// kỹ năng
sk.innerHTML=[['Phần mềm đồ họa',95],['Graphic design',85],['Lập kế hoạch',85],['Ứng dụng AI',80],['Sửa chữa, vận hành, quản trị mạng',69],['Ngoại ngữ',60]].map(([a,b],i)=>`<div class="sk"><dt><span>${a}</span><span>${i<4?'<svg class="ar" style="--i:'+i+'" viewBox="0 0 20 22" role="img" aria-label="đang tăng"><path d="M10 1l9 10h-5.4v10H6.4V11H1z"/></svg>':''}${b}%</span></dt><dd><i style="--v:${b}%"></i></dd></div>`).join('');
{const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);if(!RM)x.target.querySelector('i').animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:1300,easing:'cubic-bezier(.2,.8,.2,1)'})}}),{threshold:.6});sk.querySelectorAll('.sk').forEach(x=>o.observe(x))}
cp.onclick=async()=>{try{await navigator.clipboard.writeText('holi1512@gmail.com');cp.textContent='Đã sao chép'}catch{getSelection().selectAllChildren($('#lh a'));cp.textContent='Đã bôi đen, bấm Ctrl+C'}setTimeout(()=>cp.textContent='Sao chép email',2400)};
// chuyển động theo cuộn
const ol=$('#dg ol');function scr(){const h=innerHeight;const q=ol.getBoundingClientRect();ol.style.setProperty('--p',RM?1:Math.max(0,Math.min(1,(h*.62-q.top)/(q.height-40))))}addEventListener('scroll',scr,{passive:true});addEventListener('resize',scr);scr();
// CV gốc
const CV=Array.from({length:15},(_,i)=>'cv'+(i+1));cvp.append(...CV.map((k,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Mở trang '+(i+1));b.innerHTML=`<img loading="lazy" width="460" height="651" alt="Trang ${i+1} của CV" src="img/${k}-s.webp">`;b.onclick=()=>box(k,CV);return b}));
const cg=d=>cvp.scrollBy({left:d*cvp.clientWidth*.7,behavior:RM?'auto':'smooth'});c1.onclick=()=>cg(-1);c2.onclick=()=>cg(1);c0.onclick=()=>box('cv1',CV);
// nút chuyển động, chỉ hiện khi máy đang tắt hiệu ứng
const mt=()=>mo.textContent=RM?'Bật chuyển động':'Tắt chuyển động';if(lessPref){mo.hidden=false;mt();mo.onclick=()=>{const off=document.documentElement.classList.toggle('rm');window.NOFLY=off;try{localStorage.setItem('motion',off?'0':'1');localStorage.setItem('nofly',off?'1':'')}catch{}mt();if(!off){window.__map&&__map.intro&&__map.intro();window.__city&&__city()}}}

// quản trị: chỉ chủ trang thấy nút, mỗi mục bỏ đi là một bản ghi có thể khôi phục
let DB=null;const NM=k=>P[k]?P[k][0]+', '+P[k][2]:(window.X360&&X360[k])?X360[k]+', ảnh 360':(window.XLED&&XLED[k])?XLED[k]+(k.startsWith('led-ca')?', bài hát':k.startsWith('sach-')?', tủ sách':', màn LED'):k;
const say=t=>{am.textContent=t;am.hidden=false;clearTimeout(say.t);say.t=setTimeout(()=>am.hidden=true,6000)};
function apply(){try{localStorage.setItem('hid',JSON.stringify([...HID]))}catch{}liveR();shown=Math.max(shown,28);show();dispatchEvent(new Event('hid'));hb.textContent='Đã xóa '+HID.size;hl.replaceChildren(...[...HID].map(k=>{const l=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');if(P[k]||/^3|^l/.test(k)){const i=document.createElement('img');i.alt='';i.src='img/'+(P[k]?k+'-s':k[0]=='3'?'p-'+k.slice(3):'led-'+k.slice(4))+'.webp';l.append(i)}s.textContent=NM(k);b.textContent='Khôi phục';b.onclick=()=>undo(k);l.append(s,b);return l}));if(!HID.size)hl.textContent='Chưa xóa mục nào.'}
async function drop(k){if(!DB){say('Chưa kết nối được dữ liệu, thử tải lại trang.');return false}HID.add(k);apply();try{await DB.doc('hidden/'+k).set({at:Date.now()});say('Đã xóa "'+(NM(k))+'". Có thể khôi phục trong mục Đã xóa.');return true}catch(e){HID.delete(k);apply();say('Chưa lưu được, mục vẫn giữ nguyên.');return false}}
async function undo(k){HID.delete(k);apply();try{await DB.doc('hidden/'+k).delete();say('Đã khôi phục "'+NM(k)+'".')}catch{HID.add(k);apply();say('Chưa khôi phục được, thử lại.')}}
ab.onclick=()=>{edit=!edit;document.documentElement.classList.toggle('edit',edit);ab.textContent=edit?'Xong':'Quản trị trang';hb.hidden=!edit;if(!edit&&hd.open)hd.close();if(edit){tp.scrollIntoView({behavior:RM?'auto':'smooth'});say('Bấm Xóa trên ảnh cần bỏ. Lưu ngay, áp dụng cho mọi người xem.')}};
hb.onclick=()=>hd.showModal();hd.onclick=e=>{if(e.target==hd)hd.close()};hx.onclick=()=>hd.close();
(async()=>{if(!window.claude||!claude.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db)return;DB=db;
db.collection('hidden').onSnapshot(s=>{const n=new Set(s.docs.map(d=>d.id));if(n.size==HID.size&&[...n].every(k=>HID.has(k))){hb.textContent='Đã xóa '+HID.size;return}HID.clear();n.forEach(k=>HID.add(k));apply()},()=>{});
db.collection('order').onSnapshot(s=>window.nhanXep&&nhanXep(s),()=>{});
if(user&&((await user.canEdit())||(await user.isOwner())))adm.hidden=false})().catch(()=>{});
show();apply();
