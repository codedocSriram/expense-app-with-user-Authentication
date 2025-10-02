const Users = require("../models/users");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const jwtKey = "GKjfoi4TjhKakx087gvnBfpufT9CA8y0/oUh8bQDbxs=";

function generateAccessToken(id, name) {
  return jwt.sign({ userId: id, name: name }, jwtKey);
}

const addNewUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    bcrypt.hash(password, 10, async (err, hash) => {
      if (err) {
        console.log(err);
      }
      await Users.create({
        username,
        email,
        password: hash
      });
      console.log(`User ${username} added`);
      res.status(201).send(`User ${username} added`);
    });
  } catch (error) {
    if (error.message === "Validation error") {
      console.log(`An acount with email id ${req.body.email} already exist`);
      res
        .status(409)
        .send(`An acount with email id ${req.body.email} already exist`);
      return;
    }
    console.log(`An error occured in userController file: ${error.message}`);
    res
      .status(500)
      .send(`An error occured in userController file: ${error.message}`);
  }
};

const checkUser = async (req, res) => {
  try {
    // console.log(req.body);
    const { email, password } = req.body;
    const userExist = await Users.findOne({
      where: {
        email: email
      }
    });
    console.log("userExist: " + userExist);
    if (userExist === null) {
      console.log(`Account does not exist`);
      res.status(404).json({
        success: false,
        status: 404,
        message: "Account does not exist"
      });
      res.end();
      return;
    }
    // const isPasswordTrue = userExist.password == password;
    bcrypt.compare(password, userExist.password, (err, result) => {
      console.log("Error: " + err);
      console.log(result);
      if (err) {
        throw new Error("Error occured in bcrypt");
      }
      if (result) {
        console.log(`Welcome back ${userExist.username}!`);
        const accessToken = generateAccessToken(
          userExist.id,
          userExist.username
        );
        res.status(200).json({
          success: true,
          accessToken: accessToken,
          status: 200,
          message: `Welcome back ${userExist.username}!`
        });

        res.end();
      }
      if (!result) {
        console.log(`Worng password, please try again`);
        res.status(401).json({
          success: false,
          status: 401,
          message: "Worng password, please try again"
        });
        res.end();
        return;
      }
    });
  } catch (error) {
    console.log(`An error occured in userController file: ${error.message}`);
    res.status(500).json({
      success: false,
      status: 500,
      message: `An error occured in userController file: ${error.message}`
    });
    res.end();
  }
};

module.exports = {
  addNewUser,
  checkUser,
  jwtKey
};
