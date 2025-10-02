const Users = require("./users");
const Expenses = require("./expenses");

Users.hasMany(Expenses);
Expenses.belongsTo(Users);

module.exports = {
  Users,
  Expenses
};
