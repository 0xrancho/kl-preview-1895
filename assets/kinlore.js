// Light script: phone menu, agent tabs, copy buttons, negative/print switch, claim-to-line linking.
(function(){
  var mb=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
  if(mb&&nav)mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  document.querySelectorAll('[role=tablist]').forEach(function(tl){
    var tabs=[].slice.call(tl.querySelectorAll('[role=tab]'));
    function pick(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on})}
    tabs.forEach(function(t,i){t.addEventListener('click',function(){pick(t)});
      t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];pick(n);n.focus()}})});
  });
  document.querySelectorAll('[data-copy]').forEach(function(b){b.addEventListener('click',function(){
    var el=document.querySelector(b.getAttribute('data-copy'));if(!el)return;var txt=el.innerText.replace(/^> /gm,'');
    (navigator.clipboard?navigator.clipboard.writeText(txt):Promise.reject()).catch(function(){}).then(function(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o},1400)})})});
  document.querySelectorAll('.viewsw').forEach(function(sw){var film=document.getElementById(sw.getAttribute('data-for'));
    sw.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){
      sw.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      film.classList.toggle('print',b.value==='print')})})});
  document.querySelectorAll('[data-hl]').forEach(function(li){var k=li.getAttribute('data-hl');
    function set(on){document.querySelectorAll('.hl').forEach(function(h){h.style.opacity=on&&h.getAttribute('data-k')!==k?'.12':''})}
    li.addEventListener('mouseenter',function(){set(1)});li.addEventListener('mouseleave',function(){set(0)});
    li.addEventListener('focusin',function(){set(1)});li.addEventListener('focusout',function(){set(0)})});
})();
// Docs menu starts closed on a phone.
(function(){var d=document.querySelector('.side details');if(d&&window.matchMedia('(max-width:900px)').matches)d.removeAttribute('open')})();
