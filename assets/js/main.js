(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
  var burger=$('.burger'),menu=$('#menu');
  burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A')menu.classList.remove('open')});
  $('#yr').textContent=new Date().getFullYear();

  $$('.card,.steps li,.contact>*,.section h2').forEach(function(el,i){el.classList.add('reveal');el.style.transitionDelay=(i%3)*90+'ms'});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  $$('.reveal').forEach(function(el){io.observe(el)});

  var cio=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;cio.unobserve(e.target);
    var el=e.target,end=+el.dataset.count,suf=el.dataset.suffix||'',t0=performance.now();
    (function tick(t){var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf;if(p<1)requestAnimationFrame(tick)})(t0);
  })},{threshold:.6});
  $$('[data-count]').forEach(function(el){cio.observe(el)});

  // Contact form opens the visitor's email app. Change the address below.
  var TO='hello@yourdomain.com';
  $('#form').addEventListener('submit',function(e){
    e.preventDefault();var f=e.target;
    var body='Name: '+f.name.value+'\nEmail: '+f.email.value+'\n\n'+f.msg.value;
    window.location.href='mailto:'+TO+'?subject='+encodeURIComponent('Message from '+f.name.value)+'&body='+encodeURIComponent(body);
    $('.status').textContent='Thanks! Your email app is opening to send the message.';
  });
})();
