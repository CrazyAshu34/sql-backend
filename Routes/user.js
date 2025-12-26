const express = require("express");
const {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
} = require("../Controllers/auth.controller");

const router = express.Router();

router.post("/create", createUser);
// router.patch("/update", updateUser);
// router.get("/getall", getAllUsers);
// router.get("/getsingle", getSingleUser);
// router.delete("/delete/:id", deleteUser);

module.exports = router;
