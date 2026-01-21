const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const {
  createPost,
  getPosts,
  updatePost,
  deletePost,
  getPostById,
} = require("../controllers/postController");

// PUBLIC
router.get("/", getPosts);
router.get("/:id", getPostById);

// PROTECTED
router.post("/", verifyToken, createPost);
router.put("/:id", verifyToken, updatePost);
router.delete("/:id", verifyToken, deletePost);

module.exports = router;
