const express = require("express");
const { createComment, getComments } = require("../controllers/commentsControllers");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/:postId", authMiddleware, createComment);
router.get("/:postId", getComments);

module.exports = router;