const dotenv = require("dotenv")
dotenv.config();
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const router = require("./routes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", router);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`API is running on ${PORT}`);
});