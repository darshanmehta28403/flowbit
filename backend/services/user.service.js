const User = require("../src/schemas/user.schema");
const bcrypt = require("bcrypt");

const createUser = async (userData) => {
  const { fullName, username, email, password, role } = userData;
  const existingUser = await User.findOne({
    $or: [{ email }, { username }]
  });
  if (existingUser) {
    throw new Error("Email or username already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({
    fullName,
    username,
    email,
    password: hashedPassword,
    role
  });
  return user;
};

const getAllUsers = async () => {
  return await User.find().sort({ createdAt: -1 });
};

const getUserById = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

const updateUser = async (userId, updateData) => {
  const allowedFields = ["fullName", "username", "email", "role", "isActive"];
  const filteredData = {};
  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      filteredData[field] = updateData[field];
    }
  }
  const user = await User.findByIdAndUpdate(
    userId,
    filteredData,
    {
      new: true,
      runValidators: true
    }
  );
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

const deleteUser = async (userId) => {
  const user = await User.findByIdAndUpdate(
    userId,
    { isActive: false },
    { new: true }
  );
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};
