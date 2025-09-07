const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

app.use(express.json());


app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,
  })
);


app.get("/", (req, res) => {
  res.send("Server is running!");
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/item", require("./routes/item"));
app.use("/api/cart", require("./routes/cart"));


mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("DB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on http://localhost:${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.error(" DB connection failed:", err);
  });
