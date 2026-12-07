(function(){
  'use strict';
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$=function(s,c){return [].slice.call((c||document).querySelectorAll(s))};
  var bar=document.getElementById('bar');
  function onScroll(){
    var h=document.documentElement.scrollHeight-innerHeight;
    if(bar) bar.style.transform='scaleX('+Math.min(h>0?scrollY/h:0,1)+')';
  }
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  var h1=document.querySelector('.h1');
  if(h1) requestAnimationFrame(function(){h1.classList.add('in')});
  var rev=$$('.reveal');
  if(!('IntersectionObserver' in window)||reduce){rev.forEach(function(e){e.classList.add('in')})}
  else{
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    rev.forEach(function(e){io.observe(e)});
  }

  /* voices: four published quotes, manual only */
  var quotes=[
    {q:'بسم الله ما شاء الله اللهم بارك بجد من أشطر الدكاترة، ربنا يوفقك دايماً من نجاح لنجاح.',n:'أ. هدير سمير'},
    {q:'ماشاء الله ربنا يبارك فى حضرتك يا دكتور محمد.. أفضل تعامل علمًا وأدبًا واحترامًا.',n:'أ. أحمد لبيب'},
    {q:'دكتور محمد من أعظم وأحسن وأكفأ الدكاترة فى عملهم وعنده ضمير جدًا.',n:'أ. أسماء أحمد'},
    {q:'ماشاء الله يا دكتور من أحسن وأجمل الدكاترة، ربنا يحميك من كل شر.',n:'أ. رحمة محمد'}
  ];
  var vq=document.getElementById('vq'), vn=document.getElementById('vn'), vc=document.querySelector('.voice__c'),
      box=document.querySelector('.voice'), prev=document.getElementById('vPrev'), next=document.getElementById('vNext');
  var i=0;
  var AR=['٠١','٠٢','٠٣','٠٤','٠٥','٠٦','٠٧','٠٨','٠٩'];
  function pad(n){return AR[n-1]||String(n)}
  function show(k){
    i=(k+quotes.length)%quotes.length;
    box.classList.add('swap');
    setTimeout(function(){
      vq.textContent='«'+quotes[i].q+'»';
      vn.textContent=quotes[i].n;
      if(vc) vc.textContent=pad(i+1)+' / '+pad(quotes.length);
      box.classList.remove('swap');
    }, reduce?0:180);
  }
  if(vq){
    show(0);
    if(prev) prev.addEventListener('click',function(){show(i-1)});
    if(next) next.addEventListener('click',function(){show(i+1)});
    box.addEventListener('keydown',function(e){
      if(e.key==='ArrowRight'){e.preventDefault();show(i-1)}
      if(e.key==='ArrowLeft'){e.preventDefault();show(i+1)}
    });
  }

  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href'); if(!id||id.length<2)return;
      var t=document.querySelector(id); if(!t)return;
      e.preventDefault();
      scrollTo({top:t.getBoundingClientRect().top+scrollY-84,behavior:reduce?'auto':'smooth'});
    });
  });
})();
