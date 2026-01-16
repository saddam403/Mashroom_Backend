import Carousel from "../models/Carousel.js";
import cloudinary from "../utils/cloudinary.js";

// PUBLIC — for Home page
export const getActiveSlides = async (req, res) => {
  const slides = await Carousel.find({ active: true }).sort("-createdAt");
  res.json(slides);
};

// ADMIN — create slide
export const createSlide = async (req, res) => {
  const { title, description } = req.body;

  if (!req.file) return res.status(400).json({ message: "Image required" });

  const result = await cloudinary.uploader.upload(req.file.path, {
    folder: "carousel",
  });

  const slide = await Carousel.create({
    title,
    description,
    image: {
      url: result.secure_url,
      public_id: result.public_id,
    },
  });

  res.status(201).json(slide);
};

// ADMIN — update slide
export const updateSlide = async (req, res) => {
  const slide = await Carousel.findById(req.params.id);
  if (!slide) return res.status(404).json({ message: "Slide not found" });

  if (req.file) {
    if (slide.image?.public_id) {
      await cloudinary.uploader.destroy(slide.image.public_id);
    }

    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "carousel",
    });

    slide.image = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  slide.title = req.body.title || slide.title;
  slide.description = req.body.description || slide.description;
  slide.active = req.body.active ?? slide.active;

  await slide.save();
  res.json(slide);
};

// ADMIN — delete slide
export const deleteSlide = async (req, res) => {
  const slide = await Carousel.findById(req.params.id);
  if (!slide) return res.status(404).json({ message: "Slide not found" });

  if (slide.image?.public_id) {
    await cloudinary.uploader.destroy(slide.image.public_id);
  }

  await slide.deleteOne();
  res.json({ message: "Slide deleted" });
};
