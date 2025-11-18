const out=document.getElementById('output');
function loadMenu(){fetch('/menu').then(r=>r.json()).then(showItems).catch(()=>out.innerHTML='Error loading menu');}
function loadVeg(){fetch('/menu/vegetarian').then(r=>r.json()).then(showItems).catch(()=>out.innerHTML='Error loading veg items');}
function loadCategories(){fetch('/menu/categories').then(r=>r.json()).then(d=>{out.innerHTML=d.categories.map(c=>`<div class='card'><h3>${c.name}</h3><p>Items: ${c.itemCount}</p></div>`).join('');}).catch(()=>out.innerHTML='Error loading categories');}
function showItems(items){out.innerHTML=items.map(i=>`<div class='card'><h3>${i.name} ${i.isVegetarian?'🥦':'🍗'}</h3><p>Category: ${i.category}</p><p>Price: ₹${i.price}</p><p>${i.description}</p></div>`).join('');}