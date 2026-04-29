const { addPost, getAllPosts, getPostById, updatePostById, deletePostById, likePost: likePostService } = require("../services/postService");

const sendPosts = async (req, res) => {
  try {
    const { content } = req.body;
    const authorId = req.user._id;

    if (!content) {
      return res.status(400).json({ message: "content required" });
    }
    const post = await addPost(authorId, content);
    res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getPosts = async (req, res) => {
  try {
    const posts = await getAllPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getSinglePost = async (req, res) => {
  try {
    const post = await getPostById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const updatePost = async (req, res) => {
  try {
    const { content } = req.body;
    const post = await getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    
    if (post.author._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Not authorized to update this post" });
    }
    
    const updatedPost = await updatePostById(req.params.id, content);
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await getPostById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    
    if (post.author._id.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: "Not authorized to delete this post" });
    }
    
    await deletePostById(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const likePost = async (req, res) => {
  try {
    const userId = req.user._id;
    const post = await likePostService(req.params.id, userId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { sendPosts, getPosts, getSinglePost, updatePost, deletePost, likePost };