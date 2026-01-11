import express from "express";
import mongoose from "mongoose";
import productRoute from "./routes/products.routes.js";
const app = express();
const PORT = 3000;
// middleware
app.use(express.json());
// routes
app.use("/api/products", productRoute);
mongoose
  .connect(
    "mongodb+srv://suman828373737_db_user:4YtXXcrQcKVpIgQk@backenddb.8cddpvb.mongodb.net/Node-Api?appName=BackendDB"
  )
  .then(console.log("Database is created......."))
  .catch(() => {
    console.log("Something went wrong databse is not created");
  });
app.get("/", (req, res) => {
  res.send("WELCOME TO MY PRODUCTS API");
});

app.listen(PORT, (req, res) => {
  console.log(`our server is running on http://localhost:${PORT}`);
});
