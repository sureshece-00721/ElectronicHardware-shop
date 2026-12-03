
const products=[
{id:1,name:"Arduino Uno Compatible Board",category:"Boards",price:650,icon:"🧩",desc:"A flexible microcontroller board for learning and prototyping."},
{id:2,name:"ESP32 Wi-Fi + Bluetooth Module",category:"Modules",price:420,icon:"📡",desc:"Wireless connectivity for smart and IoT projects."},
{id:3,name:"Resistor Assortment Kit",category:"Components",price:180,icon:"〰️",desc:"Common resistor values for everyday electronics work."},
{id:4,name:"Breadboard 830 Points",category:"Prototyping",price:150,icon:"▦",desc:"Reusable solderless prototyping board."},
{id:5,name:"Jumper Wire Set",category:"Prototyping",price:120,icon:"〽️",desc:"Male-to-male, male-to-female and female-to-female leads."},
{id:6,name:"5V Relay Module",category:"Modules",price:95,icon:"🔌",desc:"Switching module for microcontroller projects."},
{id:7,name:"LED Assorted Pack",category:"Components",price:90,icon:"💡",desc:"Mixed colour LEDs for indicators and experiments."},
{id:8,name:"Digital Multimeter",category:"Tools",price:550,icon:"🔧",desc:"A handy tool for basic electrical measurements."}
];
const money=n=>"₹"+Number(n).toLocaleString("en-IN");
function getCart(){try{return JSON.parse(localStorage.getItem("ehp-cart")||"[]")}catch{return[]}}
function saveCart(c){localStorage.setItem("ehp-cart",JSON.stringify(c));updateCartCount()}
function addToCart(id){let c=getCart(),item=c.find(x=>x.id===id);if(item)item.qty++;else c.push({id,qty:1});saveCart(c);alert("Added to cart")}
function updateCartCount(){let el=document.querySelectorAll("[data-cart-count]");let n=getCart().reduce((s,x)=>s+x.qty,0);el.forEach(e=>e.textContent=n)}
function productCard(p){return `<article class="product-card"><div class="product-visual">${p.icon}</div><p class="muted">${p.category}</p><h3>${p.name}</h3><p class="muted">${p.desc}</p><div class="price">${money(p.price)}</div><button class="btn btn-primary" onclick="addToCart(${p.id})">Add to cart</button></article>`}
function renderProducts(target,items){let el=document.querySelector(target);if(el)el.innerHTML=items.map(productCard).join("")}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();renderProducts("#featured-products",products.slice(0,4));renderProducts("#all-products",products);
let menu=document.querySelector(".menu-btn"),links=document.querySelector(".navlinks");if(menu)menu.addEventListener("click",()=>links.classList.toggle("open"));
let search=document.querySelector("#product-search"),filter=document.querySelector("#category-filter");function apply(){let q=(search?.value||"").toLowerCase(),cat=filter?.value||"All";renderProducts("#all-products",products.filter(p=>(p.name+" "+p.desc).toLowerCase().includes(q)&&(cat==="All"||p.category===cat)))}search?.addEventListener("input",apply);filter?.addEventListener("change",apply);
let cartEl=document.querySelector("#cart-items");if(cartEl){function draw(){let c=getCart();if(!c.length){cartEl.innerHTML='<div class="empty"><h3>Your cart is empty</h3><p class="muted">Explore our shop and add the parts you need.</p><a class="btn btn-primary" href="shop.html">Browse products</a></div>';document.querySelector("#cart-total").textContent=money(0);return}cartEl.innerHTML=c.map(x=>{let p=products.find(p=>p.id===x.id);return `<div class="cart-row"><div><strong>${p.name}</strong><div class="muted">${money(p.price)} each</div></div><input class="qty" aria-label="Quantity" type="number" min="1" value="${x.qty}" onchange="changeQty(${x.id},this.value)"><strong class="line-total">${money(p.price*x.qty)} <button class="btn btn-secondary" style="padding:5px 9px;margin-left:6px" onclick="removeItem(${x.id})">Remove</button></strong></div>`}).join("");document.querySelector("#cart-total").textContent=money(c.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0))}window.changeQty=(id,q)=>{let c=getCart();c.find(x=>x.id===id).qty=Math.max(1,Number(q)||1);saveCart(c);draw()};window.removeItem=id=>{saveCart(getCart().filter(x=>x.id!==id));draw()};draw();document.querySelector("#checkout")?.addEventListener("click",()=>alert("This is a demo storefront. Connect a payment gateway and order backend before accepting live orders."))}
});
