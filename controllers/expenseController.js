const Expense = require("../models/Expense");
const Category = require("../models/category");
const Budget = require("../models/Budget");

// ➤ ADD EXPENSE (VERY SIMPLE)
exports.addExpense = async (req, res) => {
  try {
    const { categoryId, amount, date } = req.body;

    // 1. Validate fields
    if (!categoryId || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Check category exists for this user
    const category = await Category.findOne({
      _id: categoryId,
      userId: req.userId
    });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    // 3. Save expense
    const expense = await Expense.create({
      userId: req.userId,
      categoryId,
      amount,
      date
    });

    // ---- BUDGET CHECK ----
    const month = date.slice(0, 7); // "2025-06"

    const budget = await Budget.findOne({
      userId: req.userId,
      categoryId,
      month
    });

    // No budget set → cannot calculate over/within
    if (!budget) {
      return res.status(200).json({
        message: "Expense added (No budget set for this month)",
        status: "NO_BUDGET",
        expense
      });
    }

    // Get all expenses in the same month for the same category
    const allExpenses = await Expense.find({
      userId: req.userId,
      categoryId,
      date: {
        $gte: new Date(`${month}-01`),
        $lte: new Date(`${month}-31`)
      }
    });

    // Add all amounts
    let totalSpent = 0;
    allExpenses.forEach(e => totalSpent += e.amount);

    // Compare
    const status = totalSpent > budget.limitAmount ? "OVER" : "WITHIN";

    return res.status(200).json({
      message: status === "OVER" ? "Over Budget" : "Within Budget",
      status,
      spent: totalSpent,
      limitAmount: budget.limitAmount,
      expense
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


// ➤ GET ALL EXPENSES (Frontend filters by month)
exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ userId: req.userId })
      .populate("categoryId")
      .sort({ date: -1 });

    res.status(200).json(expenses);

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


// ➤ UPDATE EXPENSE
exports.updateExpense = async (req, res) => {
  try {
    const id = req.params.id;

    const updated = await Expense.findOneAndUpdate(
      { _id: id, userId: req.userId },
      req.body,
      { new: true }
    );

    res.status(200).json({
      message: "Expense updated",
      updated
    });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};


// ➤ DELETE EXPENSE
exports.deleteExpense = async (req, res) => {
  try {
    const id = req.params.id;

    await Expense.findOneAndDelete({
      _id: id,
      userId: req.userId
    });

    res.status(200).json({ message: "Expense deleted" });

  } catch (error) {
    res.status(500).json({ message: "Server Error", error });
  }
};
