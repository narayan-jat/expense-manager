import mongoose from "mongoose";

const Schema = mongoose.Schema;

const expenseCategorySchema = new Schema({
    "-id": String,
    "name": String
}, {collection: "expense_categories"});


const ExpenseCategory = mongoose.model("ExpenseCategory", expenseCategorySchema);

export default ExpenseCategory;