// đo lượt truy cập, thời gian ở lại và mục đã xem (GoatCounter, không dùng cookie)
(()=>{const S='https://holi1512.goatcounter.com',HIEN=300;/* bộ đếm tự hiện khi đủ số lượt này */
if(/^(localhost|127\.|$)/.test(location.hostname)||/claude/.test(location.hostname))return;
window.goatcounter={endpoint:S+'/count',path:()=>'/',title:'Portfolio Holi'};
const s=document.createElement('script');s.async=true;s.src='https://gc.zgo.at/count.js';document.head.append(s);
const ev=(p,t)=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:p,title:t,event:true})}catch{}};
// chỉ tính lúc trang đang mở trước mắt
let sec=0;const M=[[30,'o-lai-30-giay','Ở lại trên 30 giây'],[60,'o-lai-01-phut','Ở lại trên 1 phút'],[180,'o-lai-03-phut','Ở lại trên 3 phút'],[300,'o-lai-05-phut','Ở lại trên 5 phút'],[600,'o-lai-10-phut','Ở lại trên 10 phút']];
setInterval(()=>{if(document.hidden)return;sec++;if(M.length&&sec>=M[0][0]){const m=M.shift();ev(m[1],m[2])}},1000);
const T={tp:'Tác phẩm',ts:'Tủ sách',v360:'Dự án 360 độ',ai:'Làm cùng AI',dg:'Hành trình',kn:'Kỹ năng',st:'Sở thích',cv:'CV gốc',lh:'Liên hệ'},w={};
const io=new IntersectionObserver(es=>es.forEach(e=>{const k=e.target.id;clearTimeout(w[k]);if(e.isIntersecting)w[k]=setTimeout(()=>{io.unobserve(e.target);ev('xem-'+k,'Xem mục '+T[k])},2000)}),{rootMargin:'-35% 0px -35%'});
for(const k in T){const e=document.getElementById(k);e&&io.observe(e)}
const seen=new Set();document.getElementById('map').addEventListener('click',e=>{const b=e.target.closest('#reg button,.pin');if(!b)return;const n=(b.querySelector('b')||b).textContent.trim();if(seen.has(n))return;seen.add(n);ev('vung-'+n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/[^a-z0-9]+/g,'-'),'Vào vùng '+n)});
fetch(S+'/counter/'+encodeURIComponent('/')+'.json').then(r=>r.ok?r.json():null).then(j=>{const n=j?+String(j.count).replace(/\D/g,''):0,a=document.querySelector('#lh address');if(n>=HIEN&&a){const p=document.createElement('p');p.style.cssText='margin-top:14px;font-size:14px;opacity:.85';p.textContent=n.toLocaleString('vi-VN')+' lượt ghé thăm';a.after(p)}}).catch(()=>{})})();
