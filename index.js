const express = require("express");
const connectToDB = require("./config/db");
const productRoutes = require("./routes/product.routes");

const app = express();
const PORT = 3000;

app.use(express.json());

connectToDB();

app.use("/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Node.js + MongoDB API");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
