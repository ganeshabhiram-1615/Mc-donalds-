const products = [
  {id:1,name:"Big Mac",category:"Burgers",price:199,emoji:"🍔",description:"Two beef patties, special sauce and fresh lettuce."},
  {id:2,name:"McChicken",category:"Burgers",price:149,emoji:"🍔",description:"Crispy chicken patty with lettuce and creamy mayo."},
  {id:3,name:"McAloo Tikki",category:"Burgers",price:79,emoji:"🍔",description:"A delicious potato and peas patty with sauces."},
  {id:4,name:"French Fries",category:"Sides",price:99,emoji:"🍟",description:"Golden, crispy fries seasoned to perfection."},
  {id:5,name:"Chicken Nuggets",category:"Sides",price:129,emoji:"🍗",description:"Bite-sized crispy chicken pieces."},
  {id:6,name:"Veg Pizza McPuff",category:"Sides",price:59,emoji:"🥟",description:"A flaky pastry filled with tasty vegetables."},
  {id:7,name:"Coca-Cola",category:"Drinks",price:69,emoji:"🥤",description:"A chilled, refreshing fizzy drink."},
  {id:8,name:"Chocolate Shake",category:"Drinks",price:119,emoji:"🥤",description:"A thick and creamy chocolate treat."},
  {id:9,name:"McFlurry",category:"Desserts",price:99,emoji:"🍦",description:"Creamy soft serve with chocolate toppings."},
  {id:10,name:"Soft Serve Cone",category:"Desserts",price:40,emoji:"🍦",description:"Smooth and creamy vanilla soft serve."},
  {id:11,name:"Hot Fudge Sundae",category:"Desserts",price:89,emoji:"🍨",description:"Vanilla soft serve topped with hot fudge."},
  {id:12,name:"Americano",category:"Drinks",price:99,emoji:"☕",description:"A rich coffee to brighten your day."}
];
let cart = [];
const money = amount => "₹" + amount.toFixed(2).replace(/\.00$/,"");
const grid = document.getElementById("menu-grid");

function showProducts(category="All"){
  const shown = category==="All" ? products : products.filter(p=>p.category===category);
  grid.innerHTML = shown.map(p=>`
    <article class="food-card">
      <div class="food-image">${p.emoji}</div>
      <h3>${p.name}</h3><p>${p.description}</p>
      <div class="food-bottom"><span class="price">${money(p.price)}</span>
      <button class="add-button" onclick="addToCart(${p.id})">+ Add</button></div>
    </article>`).join("");
}
function addToCart(id){
  const item=cart.find(p=>p.id===id);
  if(item)item.quantity++; else cart.push({...products.find(p=>p.id===id),quantity:1});
  renderCart();
}
function changeQuantity(id,change){
  const item=cart.find(p=>p.id===id);
  if(!item)return;
  item.quantity+=change;
  if(item.quantity<=0)cart=cart.filter(p=>p.id!==id);
  renderCart();
}
function renderCart(){
  const count=cart.reduce((sum,p)=>sum+p.quantity,0);
  const subtotal=cart.reduce((sum,p)=>sum+p.price*p.quantity,0);
  const tax=subtotal*.05;
  document.getElementById("cart-count").textContent=count;
  document.getElementById("subtotal").textContent=money(subtotal);
  document.getElementById("tax").textContent=money(tax);
  document.getElementById("total").textContent=money(subtotal+tax);
  document.getElementById("checkout-button").disabled=count===0;
  document.getElementById("cart-items").innerHTML=cart.length?cart.map(p=>`
    <div class="cart-item"><div class="cart-emoji">${p.emoji}</div>
      <div><h4>${p.name}</h4><small>${money(p.price*p.quantity)}</small>
        <div class="quantity"><button onclick="changeQuantity(${p.id},-1)">−</button><span>${p.quantity}</span><button onclick="changeQuantity(${p.id},1)">+</button></div>
      </div><strong>${money(p.price*p.quantity)}</strong>
    </div>`).join(""):'<p class="empty-cart">Your cart is empty. Add something tasty!</p>';
}
function openCart(){
  document.getElementById("cart-panel").classList.add("open");
  document.getElementById("overlay").classList.add("show");
  document.getElementById("cart-panel").setAttribute("aria-hidden","false");
}
function closeCart(){
  document.getElementById("cart-panel").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
  document.getElementById("cart-panel").setAttribute("aria-hidden","true");
}
document.getElementById("filters").addEventListener("click",event=>{
  if(!event.target.matches(".filter"))return;
  document.querySelectorAll(".filter").forEach(button=>button.classList.remove("active"));
  event.target.classList.add("active");
  showProducts(event.target.dataset.category);
});
document.getElementById("cart-toggle").addEventListener("click",openCart);
document.getElementById("close-cart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkout-button").addEventListener("click",()=>{
  const count=cart.reduce((sum,p)=>sum+p.quantity,0);
  const total=cart.reduce((sum,p)=>sum+p.price*p.quantity,0)*1.05;
  document.getElementById("order-message").textContent=`Your demo order contains ${count} item(s). Total: ${money(total)}. Thank you!`;
  closeCart();
  document.getElementById("order-modal").classList.add("show");
  cart=[];renderCart();
});
document.getElementById("done-button").addEventListener("click",()=>{
  document.getElementById("order-modal").classList.remove("show");
});
showProducts();
renderCart();
