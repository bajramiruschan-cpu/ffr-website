{const app=document.getElementById('app');
const D=document.getElementById('gross');let L=[],I=0;
const bild=()=>{const x=L[I];D.querySelector('img').src=x.tagName=='IMG'?x.src:x.querySelector('img').src;D.querySelector('img').alt=x.dataset.c;D.querySelector('p').textContent=x.dataset.c+(x.dataset.g.length==3&&/^[de]\d/.test(x.dataset.g)?' (Visualisierung)':'')};
const geh=n=>{I=(I+n+L.length)%L.length;bild()};
app.addEventListener('click',e=>{const x=e.target.closest('[data-g]'),q=e.target.closest('[data-t]');
if(x){L=[...(x.closest('.gal')||x.parentNode).querySelectorAll('[data-g]')];I=L.indexOf(x);document.getElementById('vor').hidden=document.getElementById('weiter').hidden=L.length<2;bild();D.showModal()}
if(q){app.querySelectorAll('[data-t]').forEach(z=>z.setAttribute('aria-selected',z===q));app.querySelectorAll('.stock').forEach(z=>z.hidden=z.id!='s-'+q.dataset.t)}});
document.getElementById('zu').onclick=()=>D.close();document.getElementById('vor').onclick=()=>geh(-1);document.getElementById('weiter').onclick=()=>geh(1);
D.addEventListener('click',e=>{if(e.target===D)D.close()});D.addEventListener('keydown',e=>{if(L.length>1){if(e.key=='ArrowLeft')geh(-1);if(e.key=='ArrowRight')geh(1)}});
}
