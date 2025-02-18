import mongoose from "mongoose";

const dataSchema = new mongoose.Schema({
    name: String,
    salary:Number,
    language: String,
    city:String,
    isManager: Boolean
});

export const employee = mongoose.model("Data generator", dataSchema);
export default employee
