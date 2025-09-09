const express = require("express");
const app = express();
app.use(express.json());

const store = {}; // holds short URLs

// random 6-char code
const makeCode = () => Math.random().toString(36).slice(2, 8);

// create short URL
app.post("/shorturls", (req, res) => {
  const url = req.body.url;
  if (!url) return res.status(400).json({ error: "URL required" });

  const code = makeCode();
  store[code] = { url, clicks: 0 };
  res.json({ short:`  http://localhost:3000/${code} `});
});

// redirect
app.get("/:code", (req, res) => {
  const e = store[req.params.code];
  if (!e) return res.status(404).json({ error: "Not found" });

  e.clicks++;
  res.redirect(e.url);
});

// stats
app.get("/shorturls/:code", (req, res) => {
  const e = store[req.params.code];
  if (!e) return res.status(404).json({ error: "Not found" });

  res.json({ original: e.url, clicks: e.clicks });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));