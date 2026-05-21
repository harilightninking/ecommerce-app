const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.get("/", (req, res) => {
  res.send("E-Commerce Backend Running 🚀");
});

const Product = require("./models/Product");
const User = require("./models/User");

app.post("/add-product", async (req, res) => {

    app.get("/products", async (req, res) => {

    try{

        const products = await Product.find();

        res.json(products);

    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});

    try{

        const newProduct = new Product(req.body);

        await newProduct.save();

        res.status(201).json({
            message:"✅ Product Added"
        });

    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});

app.delete("/delete-product/:id", async (req, res) => {

    try{

        await Product.findByIdAndDelete(req.params.id);

        res.json({
            message:"🗑 Product Deleted"
        });

    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});

app.post("/register", async (req, res) => {

    try{

        const newUser = new User(req.body);

        await newUser.save();

        res.json({
            message:"✅ User Registered"
        });

    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});

app.post("/login", async (req, res) => {

    try{

        const { email, password } = req.body;

        const user = await User.findOne({ email, password });

        if(user){

            res.json({
                message:"✅ Login Success"
            });

        }else{

            res.status(401).json({
                message:"❌ Invalid Credentials"
            });

        }

    }catch(err){

        res.status(500).json({
            error:err.message
        });

    }

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});