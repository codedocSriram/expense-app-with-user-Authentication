const backEndUrl = "http://localhost:4000/api/users";

const addUser = userDetails => {
  return axios
    .post(`${backEndUrl}/add`, userDetails)
    .then(() => {
      console.log("New User added");
    })
    .catch(err => {
      return err;
    });
};

const loginUser = userDetails => {
  return axios
    .post(`${backEndUrl}/login`, userDetails)
    .then(res => {
      return res.data;
    })
    .catch(err => {
      return err.response.data;
    });
};

async function handleLoginSubmit(event) {
  event.preventDefault();
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  const userDetails = {
    email: email,
    password: password
  };
  const loginResult = await loginUser(userDetails);
  console.log(loginResult);
  if (loginResult.success === false) {
    alert(loginResult.message);
    return;
  }
  localStorage.setItem("token", loginResult.accessToken);
  window.location.href = "./expenses.html";
}

async function handleSignUpSubmit(event) {
  event.preventDefault();
  const username = document.querySelector("#name");
  const email = document.querySelector("#email");
  const password = document.querySelector("#password");
  const userDetails = {
    username: username.value,
    email: email.value,
    password: password.value
  };
  console.log(userDetails);
  await addUser(userDetails);
  username.value = "";
  email.value = "";
  password.value = "";
  window.location.href = "./index.html";
}
