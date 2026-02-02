const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require('dotenv').config();
const PORT =3001;
const taskRoutes = require("./routes/taskRoutes");


const app = express();

app.use(cors());
app.use(express.json());
app.use("/tasks", taskRoutes);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => console.log(`Server running on ${PORT}`))
  })
  .catch(err => console.error('MongoDB connection error:', err))