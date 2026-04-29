const express = require("express");
const { sendPosts, getPosts, getSinglePost, updatePost, deletePost, likePost } = require("../controllers/postsController");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

router.get("/", getPosts);
router.post("/", authMiddleware, sendPosts);
router.get("/:id", getSinglePost);
router.put("/:id", authMiddleware, updatePost);
router.delete("/:id", authMiddleware, deletePost);
router.post("/:id/like", authMiddleware, likePost);

module.exports = router;
