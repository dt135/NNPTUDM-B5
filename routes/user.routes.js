const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");

// POST   /api/users          - Tạo user mới
router.post("/", userController.createUser);

// GET    /api/users          - Lấy tất cả users
router.get("/", userController.getAllUsers);

// GET    /api/users/:id      - Lấy user theo ID
router.get("/:id", userController.getUserById);

// PUT    /api/users/:id      - Cập nhật user
router.put("/:id", userController.updateUser);

// DELETE /api/users/:id      - Xoá mềm user
router.delete("/:id", userController.deleteUser);

// POST   /api/users/enable   - Enable user (status = true)
router.post("/enable", userController.enableUser);

// POST   /api/users/disable  - Disable user (status = false)
router.post("/disable", userController.disableUser);

module.exports = router;
