
import mongoose from 'mongoose';

const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 100
    },

    body: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 1000
    },

    userId: {
      type: Number,
      required: true,
      min: 1
    },

    // Cloudinary image URL
    attachmentUrl: {
      type: String,
      default: null
    },

    // Cloudinary public ID (used for image deletion later)
    attachmentPublicId: {
      type: String,
      default: null
    }
  },
  {
    timestamps: true
  }
);

const Problem = mongoose.model('Problem', problemSchema);

export default Problem;
