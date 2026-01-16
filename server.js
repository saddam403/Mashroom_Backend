import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/config/db.js";

import productRoutes from "./src/routes/product.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import carouselRoutes from "./src/routes/carousel.routes.js";
import contactRoutes from "./src/routes/contactRoutes.js";
import cookieParser from "cookie-parser";


const app = express();
const PORT = process.env.PORT || 5000;


dotenv.config();
// connect mongodb
connectDB();
app.set("trust proxy", 1);

app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(express.json());
app.use(cookieParser())

app.use((req, res, next) => {
  console.log("🔥 Incoming:", req.method, req.originalUrl)
  next()
})

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use("/api/carousel", carouselRoutes);
app.use("/api/contacts", contactRoutes);


app.get('/', (req, res) => res.send({ ok: true, message: 'Mushroom backend running' }));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
