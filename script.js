const products=[
 {title:"Class 12 Physics",sub:"Complete Notes",meta:"(All Chapters)",price:149,old:299,badge:"BEST SELLER",symbol:"◯",glow:"#5142b8",rating:"4.9",reviews:245},
 {title:"Class 11 Mathematics",sub:"Complete Notes",meta:"(All Chapters)",price:129,old:249,badge:"TOP RATED",symbol:"△",glow:"#1f8b63",rating:"4.8",reviews:198},
 {title:"NEET Biology",sub:"Complete Notes",meta:"(All Units)",price:199,old:399,badge:"POPULAR",symbol:"⌬",glow:"#285da8",rating:"4.9",reviews:312},
 {title:"JEE Main Physics",sub:"Formula & Concept Notes",meta:"",price:149,old:299,badge:"BEST SELLER",symbol:"◎",glow:"#9b5b1c",rating:"4.8",reviews:156},
 {title:"Class 10 Chemistry",sub:"Quick Revision Notes",meta:"",price:99,old:199,badge:"NEW",symbol:"♢",glow:"#1d5f8e",rating:"4.7",reviews:98}
];
const subjects=[["MATHEMATICS","1,248 Notes","⌁"],["PHYSICS","982 Notes","◉"],["CHEMISTRY","1,102 Notes","⚗"],["BIOLOGY","1,034 Notes","⌬"],["COMPUTER SCIENCE","756 Notes","▣"],["ECONOMICS","642 Notes","↗"]];
let cart=[];

const grid=document.querySelector("#productGrid");
products.forEach((p,i)=>{
 const el=document.createElement("article");el.className="product";
 el.innerHTML=`<div class="product-art" data-symbol="${p.symbol}" style="--glow:${p.glow}"><span class="badge">${p.badge}</span></div><div class="product-info"><small>${p.title.includes("NEET")?"NEET":p.title.includes("JEE")?"JEE MAIN":p.title.split(" ")[0]+" "+p.title.split(" ")[1]}</small><h3>${p.title}</h3><p>${p.sub}<br>${p.meta}</p><div class="rating"><span>★</span> ${p.rating} (${p.reviews})</div><div class="price-row"><div class="price">₹${p.price}<span class="old">₹${p.old}</span></div><button class="add" data-i="${i}" aria-label="Add ${p.title}">♧</button></div></div>`;
 grid.appendChild(el);
});
const sg=document.querySelector("#subjectGrid");
subjects.forEach(s=>{const el=document.createElement("a");el.className="subject";el.href="#notes";el.innerHTML=`<span class="symbol">${s[2]}</span><b>${s[0]}</b><small>${s[1]}</small>`;sg.appendChild(el)});

function updateCart(){
 document.querySelector("#cartCount").textContent=cart.length;
 const box=document.querySelector("#cartItems");
 if(!cart.length){box.innerHTML='<p class="empty">Your cart is empty.</p>';document.querySelector("#cartTotal").textContent="₹0";return}
 box.innerHTML=cart.map((p,i)=>`<div class="search-item"><span>${p.title}</span><b>₹${p.price} <button onclick="removeCart(${i})" style="background:none;border:0;color:#777;cursor:pointer">×</button></b></div>`).join("");
 document.querySelector("#cartTotal").textContent="₹"+cart.reduce((a,p)=>a+p.price,0);
}
function removeCart(i){cart.splice(i,1);updateCart()}
document.addEventListener("click",e=>{
 if(e.target.matches(".add")){cart.push(products[+e.target.dataset.i]);updateCart();e.target.textContent="✓";setTimeout(()=>e.target.textContent="♧",700)}
});
document.querySelector("#cartBtn").onclick=()=>document.querySelector("#cartDialog").showModal();
document.querySelector("#searchBtn").onclick=()=>document.querySelector("#searchDialog").showModal();
document.querySelector("#searchInput").addEventListener("input",e=>{
 const q=e.target.value.toLowerCase();
 document.querySelector("#searchResults").innerHTML=products.filter(p=>p.title.toLowerCase().includes(q)).map(p=>`<div class="search-item"><span>${p.title}</span><b>₹${p.price}</b></div>`).join("")||'<p class="empty">No notes found. Try another subject.</p>';
});
document.querySelector("#checkoutBtn").onclick=()=>alert("Demo checkout — connect your preferred payment provider here.");
document.querySelector(".music").onclick=()=>alert("Ambient audio demo. Add your audio file in script.js to enable playback.");

const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add("in")),{threshold:.12});
document.querySelectorAll(".reveal").forEach(x=>io.observe(x));
document.addEventListener("pointermove",e=>{document.querySelector(".cursor-glow").style.left=e.clientX+"px";document.querySelector(".cursor-glow").style.top=e.clientY+"px"});
document.querySelector("#menuBtn").onclick=()=>{document.querySelector(".nav-links").style.display=document.querySelector(".nav-links").style.display==="flex"?"none":"flex";document.querySelector(".nav-links").style.position="absolute";document.querySelector(".nav-links").style.top="64px";document.querySelector(".nav-links").style.left="0";document.querySelector(".nav-links").style.right="0";document.querySelector(".nav-links").style.padding="25px";document.querySelector(".nav-links").style.background="#070707";document.querySelector(".nav-links").style.flexDirection="column"};
