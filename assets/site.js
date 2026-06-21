// flip cards (roster.html)
document.querySelectorAll('.flip-card').forEach(function(card){
  function toggle(e){
    // prevent triggering flip from link/button clicks inside the card
    if(e.target.closest('a,button')) return;
    var flipped=card.classList.toggle('flipped');
    card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
  }
  card.addEventListener('click', toggle);
  card.addEventListener('keydown', function(e){
    if(e.key==='Enter'||e.key===' '){
      e.preventDefault();
      toggle(e);
    }
  });
});

// copy buttons
document.querySelectorAll('.copybtn').forEach(function(btn){
  btn.addEventListener('click',function(){
    var pre=btn.closest('.code').querySelector('pre');
    navigator.clipboard.writeText(pre.innerText).then(function(){
      var old=btn.textContent;btn.textContent='copied ✓';btn.classList.add('ok');
      setTimeout(function(){btn.textContent=old;btn.classList.remove('ok');},1600);
    }).catch(function(){btn.textContent='ctrl+c';});
  });
});
// scroll reveal
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});
},{threshold:.1});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
