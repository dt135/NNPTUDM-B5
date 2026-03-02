const express = require("express");
const router = express.Router();
const roleController = require("../controllers/role.controller");

// POST   /api/roles      - Tạo role mới
router.post("/", roleController.createRole);

// GET    /api/roles      - Lấy tất cả roles
router.get("/", roleController.getAllRoles);

// GET    /api/roles/:id  - Lấy role theo ID
router.get("/:id", roleController.getRoleById);

// PUT    /api/roles/:id  - Cập nhật role
router.put("/:id", roleController.updateRole);

// DELETE /api/roles/:id  - Xoá mềm role
router.delete("/:id", roleController.deleteRole);

module.exports = router;
