const mongoose = require("mongoose");
const Product = require("./models/Product"); // your Product model
require("dotenv").config();

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const products = [
  { name: "iPhone 15 Pro Max", price: 1299, image: "product1.jpg" },
  { name: "Samsung Galaxy S23", price: 999, image: "product2.jpg" },
  { name: "MacBook Pro 16", price: 2499, image: "product3.jpg" },
  { name: "AirPods Pro", price: 249, image: "product4.jpg" },
  { name: "iPad Pro", price: 1099, image: "product5.jpg" },
  { name: "Apple Watch Series 9", price: 399, image: "product6.jpg" },
  { name: "Dell XPS 13", price: 1199, image: "product7.jpg" },
  { name: "Google Pixel 8", price: 899, image: "product8.jpg" },
  { name: "Samsung Galaxy Tab S9", price: 649, image: "product9.jpg" },
  { name: "Sony WH-1000XM5", price: 349, image: "product10.jpg" }
];

const seedDB = async () => {
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("Database seeded with 10 products!");
  mongoose.disconnect();
};

seedDB();
