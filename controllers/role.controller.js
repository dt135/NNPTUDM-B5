const Role = require("../models/Role");

// Create a new role
const createRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    const role = new Role({ name, description });
    await role.save();
    res.status(201).json({ message: "Tạo role thành công", data: role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all roles (exclude soft-deleted)
const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find({ isDeleted: false });
    res.status(200).json({ message: "Lấy danh sách role thành công", data: roles });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get role by ID
const getRoleById = async (req, res) => {
  try {
    const role = await Role.findOne({ _id: req.params.id, isDeleted: false });
    if (!role) {
      return res.status(404).json({ message: "Không tìm thấy role" });
    }
    res.status(200).json({ message: "Lấy role thành công", data: role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update role
const updateRole = async (req, res) => {
  try {
    const { name, description } = req.body;
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { name, description },
      { new: true, runValidators: true }
    );
    if (!role) {
      return res.status(404).json({ message: "Không tìm thấy role" });
    }
    res.status(200).json({ message: "Cập nhật role thành công", data: role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Soft delete role
const deleteRole = async (req, res) => {
  try {
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    if (!role) {
      return res.status(404).json({ message: "Không tìm thấy role" });
    }
    res.status(200).json({ message: "Xoá role thành công (soft delete)", data: role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createRole,
  getAllRoles,
  getRoleById,
  updateRole,
  deleteRole,
};
