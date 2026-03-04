const products = [
{
name:"Wireless Headphones",
price:1999
},
{
name:"Smart Watch",
price:2999
},
{
name:"Gaming Mouse",
price:999
},
{
name:"Laptop Backpack",
price:1499
}
];

const container = document.getElementById("productList");

products.forEach(product => {

const card = document.createElement("div");
card.className = "card";

card.innerHTML = `

<h3>${product.name}</h3>
<p>Price: ₹${product.price}</p>
<button>Add to Cart</button>
`;

container.appendChild(card);

});
