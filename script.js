(function(){
  var n=0,count=document.getElementById('count'),toast=document.getElementById('toast'),tt;
  function say(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('on')},2000)}
  var items={},drawer=document.getElementById('drawer'),overlay=document.getElementById('overlay'),list=document.getElementById('cartItems'),lastFocus;
  function fmt(v){return 'Rs '+v.toLocaleString('en-IN')}
  function priceOf(b){var el=b.closest('.info,.card'),p=el&&el.querySelector('.price,b');return p?parseInt(p.textContent.replace(/[^\d]/g,''),10)||0:0}
  function render(){
    var keys=Object.keys(items),q=0,t=0;list.innerHTML='';
    keys.forEach(function(k){var i=items[k];q+=i.q;t+=i.q*i.p;
      var li=document.createElement('li');
      li.innerHTML='<div><b></b><small>'+fmt(i.p)+'</small></div><div class="qty"><button type="button" data-q="-1" aria-label="Decrease">&minus;</button><span>'+i.q+'</span><button type="button" data-q="1" aria-label="Increase">+</button></div>';
      li.querySelector('b').textContent=k;li.setAttribute('data-name',k);list.appendChild(li)});
    if(!keys.length){list.innerHTML='<li class="empty">Your cart is empty. Pick a toy!</li>'}
    n=q;count.textContent=q;document.getElementById('cartTotal').textContent=fmt(t);
  }
  function openCart(){lastFocus=document.activeElement;drawer.classList.add('open');overlay.hidden=false;drawer.setAttribute('aria-hidden','false');document.getElementById('closeCart').focus()}
  function closeCart(){drawer.classList.remove('open');overlay.hidden=true;drawer.setAttribute('aria-hidden','true');if(lastFocus)lastFocus.focus()}
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-add]');
    if(b){var k=b.getAttribute('data-add');if(items[k])items[k].q++;else items[k]={q:1,p:priceOf(b)};render();say(k+' added to cart');}
  });
  list.addEventListener('click',function(e){
    var b=e.target.closest('[data-q]');if(!b)return;
    var k=b.closest('li').getAttribute('data-name');items[k].q+=parseInt(b.getAttribute('data-q'),10);
    if(items[k].q<1)delete items[k];render();
  });
  document.getElementById('clearCart').addEventListener('click',function(){items={};render()});
  document.getElementById('cartBtn').addEventListener('click',openCart);
  document.getElementById('closeCart').addEventListener('click',closeCart);
  overlay.addEventListener('click',closeCart);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&drawer.classList.contains('open'))closeCart()});
  render();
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
