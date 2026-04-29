const bcrypt = require("bcryptjs");
const User = require("../models/User");

const addUser = async (username, password) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const user = new User({ username, password: hashedPassword });
  await user.save();
  return user;
};

const findUserByUsername = async (username) => {
  return await User.findOne({ username });
};

const findUserById = async (id) => {
  return await User.findById(id).select("-password");
};

module.exports = {
  addUser,
  findUserByUsername,
  findUserById,
};