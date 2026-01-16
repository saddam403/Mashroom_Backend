import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["whatsapp", "facebook_messenger", "facebook_profile"],
      unique: true,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Contact", contactSchema);
