const express = require("express");
const app = express();

app.set("view engine", "ejs");
app.get("/", (req, res) => {
  const user = "Harsha";
  const items = ["Pen", "Book", "Laptop"];
  res.render("home", { user, items });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
