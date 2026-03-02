const User = require("../models/User");

// Create a new user
const createUser = async (req, res) => {
  try {
    const { username, password, email, fullName, avatarUrl, status, role, loginCount } = req.body;
    const user = new User({ username, password, email, fullName, avatarUrl, status, role, loginCount });
    await user.save();
    res.status(201).json({ message: "Tạo user thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all users (exclude soft-deleted)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ isDeleted: false }).populate("role");
    res.status(200).json({ message: "Lấy danh sách user thành công", data: users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user by ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.params.id, isDeleted: false }).populate("role");
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }
    res.status(200).json({ message: "Lấy user thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update user
const updateUser = async (req, res) => {
  try {
    const { username, password, email, fullName, avatarUrl, status, role, loginCount } = req.body;
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { username, password, email, fullName, avatarUrl, status, role, loginCount },
      { new: true, runValidators: true }
    ).populate("role");
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }
    res.status(200).json({ message: "Cập nhật user thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Soft delete user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!user) {
      return res.status(404).json({ message: "Không tìm thấy user" });
    }
    res.status(200).json({ message: "Xoá user thành công (soft delete)", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Enable user - POST /enable
const enableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).json({ message: "Vui lòng cung cấp email và username" });
    }
    const user = await User.findOne({ email, username, isDeleted: false });
    if (!user) {
      return res.status(404).json({ message: "Thông tin email hoặc username không đúng" });
    }
    user.status = true;
    await user.save();
    res.status(200).json({ message: "Enable user thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Disable user - POST /disable
const disableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    if (!email || !username) {
      return res.status(400).json({ message: "Vui lòng cung cấp email và username" });
    }
    const user = await User.findOne({ email, username, isDeleted: false });
    if (!user) {
      return res.status(404).json({ message: "Thông tin email hoặc username không đúng" });
    }
    user.status = false;
    await user.save();
    res.status(200).json({ message: "Disable user thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  enableUser,
  disableUser,
};
