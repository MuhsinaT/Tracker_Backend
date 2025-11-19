const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory
} = require("../controllers/categoryController");

const router = express.Router();

router.post("/", auth, createCategory);
router.get("/", auth, getCategories);
router.patch("/:id", auth, updateCategory);
router.delete("/:id", auth, deleteCategory);

module.exports = router;
