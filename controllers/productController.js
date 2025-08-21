const Product = require("../models/Product");
const redis = require("../config/redis"); 


exports.createProduct = async (req, res) => {
    console.log("Testing");
   

  try {
    const { name, description, price, category, stock } = req.body;
    const product = new Product({ name, description, price, category, stock });
    await product.save();


    await redis.del("products");

    res.status(201).json({ message: "Product created", product });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getProducts = async (req, res) => {
  try {
    const cachedProducts = await redis.get("products");

    if (cachedProducts) {
      console.log("Data from Redis Cache");
      return res.json(JSON.parse(cachedProducts));
    }

    const products = await Product.find();
    

    await redis.setex("products", 60, JSON.stringify(products));

    console.log("Data from MongoDB");
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const cachedProduct = await redis.get(`product:${id}`);
    if (cachedProduct) {
      console.log("✅ Single Product from Redis");
      return res.json(JSON.parse(cachedProduct));
    }

    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    await redis.setex(`product:${id}`, 30, JSON.stringify(product));

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedProduct = await Product.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });


    await redis.del("products");
    await redis.del(`product:${id}`);

    res.json({ message: "Product updated", updatedProduct });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });


    await redis.del("products");
    await redis.del(`product:${id}`);

    res.json({ message: "Product deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};