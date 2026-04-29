const { addUser, findUserByUsername } = require("../services/userService");

const signup = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "username and password required" });
    }
    
    const existingUser = await findUserByUsername(username);
    if (existingUser) {
      return res.status(409).json({ message: "username already exists" });
    }

    const user = await addUser(username, password);
    res.status(201).json({ id: user._id, username: user.username });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

module.exports = { signup };
