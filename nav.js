(function () {
  'use strict';

  var nav  = document.getElementById('site-nav');
  var hero = document.querySelector('.hero');

  if (!nav || !hero) return;

  var io = new IntersectionObserver(function (entries) {
    var heroVisible = entries[0].isIntersecting;
    nav.classList.toggle('site-nav--opaque', !heroVisible);
    nav.style.color = heroVisible ? '#ffffff' : '';
  }, { threshold: 0 });

  io.observe(hero);
}());
