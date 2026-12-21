(function(){
  var box=document.querySelector('.hero-slides'),top=document.querySelector('.top');
  if(!box)return;
  function solid(){top.classList.toggle('solid',window.scrollY>40)}
  addEventListener('scroll',solid,{passive:true});solid();
  var img=box.querySelectorAll('img'),nav=document.querySelector('.hero-dots');
  var dots=nav.querySelectorAll('[data-i]'),play=nav.querySelector('[data-play]');
  var i=0,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(n){
    i=n%img.length;
    img.forEach(function(el,k){el.classList.toggle('on',k===i)});
    dots.forEach(function(el,k){el.setAttribute('aria-current',k===i)});
  }
  function run(){
    clearInterval(timer);
    play.textContent=paused?'▶':'❚❚';
    if(!paused)timer=setInterval(function(){if(!document.hidden)show(i+1)},5000);
  }
  dots.forEach(function(el,k){el.onclick=function(){show(k);run()}});
  play.onclick=function(){paused=!paused;run()};
  show(0);run();
})();
