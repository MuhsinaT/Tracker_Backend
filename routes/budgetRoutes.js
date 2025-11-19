const express = require("express");
const auth = require("../middleware/authMiddleware");

const {
  setBudget,
  getAllBudgets,
  deleteBudget,
  updateBudget
} = require("../controllers/budgetController");

const router = express.Router();

router.post("/", auth, setBudget);          // create OR update via upsert
router.get("/", auth, getAllBudgets);       // get all budgets
router.patch("/:id", auth, updateBudget);   // update by ID
router.delete("/:id", auth, deleteBudget);  // delete

module.exports = router;
