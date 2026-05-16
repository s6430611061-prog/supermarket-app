const express = require("express");
const router = express.Router();

const multer = require("multer");

const productController = require("../controllers/productController");

const storage = multer.diskStorage({

    destination: (req, file, cb) => {
        cb(null, "public/uploads");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage: storage });

router.get("/", productController.index);

router.get("/create", productController.showCreate);

router.post(
    "/create",
    upload.single("image"),
    productController.create
);

router.get("/edit/:id", productController.showEdit);

router.put(
    "/edit/:id",
    upload.single("image"),
    productController.update
);

router.delete("/delete/:id", productController.delete);

module.exports = router;