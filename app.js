const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

app.use(methodOverride("_method"));

app.use(express.static("public"));

app.set("view engine", "ejs");

const productRoutes = require("./routes/productRoutes");

app.use("/", productRoutes);

app.listen(3000, () => {
    console.log("Server running on port 3000");
});