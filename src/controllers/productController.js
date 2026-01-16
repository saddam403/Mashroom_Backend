//const Product = require('../models/Product.model');
import Product from "../models/Product.model.js";
import cloudinary from "../utils/cloudinary.js";
//const cloudinary = require('../utils/cloudinary');
import streamifier from 'streamifier';

// helper: upload buffer to cloudinary (returns { url, public_id })
function uploadBufferToCloudinary(buffer, folder = 'mushroom_products') {
  return new Promise((resolve, reject) => {
    const upload_stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) return reject(error);
        resolve({ url: result.secure_url, public_id: result.public_id });
      }
    );
    streamifier.createReadStream(buffer).pipe(upload_stream);
  });
}

export const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    //console.log('products',products)
    return res.json(products);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    return res.json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const createProduct = async (req, res) => {
  try {

    const { name, description, price, weight } = req.body;
    if (!name) return res.status(400).json({ message: 'Name required' });

    // upload images if any
    const images = [];
    if (req.files && req.files.length) {
      for (const file of req.files) {
        try {
          const uploaded = await uploadBufferToCloudinary(file.buffer);
          images.push(uploaded);
        } catch (uploadErr) {
          // If any upload fails, attempt to cleanup previously uploaded images
          for (const img of images) {
            try { await cloudinary.uploader.destroy(img.public_id); } catch(e){/* ignore */ }
          }
          return res.status(500).json({ message: 'Image upload failed', error: uploadErr.message });
        }
      }
    }

    const slug = (name || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);

    const product = new Product({ name, description, price, weight, images, slug });
    await product.save();
    return res.status(201).json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, weight, removeImageIds } = req.body;

    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Remove images requested (removeImageIds expected as JSON array of public_id strings)
    if (removeImageIds) {
      let idsToRemove = removeImageIds;
      if (typeof removeImageIds === 'string') {
        try { idsToRemove = JSON.parse(removeImageIds); } catch(e) { idsToRemove = [removeImageIds]; }
      }
      for (const pubId of idsToRemove) {
        try {
          await cloudinary.uploader.destroy(pubId);
          product.images = product.images.filter(img => img.public_id !== pubId);
        } catch (e) {
          console.warn('Failed to destroy image', pubId, e.message);
        }
      }
    }

    // Upload new images if provided
    if (req.files && req.files.length) {
      for (const file of req.files) {
        try {
          const uploaded = await uploadBufferToCloudinary(file.buffer);
          product.images.push(uploaded);
        } catch (uploadErr) {
          return res.status(500).json({ message: 'Image upload failed', error: uploadErr.message });
        }
      }
    }

    if (name) product.name = name;
    if (description) product.description = description;
    if (price !== undefined) product.price = price;
    if (weight !== undefined) product.weight = weight;

    await product.save();
    return res.json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    // Delete images from cloudinary
    for (const img of product.images) {
      try {
        await cloudinary.uploader.destroy(img.public_id);
      } catch (e) {
        console.warn('Failed to destroy image', img.public_id, e.message);
      }
    }

    //await product.remove();
    await Product.findByIdAndDelete(id);

    return res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
};
