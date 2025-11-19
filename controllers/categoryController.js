const Category = require("../models/category");

// CREATE CATEGORY
exports.createCategory = async (req, res) => {
  try {
    const { categoryName, color } = req.body;

    if (!categoryName) {
      return res.status(400).json({ message: "Category name required" });
    }

    const category = await Category.create({
      userId: req.userId,
      categoryName,
      color,
    });

    res.status(200).json({ message: "Category created", category });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// GET ALL CATEGORIES
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ userId: req.userId });

    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// UPDATE CATEGORY
exports.updateCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;

    const updated = await Category.findOneAndUpdate(
      { _id: categoryId, userId: req.userId },
      req.body,
      { new: true }
    );

    res.status(200).json({ message: "Category updated", updated });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};

// DELETE
exports.deleteCategory = async (req, res) => {
  try {
    const categoryId = req.params.id;

    await Category.findOneAndDelete({
      _id: categoryId,
      userId: req.userId,
    });

    res.status(200).json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
