const Comment = require("../models/Comment");

const addComment = async (postId, authorId, text) => {
  const comment = new Comment({ postId, author: authorId, text });
  await comment.save();
  return comment;
};

const getCommentsByPostId = async (postId) => {
  return await Comment.find({ postId }).populate("author", "username").sort({ createdAt: -1 });
};

module.exports = { addComment, getCommentsByPostId };
