const db = require("../config/db");

exports.createUser = (req, res) => {
  const { name, email, password } = req?.body;
  console.log("user----->", name, email, password);
  // check empty
  if (!name.trim() || !email.trim() || !password.trim()) {
    return res
      .status(400)
      .json({ message: "name email and password can't be empty" });
  }
  // create payload
  // const payload = {
  //   id: Date.now(),
  //   name,
  //   email,
  //   password,
  // };
  const id = Date.now();
  const sql = "INSERT INTO users (id,name, email, password) VALUES (?,?,?,?)";
  db.query(sql, [id, name, email, password], (err, result) => {
    // check error
    if (err) {
      res.status(500).json({ error_message: err.message });
    }
  });
  // success message
  res
    .status(200)
    .json({
      message: "congrats you created new user",
      user: { id, name, email, password },
    });
};

// exports.getAllUsers = (req, res) => {
//   return res.status(200).json({ message: "you all users", userDB });
// };
// exports.getSingleUser = (req, res) => {
//   const email = req.query.email;

//   console.log("email---->", email);

//   if (!email) {
//     res.status(400).json({ message: "empty email " });
//   }
//   const fi = userDB.find((f) => f.email === email);
//   return res.status(200).json({ message: "you all users", fi });
// };
// exports.updateUser = (req, res) => {
//   const userEmail = req.query.email;
//   const { email } = req.body;

//   if (!userEmail) {
//     return res.status(404).message("email can't be empty");
//   }
//   if (!email) {
//     return res.status(404).json({ message: "can not be empty" });
//   }
//   const findUserIdx = userDB.findIndex((item) => item.email === userEmail);
//   userDB[findUserIdx].email = email;

//   console.log(email, password);

//   return res
//     .status(200)
//     .json({ message: "your user", user: userDB[findUserIdx] });
// };

// exports.deleteUser = (req, res) => {
//   const id = Number(req.params.id);
//   console.log("id----->", id);
//   const vanishUser = userDB.filter((f) => f.id === id);
//   console.log(vanishUser);

//   return res.status(200).json({ message: "user deleted", vanishUser });
// };
