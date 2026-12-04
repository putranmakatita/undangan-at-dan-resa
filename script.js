(function(){
  var root=document.documentElement,cover=document.getElementById('cover'),src=document.getElementById('cimg').src;
  document.getElementById('himg').src=src;document.getElementById('fimg').src=src;
  root.classList.add('locked');
  document.getElementById('open').onclick=function(){
    cover.classList.add('open');root.classList.remove('locked');scrollTo(0,0);
    document.getElementById('nav').classList.add('show');
  };
  var rv=[].slice.call(document.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
    rv.forEach(function(el){io.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});
  [].slice.call(document.querySelectorAll('.nav a')).forEach(function(a){
    a.onclick=function(e){e.preventDefault();var t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth'})};
  });
  var T=new Date('2027-01-10T00:00:00+07:00').getTime();
  function tick(){
    var d=Math.max(0,T-Date.now()),s=Math.floor(d/1000);
    document.getElementById('d').textContent=Math.floor(s/86400);
    document.getElementById('h').textContent=Math.floor(s%86400/3600);
    document.getElementById('m').textContent=Math.floor(s%3600/60);
    document.getElementById('s').textContent=s%60;
  }
  tick();setInterval(tick,1000);
  document.getElementById('cal').href='https://www.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Pernikahan Rizal & Resa')+'&dates=20270110/20270111&details='+encodeURIComponent('Peta: https://maps.app.goo.gl/bKncTiYY2WeT9v4u5')+'&location='+encodeURIComponent('Jl. Terusan Nanjung Gang H. Manaf RT 05 RW 12, Desa Nanjung, Kec. Margaasih, Kab. Bandung');
  var G=JSON.parse(document.getElementById('gdata').textContent),gm=document.getElementById('gm'),strip=document.getElementById('strip'),bf=document.getElementById('bfill'),built=false,last=null;
  var gi=document.getElementById('galin');
  [3,19,41,62,88,110].forEach(function(k){var im=document.createElement('img');im.src=G[k%G.length];im.alt='Foto galeri';im.loading='lazy';gi.appendChild(im)});
  document.getElementById('gcount').textContent=G.length+' foto. Geser ke samping untuk melihat.';
  function prog(){var m=strip.scrollWidth-strip.clientWidth;bf.style.width=(m>0?strip.scrollLeft/m*100:0)+'%'}
  strip.addEventListener('scroll',prog,{passive:true});
  strip.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){strip.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
  function openG(){
    if(!built){built=true;G.forEach(function(u,i){var im=document.createElement('img');im.src=u;im.alt='Foto '+(i+1);im.decoding='async';strip.appendChild(im)})}
    last=document.activeElement;gm.classList.add('show');root.classList.add('locked');strip.scrollLeft=0;prog();document.getElementById('gclose').focus();
  }
  function closeG(){gm.classList.remove('show');root.classList.remove('locked');if(last)last.focus()}
  document.getElementById('galopen').onclick=openG;document.getElementById('gclose').onclick=closeG;
  addEventListener('keydown',function(e){
    if(!gm.classList.contains('show'))return;
    if(e.key==='Escape')closeG();
    if(e.key==='ArrowRight')strip.scrollBy({left:320,behavior:'smooth'});
    if(e.key==='ArrowLeft')strip.scrollBy({left:-320,behavior:'smooth'});
  });
  function guest(){
    var q=new URLSearchParams(location.search).get('to'),n='';
    if(q)n=q.trim().slice(0,60);
    else{var r='';try{r=decodeURIComponent(location.hash.slice(1))}catch(e){}
    if(!r||!/^[A-Za-z0-9-]+$/.test(r)||/^(top|mempelai|acara|galeri|rsvp)$/i.test(r))return;
    n=r.replace(/-+/g,' ')}
    if(!n)return;
    document.querySelector('.cover .to b').textContent=n;document.getElementById('nm').value=n;
  }
  guest();addEventListener('hashchange',guest);
  document.getElementById('f').onsubmit=function(e){
    e.preventDefault();
    var t='Assalamu’alaikum, saya '+document.getElementById('nm').value.trim()+'.\nKonfirmasi kehadiran: '+document.getElementById('st').value+' ('+document.getElementById('jm').value+')\nUcapan: '+document.getElementById('uc').value.trim();
    window.open('https://wa.me/6289604669849?text='+encodeURIComponent(t),'_blank','noopener');
  };
})();