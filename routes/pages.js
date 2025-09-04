const express = require("express");
const router = express.Router();

// // Home page
// router.get('/', (req, res) => {
//   res.render('index', { title: 'Home', heading: 'Welcome to Novax Assets Frontend!' });
// });

// // Example dynamic page route (add more as needed)
// router.get('/:page', (req, res) => {
//   const page = req.params.page;
//   // You can add logic to render different views based on page name
//   // For now, render index.ejs with dynamic title/heading
//   res.render('index', { title: page.charAt(0).toUpperCase() + page.slice(1), heading: `Welcome to the ${page} page!` });
// });

// List of EJS files to route
const pages = [
  "index",
  "about-us",
  "faq",
  "terms",
  "mortgage",
  "etf",
  "faq",
  "contact-us",
  // "reits",
  // "robo",
  // "rrsp",
  // "sdt",
  // "sipp",
  // "hysa",
];
// router.get("/", (req, res) => {
//   res.render("index.ejs");
// });

pages.forEach((page) => {
  router.get(`/${page === "index" ? "" : page}`, (req, res) => {
    res.render(page);
  });
});

module.exports = router;

