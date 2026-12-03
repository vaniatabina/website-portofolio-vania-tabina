(function(){try{
var t=document.getElementById('menuToggle'),n=document.getElementById('navLinks');
t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});
n.addEventListener('click',function(e){if(e.target.tagName==='A')n.classList.remove('open')});
document.getElementById('year').textContent=new Date().getFullYear();
var fb=document.querySelectorAll('.filter-button'),pc=document.querySelectorAll('.project-card');
fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.classList.remove('active')});b.classList.add('active');
pc.forEach(function(c){c.classList.toggle('hide',b.dataset.filter!=='all'&&c.dataset.category!==b.dataset.filter)})})});
var r=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});r.forEach(function(x){io.observe(x)})}else r.forEach(function(x){x.classList.add('in')});
var ls=document.querySelectorAll('.nav-link'),ss=document.querySelectorAll('main section[id]');
window.addEventListener('scroll',function(){var y=scrollY+120,cur='';ss.forEach(function(s){if(s.offsetTop<=y)cur=s.id});ls.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+cur)})});
}catch(e){document.querySelectorAll('.reveal').forEach(function(x){x.classList.add('in')})}})();

(function(){try{var lb=document.getElementById('lightbox'),li=document.getElementById('lightboxImage');
document.querySelectorAll('.project-image').forEach(function(b){b.addEventListener('click',function(){li.src=b.querySelector('img').src;lb.classList.add('open')})});
function c(){lb.classList.remove('open');li.src=''}document.getElementById('lightboxClose').addEventListener('click',c);lb.addEventListener('click',function(e){if(e.target===lb)c()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')c()})}catch(e){}})();

(function(){try{var cards=[].slice.call(document.querySelectorAll('.project-card')),btn=document.getElementById('moreBtn'),step=12,limit=step;
function apply(){var m=cards.filter(function(c){return !c.classList.contains('hide')});m.forEach(function(c,i){c.classList.toggle('more-hide',i>=limit)});btn.style.display=m.length>limit?'inline-block':'none'}
btn.addEventListener('click',function(){limit+=step;apply()});
document.querySelectorAll('.filter-button').forEach(function(b){b.addEventListener('click',function(){limit=step;apply()})});apply()}catch(e){}})();

(function(){try{var cb=document.getElementById('copyEmail');cb.addEventListener('click',function(){var e='yorurewyls@gmail.com',b=this;function done(){b.textContent='Tersalin ✓';setTimeout(function(){b.textContent='Salin'},1800)}function fb(){var t=document.createElement('textarea');t.value=e;document.body.appendChild(t);t.select();try{document.execCommand('copy');done()}catch(y){}document.body.removeChild(t)}try{navigator.clipboard.writeText(e).then(done,fb)}catch(x){fb()}})}catch(e){}})();