
import express from "express";
const router = express.Router();
//const auth = require('../middleware/auth');
import multer from "multer";
//import { createProduct, deleteProduct, getProductBySlug, getProducts, updateProduct } from "../controllers/productController.js";
import { createProduct, deleteProduct, getProductBySlug, getProducts, updateProduct } from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";
//import auth from "../middleware/auth.js";
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
// const controller = require('../controllers/product.controller');

// Public
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);

// Admin (protected)
router.post('/', authMiddleware, upload.array('images', 6), createProduct);
router.put('/:id', authMiddleware, upload.array('images', 6), updateProduct);
router.delete('/:id', authMiddleware, deleteProduct);

export default router;
