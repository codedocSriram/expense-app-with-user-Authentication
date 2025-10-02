const express = require("express");
const expenseController = require("../controller/expenseController");
const auth = require("../middleware/auth");
const expenseRouter = express.Router();

expenseRouter.post("/add", auth.authenticate, expenseController.addNewExpense);
expenseRouter.get(
  "/single",
  auth.authenticate,
  expenseController.getAllExpenses
);
expenseRouter.delete(
  "/delete/:id",
  auth.authenticate,
  expenseController.deleteExpenseById
);
module.exports = expenseRouter;
