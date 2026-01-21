const Post = require("../models/Post");

//CREATE POST
exports.createPost = async (req, res) => {
  try {
    const { title, content, imageURL } = req.body;

    // Validation
    if (!title || title.length < 5 || title.length > 120) {
      return res.status(400).json({
        message: "Title must be between 5 and 120 characters",
      });
    }

    if (!content || content.length < 50) {
      return res.status(400).json({
        message: "Content must be at least 50 characters long",
      });
    }

    if (imageURL && !/^https?:\/\/.+/.test(imageURL)) {
      return res.status(400).json({ message: "Invalid image URL" });
    }

    const post = await Post.create({
      title,
      content,
      imageURL,
      username: req.user.username,
    });

    res.status(201).json(post);
  } catch (error) {
    console.error("CREATE POST ERROR:", error);
    res.status(500).json({ message: "Create post failed" });
  }
};

// GET ALL POSTS
exports.getPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const search = req.query.search || "";

    const skip = (page - 1) * limit;

    const query = {
      $or: [
        { title: { $regex: search, $options: "i" } },
        { username: { $regex: search, $options: "i" } },
      ],
    };

    const posts = await Post.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalPosts = await Post.countDocuments(query);

    res.json({
      page,
      limit,
      totalPosts,
      totalPages: Math.ceil(totalPosts / limit),
      posts,
    });
  } catch (error) {
    console.error("GET POSTS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
};

//GET SINGLE POST
exports.getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch (error) {
    console.error("GET POST ERROR:", error);
    res.status(500).json({ message: "Failed to fetch post" });
  }
};

//UPDATE POST (OWNER ONLY)
exports.updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.username !== req.user.username) {
      return res.status(403).json({ message: "Not authorized" });
    }

    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    post.imageURL = req.body.imageURL || post.imageURL;

    await post.save();
    res.json(post);
  } catch (error) {
    console.error("UPDATE POST ERROR:", error);
    res.status(500).json({ message: "Update failed" });
  }
};

//DELETE POST (OWNER ONLY)
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.username !== req.user.username) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted" });
  } catch (error) {
    console.error("DELETE POST ERROR:", error);
    res.status(500).json({ message: "Delete failed" });
  }
};
