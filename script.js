const burger=document.getElementById('burger');
const nav=document.getElementById('nav');
burger.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const filters=document.querySelectorAll('.filter');
const cards=document.querySelectorAll('.food-card');
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(f=>f.classList.remove('active'));btn.classList.add('active');
  cards.forEach(card=>{card.style.display=(btn.dataset.filter==='all'||card.dataset.category===btn.dataset.filter)?'':'none';});
}));

let cart=[];
const cartItems=document.getElementById('cartItems');
const cartCount=document.getElementById('cartCount');
const cartTotal=document.getElementById('cartTotal');
const toast=document.getElementById('toast');
function renderCart(){
  cartCount.textContent=cart.length;
  const total=cart.reduce((sum,item)=>sum+item.price,0);
  cartTotal.textContent=total+' сомонӣ';
  if(!cart.length){cartItems.textContent='Ҳоло сабад холӣ аст. Аз меню чизе интихоб кунед.';return;}
  cartItems.innerHTML=cart.map((item,i)=>`<div class="cart-row"><span>${item.name}</span><span>${item.price} сомонӣ <button aria-label="Ҳазф" data-remove="${i}" style="background:none;border:0;color:#ff8798;cursor:pointer">×</button></span></div>`).join('');
  cartItems.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>{cart.splice(+b.dataset.remove,1);renderCart();}));
}
document.querySelectorAll('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{
  cart.push({name:btn.dataset.name,price:+btn.dataset.price});renderCart();
  toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1500);
}));
document.getElementById('checkout').addEventListener('click',()=>{
  if(!cart.length){toast.textContent='Аввал аз меню маҳсулот интихоб кунед';}
  else{toast.textContent='Ин фармоиши демо аст — система ҳоло фаъол нест.';}
  toast.classList.add('show');setTimeout(()=>{toast.classList.remove('show');toast.textContent='Ба сабад илова шуд ✓';},2400);
});

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
