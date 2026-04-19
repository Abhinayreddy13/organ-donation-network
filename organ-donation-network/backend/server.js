const express = require("express");
const cors = require("cors");

const donorRoutes = require("./routes/donorRoutes");
const recipientRoutes = require("./routes/recipientRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/donors", donorRoutes);
app.use("/api/recipients", recipientRoutes);

app.get("/", (req, res) => {
  res.send("Backend Running...");
});

app.listen(5000, () => {
  console.log("Backend server running on port 5000");
});
