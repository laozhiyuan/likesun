(function () {
  var toggle=document.querySelector('.menu-toggle'),nav=document.getElementById('nav');
  toggle.addEventListener('click',function(){var open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
  nav.addEventListener('click',function(event){if(event.target.closest('a')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}});
})();