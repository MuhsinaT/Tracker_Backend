const express = require("express");
const auth = require("../middleware/authMiddleware");

const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense
} = require("../controllers/expenseController");

const router = express.Router();

router.post("/", auth, addExpense);      // Add expense
router.get("/", auth, getExpenses);      // Get ALL expenses
router.patch("/:id", auth, updateExpense); // Update
router.delete("/:id", auth, deleteExpense); // Delete

module.exports = router;
