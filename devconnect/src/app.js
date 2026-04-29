const express = require("express");
const cors = require("cors");

const postsroutes = require("./routes/postRoutes");
const signinroutes = require("./routes/signinRoutes");
const signuproutes = require("./routes/signupRoutes");
const commentsroutes = require("./routes/commentsRoutes");

const app = express();

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Devconnect API is running. Use /signup, /signin, /post, or /comments.");
});

app.use("/post", postsroutes);
app.use("/signup", signuproutes);
app.use("/signin", signinroutes);
app.use("/comments", commentsroutes);

module.exports = { app };
