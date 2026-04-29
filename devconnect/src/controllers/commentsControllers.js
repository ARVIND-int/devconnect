const { addComment, getCommentsByPostId } = require("../services/commentService");

const createComment = async (req, res) => {
  try {
    const { text } = req.body;
    const { postId } = req.params;
    const authorId = req.user._id;
    
    if (!text) {
      return res.status(400).json({ message: "text required" });
    }

    const comment = await addComment(postId, authorId, text);
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

const getComments = async (req, res) => {
  try {
    const { postId } = req.params;
    const postComments = await getCommentsByPostId(postId);
    res.json(postComments);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { createComment, getComments };
