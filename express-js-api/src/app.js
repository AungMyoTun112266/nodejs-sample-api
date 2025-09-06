const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const routes = require("./routes");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// core middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// routes
app.use("/", routes);

// 404 + error middleware
app.use(notFound);
app.use(errorHandler);

module.exports = app;
