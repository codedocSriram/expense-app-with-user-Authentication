document.addEventListener("DOMContentLoaded", initialize);

const backEndUrl = "http://localhost:4000/api/expenses";

const getUserExpense = userToken => {
  return axios
    .get(`${backEndUrl}/single`, { headers: { Autherization: userToken } })
    .then(res => {
      return res.data;
    })
    .catch(err => {
      return null;
    });
};

const addExpense = (userToken, expenseDetails) => {
  return axios
    .post(`${backEndUrl}/add`, expenseDetails, {
      headers: { autherization: userToken }
    })
    .then(res => {
      return res.data;
    })
    .catch(error => {
      return error;
    });
};

const deleteExpenseById = (id, userToken) => {
  return axios
    .delete(`${backEndUrl}/delete/${id}`, {
      headers: { autherization: userToken }
    })
    .then(res => {
      return res;
    })
    .catch(err => {
      return err;
    });
};

async function initialize() {
  const token = localStorage.getItem("token");
  const expenseList = await getUserExpense(token);
  console.log("Expense List:" + expenseList[0]);
  if (expenseList !== null) {
    for (let i = 0; i < expenseList.length; i++) {
      displayExpense(expenseList[i]);
    }
  }
}

function displayExpense(expenseDetails) {
  const ul = document.querySelector("ul");
  const li = document.createElement("li");

  li.key = expenseDetails.id;
  li.id = expenseDetails.id;
  console.log("Expense id:" + expenseDetails.id);
  console.log("li key" + li.key);
  li.innerHTML = `
    <div>
    <p>Expense for: ${expenseDetails.category}</P>
    <p>Expense spent: ${expenseDetails.expenseamount}</p>
    <p>Expense Description: ${expenseDetails.description}</p>
    </div>`;
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Remove expense";
  deleteButton.addEventListener("click", () => {
    deleteExpense(li);
  });
  li.appendChild(deleteButton);
  ul.appendChild(li);
}

async function handleExpenseSubmit(event) {
  event.preventDefault();
  const expenseamount = document.querySelector("#expenseamount");
  const category = document.querySelector("#category");
  const description = document.querySelector("#description");
  const expenseDetails = {
    expenseamount: expenseamount.value,
    category: category.value,
    description: description.value
  };
  const userToken = localStorage.getItem("token");
  console.log(userToken);
  const addResult = await addExpense(userToken, expenseDetails);
  if (addResult.success === false) {
    alert(addResult.message);
    return;
  }
  const prevExpenses = await getUserExpense(userToken);
  const ul = document.querySelector("ul");
  ul.innerHTML = "";
  for (let i = 0; i < prevExpenses.length; i++) {
    displayExpense(prevExpenses[i]);
  }

  (expenseamount.value = ""), (category.value = ""), (description.value = "");
  console.log(expenseDetails);
}

async function deleteExpense(li) {
  //   console.log(li.key);
  const userToken = localStorage.getItem("token");
  await deleteExpenseById(li.id, userToken);
  li.remove();
}
