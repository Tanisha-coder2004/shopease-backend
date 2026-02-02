const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path")
const products = require("./product.json");

const app = express();
app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname,"product.json")

// API: All products
app.get("/api/products", (req, res) => {
  const data = fs.readFileSync(filePath,"utf-8")
  res.json(JSON.parse(data))
  // res.json(products);
});

// API: Single product
app.get("/api/products/:id", (req, res) => {
  const data = fs.readFileSync(filePath, 'utf8');
    const productsArray = JSON.parse(data);
  const product = productsArray.find(p => p.id == req.params.id);
  res.json(product);
});

app.post("/api/addProduct",(req,res)=>{
 try {
  const data = fs.readFileSync(filePath, 'utf8');
    const productsArray = JSON.parse(data);

    const newProduct = {
      id: Date.now(), 
      product_name: req.body.product_name,
      category: req.body.category,
      price: req.body.price,
      image_url: req.body.image_url,
      rating: req.body.rating || 0
    };
    productsArray.push(newProduct);
    fs.writeFileSync(filePath, JSON.stringify(productsArray, null, 2));

    res.status(201).json(newProduct);
 } catch (error) {
    res.status(500).json({message:"error in saving product"})
 }
})

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
