const Budget = require("../models/Budget");
const Category = require("../models/category");

// CREATE or UPDATE BUDGET
exports.setBudget = async (req, res) => {
  try {
    const { categoryId, month, limitAmount } = req.body;

    if (!categoryId || !month || limitAmount === undefined) {
      return res.status(400).json({ message: "All fields required" });
    }

    // Ensure category exists
    const category = await Category.findOne({
      _id: categoryId,
      userId: req.userId,
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    // Upsert (create OR update)
    const budget = await Budget.findOneAndUpdate(
      { userId: req.userId, categoryId, month },
      { limitAmount },
      { new: true, upsert: true }
    );

    res.status(200).json({ message: "Budget saved", budget });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


// GET ALL BUDGETS (for filtering in frontend)
exports.getAllBudgets = async (req, res) => {
  try {
    const budgets = await Budget.find({ userId: req.userId })
      .populate("categoryId");

    res.status(200).json(budgets);

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


// DELETE BUDGET
exports.deleteBudget = async (req, res) => {
  try {
    const id = req.params.id;

    await Budget.findOneAndDelete({
      _id: id,
      userId: req.userId,
    });

    res.status(200).json({ message: "Budget deleted" });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};


// UPDATE BUDGET BY ID (PATCH)
exports.updateBudget = async (req, res) => {
  try {
    const budgetId = req.params.id;
    const { limitAmount } = req.body;

    if (limitAmount === undefined) {
      return res.status(400).json({ message: "limitAmount required" });
    }

    const updatedBudget = await Budget.findOneAndUpdate(
      { _id: budgetId, userId: req.userId },
      { limitAmount },
      { new: true }
    ).populate("categoryId");

    if (!updatedBudget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    res.status(200).json({
      message: "Budget updated",
      budget: updatedBudget,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
};
