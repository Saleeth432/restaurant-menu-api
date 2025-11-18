const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

const menu = [
  { id:1,name:"Margherita Pizza",category:"Main Course",price:350,isVegetarian:true,description:"Classic pizza with tomato and mozzarella" },
  { id:2,name:"Chicken Biryani",category:"Main Course",price:420,isVegetarian:false,description:"Aromatic basmati rice with spiced chicken" },
  { id:3,name:"Paneer Tikka",category:"Appetizer",price:250,isVegetarian:true,description:"Grilled paneer cubes with spices" },
  { id:4,name:"Gulab Jamun",category:"Dessert",price:120,isVegetarian:true,description:"Soft milk dumplings in sugar syrup" },
  { id:5,name:"Fish Fry",category:"Appetizer",price:300,isVegetarian:false,description:"Crispy fried fish with spices" },
  { id:6,name:"Cold Coffee",category:"Beverage",price:180,isVegetarian:true,description:"Chilled creamy cold coffee" }
];

app.use(express.static(path.join(__dirname,'public')));

app.get('/menu',(req,res)=>res.json(menu));
app.get('/menu/vegetarian',(req,res)=>res.json(menu.filter(i=>i.isVegetarian)));
app.get('/menu/categories',(req,res)=>{
  const counts = menu.reduce((acc,i)=>{acc[i.category]=(acc[i.category]||0)+1;return acc;},{});
  res.json({categories:Object.entries(counts).map(([name,itemCount])=>({name,itemCount}))});
});

app.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`));