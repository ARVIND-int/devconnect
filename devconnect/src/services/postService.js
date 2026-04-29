const Post = require("../models/Post");

const addPost = async (authorId, content) => {
  const post = new Post({ author: authorId, content });
  await post.save();
  return post;
};

const getAllPosts = async () => {
  return await Post.find().populate("author", "username").sort({ createdAt: -1 });
};

const getPostById = async (id) => {
  return await Post.findById(id).populate("author", "username");
};

const updatePostById = async (id, newContent) => {
  return await Post.findByIdAndUpdate(id, { content: newContent }, { new: true });
};

const deletePostById = async (id) => {
  const result = await Post.findByIdAndDelete(id);
  return result !== null;
};

const likePost = async (id, userId) => {
  const post = await Post.findById(id);
  if (!post) return null;

  const likeIndex = post.likes.indexOf(userId);
  if (likeIndex === -1) {
    post.likes.push(userId);
  } else {
    post.likes.splice(likeIndex, 1);
  }
  await post.save();
  return post;
};

module.exports = { addPost, getAllPosts, getPostById, updatePostById, deletePostById, likePost };