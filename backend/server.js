import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bodyParser from "body-parser";

import expressRoutes from "./routes/expressRoutes.js"

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use("/expenses", expressRoutes)

// connect to mongodb
mongoose.connect("mongodb+srv://username:<db_password>@cluster0.pck1k.mongodb.net/?appName=Cluster0").then(() => {console.log("connected")})
.catch((err) => {
    console.log("Something went wrong", err)
})

app.listen(3001, () => {
    console.log("Listening on the port 3001")
})