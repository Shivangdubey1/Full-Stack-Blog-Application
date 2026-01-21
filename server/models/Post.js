const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minlength: 5,
      maxlength: 120,
      trim: true,
    },

    imageURL: {
      type: String,
      validate: {
        validator: function (v) {
          if (!v) return true; 
          return /^https?:\/\/.+/.test(v);
        },
        message: "Invalid image URL",
      },
    },

    content: {
      type: String,
      required: true,
      minlength: 50,
    },

    username: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Post", postSchema);
