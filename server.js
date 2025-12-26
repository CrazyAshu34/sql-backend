const express = require("express");
const app = express();
const port = 3000;
const userRouter = require("./Routes/user");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Node JS");
});

app.use("/api/users", userRouter);

app.use((req, res) => {
  res.status(404).send("Sorry, that route doesn't exist!");
});

app.listen(port, () => {
  console.log("your port is running on http://localhost:" + port);
});
