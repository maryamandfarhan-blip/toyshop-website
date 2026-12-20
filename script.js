(function(){
  var n=0,count=document.getElementById('count'),toast=document.getElementById('toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2000)}
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-add]');
    if(b){n++;count.textContent=n;say(b.getAttribute('data-add')+' added to cart');}
  });
  document.getElementById('cartBtn').addEventListener('click',function(){say(n?n+' toy'+(n>1?'s':'')+' in your cart':'Your cart is empty. Pick a toy!')});
  var btns=document.querySelectorAll('[data-age]'),cards=document.querySelectorAll('.p');
  document.querySelectorAll('.ages button').forEach(function(b){
    b.addEventListener('click',function(){
      var a=b.getAttribute('data-age');
      document.querySelectorAll('.ages button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      cards.forEach(function(c){c.hidden=!(a==='all'||c.getAttribute('data-age')===a)});
      document.getElementById('toys').scrollIntoView({behavior:'smooth'});
    });
  });
  document.getElementById('join').addEventListener('submit',function(e){e.preventDefault();e.target.reset();say('You’re in the Happy Club!')});
})();
