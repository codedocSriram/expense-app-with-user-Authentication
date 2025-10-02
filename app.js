const express = require("express");
const usersRouter = require("./routes/usersRouter");
const expenseRouter = require("./routes/expenseRouter");
const db = require("./utils/dbConnection");
require("./models");
const app = express();

app.use(express.json());

app.use(express.static("./public"));

app.use("/api/users", usersRouter);

app.use("/api/expenses", expenseRouter);

db
  .sync({ force: false })
  .then(() => {
    app.listen(4000, () => {
      console.log("Server is running in port 4000");
    });
  })
  .catch(err => {
    console.log(err);
  });
