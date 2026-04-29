const express = require("express");
const { signin, me } = require("../controllers/signinControllers");
const authMiddleware = require("../middlewares/authMiddleware");
const router = express.Router();

router.post("/", signin);
router.get("/me", authMiddleware, me);

module.exports = router;