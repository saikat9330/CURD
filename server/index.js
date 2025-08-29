const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require('dotenv');
const bodypreser = require("body-parser");
// import { route } from "./routes/route.js";

// initiate express
const app = express();

//require dotenv config mode
dotenv.config();



app.use(bodypreser.json());
app.use(cors())


// Connecting to Database


const port = process.env.PORT || 7000;
const url = process.env.dbURL;

mongoose
  .connect(url).then((result) =>{
    console.log("DB connected successfully");
    app.listen(port, () => {
      console.log(`server is running on port: ${port}`);
    })
})
  .catch((err) => console.log(err));

const appRoutes = require("./routes/route");
app.use(appRoutes);








