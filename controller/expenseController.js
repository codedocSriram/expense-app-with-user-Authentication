const Expenses = require("../models/expenses");

const addNewExpense = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log(userId);
    const { expenseamount, category, description } = req.body;
    await Expenses.create({
      userId: Number(userId),
      expenseamount: Number(expenseamount),
      category,
      description
    });

    console.log(`New expense added`);
    res.status(201).json({
      success: true,
      status: 201,
      message: `New Expense added`
    });
    res.end();
  } catch (error) {
    console.log(`An error occured in expenseController file: ${error.message}`);
    res.status(505).json({
      success: false,
      status: 505,
      message: error.message
    });
    res.end();
  }
};

const getAllExpenses = async (req, res) => {
  try {
    const userId = req.user.id;
    const allExpenses = await Expenses.findAll({
      where: {
        userID: Number(userId)
      }
    });
    if (JSON.stringify(allExpenses) === "[]") {
      console.log(`No expense added, please add new expense`);
      res.status(404).json({
        success: false,
        status: 404,
        message: `No expense added, please add new expense`
      });
      res.end();
      return;
    }
    console.log(allExpenses);
    res.status(200).json(allExpenses);
  } catch (error) {
    console.log(`An error occured in expenseController file: ${error.message}`);
    res.status(505).json({
      success: false,
      status: 505,
      message: error.message
    });
    res.end();
  }
};

const deleteExpenseById = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(req.params);
    const expense = await Expenses.destroy({
      where: {
        id: Number(id)
      }
    });
    if (expense === 0) {
      res.status(404).json({
        success: false,
        status: 404,
        message: `Expense with id: ${id} does not exist`
      });
      res.end();
      return;
    }
    console.log(`Expense with id:${id} deleted`);
    res.status(200).json({
      success: true,
      status: 200,
      message: `Expense with id:${id} deleted`
    });
    res.end();
  } catch (error) {
    console.log(`An error occured in expenseController file: ${error.message}`);
    res.status(505).json({
      success: false,
      status: 505,
      message: error.message
    });
    res.end();
  }
};

module.exports = { addNewExpense, getAllExpenses, deleteExpenseById };
