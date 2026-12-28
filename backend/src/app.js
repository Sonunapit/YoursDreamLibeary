const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { env } = require("./config/env");
const { errorHandler, notFound } = require("./middlewares/error");
const routes = require("./routes");

const app = express();

app.use(cors({ origin: env.clientUrl, credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());

app.use(cors({
  origin: env.clientUrl,
  credentials: true
}));

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "YourDreamLibrary Backend is running 🚀"
  });
});

console.log("ENV:", import.meta.env);
console.log("API:", import.meta.env.VITE_API_URL);

app.use("/api", routes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;