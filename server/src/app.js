const express = require("express")
const cors = require("cors")
const routes = require("./routes/routes")

require("dotenv").config()

const app = express()

app.use(express.json())
app.use(cors())
app.use(routes)

module.exports = app


// const express = require("express");
// const dotenv = require("dotenv");

// dotenv.config();

// const app = express();

// app.use(express.json());

// app.use("/api", require("./routes/prompt-routes"));

// module.exports = app;