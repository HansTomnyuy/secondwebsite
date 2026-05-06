const products = [
{id:1,name:"Laptop Pro",category:"Laptops",price:1200,image:"https://picsum.photos/300?1",inStock:true},
{id:2,name:"Gaming Laptop",category:"Laptops",price:1500,image:"https://picsum.photos/300?2",inStock:true},
{id:3,name:"iPhone X",category:"Phones",price:900,image:"https://picsum.photos/300?3",inStock:true},
{id:4,name:"Android Phone",category:"Phones",price:600,image:"https://picsum.photos/300?4",inStock:false},
{id:5,name:"Fast Charger",category:"Chargers",price:40,image:"https://picsum.photos/300?5",inStock:true},
{id:6,name:"Wireless Charger",category:"Chargers",price:60,image:"https://picsum.photos/300?6",inStock:true},
{id:7,name:"Smart Watch",category:"Smartwatch",price:200,image:"https://picsum.photos/300?7",inStock:true},
{id:8,name:"Fitness Watch",category:"Smartwatch",price:150,image:"https://picsum.photos/300?8",inStock:true},
{id:9,name:"Headphones",category:"Headphones",price:120,image:"https://picsum.photos/300?9",inStock:true},
{id:10,name:"Earbuds",category:"Headphones",price:90,image:"https://picsum.photos/300?10",inStock:true},
{id:11,name:"Tablet Pro",category:"Tablets",price:500,image:"https://picsum.photos/300?11",inStock:true},
{id:12,name:"Mini Tablet",category:"Tablets",price:300,image:"https://picsum.photos/300?12",inStock:false},
];

let cart = JSON.parse(localStorage.getItem("cart")) || {};

function renderProducts() {
  const container = document.getElementById("products");
  const search = document.getElementById("search").value.toLowerCase();
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;

  let filtered = products.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search)
  );

  if (sort === "low") filtered.sort((a,b)=>a.price-b.price);
  if (sort === "high") filtered.sort((a,b)=>b.price-a.price);
  if (sort === "az") filtered.sort((a,b)=>a.name.localeCompare(b.name));

  container.innerHTML = "";

  if (filtered.length === 0) {
    document.getElementById("no-products").style.display = "block";
    return;
  } else {
    document.getElementById("no-products").style.display = "none";
  }

  filtered.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img src="${p.image}">
        <h4>${p.name}</h4>
        <p>${p.category}</p>
        <p>$${p.price}</p>
        <button ${!p.inStock ? "disabled" : ""}
          onclick="addToCart(${p.id})">
          ${p.inStock ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    `;
  });
}

function addToCart(id) {
  if (!cart[id]) cart[id] = 0;
  if (cart[id] >= 5) return alert("Max 5 items allowed");
  cart[id]++;
  updateCart();
}

function updateCart() {
  localStorage.setItem("cart", JSON.stringify(cart));

  let count = Object.values(cart).reduce((a,b)=>a+b,0);
  document.getElementById("cart-count").innerText = count;

  let subtotal = 0;
  let html = "";

  for (let id in cart) {
    let p = products.find(x => x.id == id);
    let qty = cart[id];
    subtotal += p.price * qty;

    html += `
      <div>
        ${p.name} (${qty})
        <button onclick="changeQty(${id},1)">+</button>
        <button onclick="changeQty(${id},-1)">-</button>
      </div>
    `;
  }

  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("subtotal").innerText = subtotal.toFixed(2);
  document.getElementById("tax").innerText = (subtotal*0.1).toFixed(2);
  document.getElementById("total").innerText = (subtotal*1.1).toFixed(2);
}

function changeQty(id, delta) {
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  updateCart();
}

function toggleCart() {
  document.getElementById("cartModal").classList.toggle("active");
}

document.getElementById("search").addEventListener("input", renderProducts);
document.getElementById("category").addEventListener("change", renderProducts);
document.getElementById("sort").addEventListener("change", renderProducts);

renderProducts();
updateCart();