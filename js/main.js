(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('header');
  var onScroll = function(){ header.classList.toggle('scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var burger = document.querySelector('.burger'), nav = document.getElementById('menu-movil');
  burger.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  nav.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }); });
  var counters = document.querySelectorAll('[data-count]');
  function count(el){
    var end = parseInt(el.dataset.count,10), pre = el.dataset.prefix || '', t0 = null, dur = 1400;
    if (reduce) { el.textContent = pre + end; return; }
    function step(t){ if(!t0) t0 = t; var p = Math.min((t - t0)/dur, 1); var e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(end * e); if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if (!('IntersectionObserver' in window) || reduce) {
    document.querySelectorAll('.reveal').forEach(function(el){ el.classList.add('visible'); });
    counters.forEach(count); return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (!en.isIntersecting) return;
      var el = en.target, sibs = Array.prototype.filter.call(el.parentNode.children, function(c){ return c.classList.contains('reveal'); });
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 90 + 'ms';
      el.classList.add('visible'); io.unobserve(el);
    });
  }, {threshold: 0.12, rootMargin: '0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if (en.isIntersecting) { count(en.target); cio.unobserve(en.target); } });
  }, {threshold: 0.6});
  counters.forEach(function(el){ el.textContent = (el.dataset.prefix||'') + '0'; cio.observe(el); });
})();
