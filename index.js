const express = require("express");
const path = require("path");

const app = express();

app.use(express.static("public"));

// Set EJS as the view engine
app.set("view engine", "ejs");
// Define the directory where your views are located
app.set("views", path.join(__dirname, "views"));

// Use the router for EJS pages
const pagesRouter = require("./routes/pages");
app.use("/", pagesRouter);

app.post("/contact", (req, res) => {
  // Handle contact form submission
  const { email } = req.body;
  console.log(email);
  // Process the data (e.g., save to database, send email)
  res.json({ message: "Your message has been delivered!" });
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});

