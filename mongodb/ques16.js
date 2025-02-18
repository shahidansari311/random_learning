import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import employee from "./models/ques16.js";

const app = express();
const port = 3000;

app.use(cors());
app.set("view engine", "ejs");


async function connectDB() {
    await mongoose.connect("mongodb://localhost:27017/company");
    console.log("Connected to MongoDB");
}
connectDB();

app.get('/', (req, res) => {
    res.render("index", { foo: "FOO" });
});

app.get("/generate", async (req, res) => {
    for (let i = 0; i < 11; i++) {
        await employee.create({
            name: "Shahid",
            salary: 45000,
            language: "Python",
            city: "Delhi",
            isManager: true
        });
    }
    res.json({ message: "Employees generated successfully!" });
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
