const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const userSchema = new Schema(
    {
        fname: {
            type: "String",
            required: true
        },
        lname: {
            type: "String",
            required: true
        },
        email: {
            type: "String",
            required: true,
        },
        password: {
            type: "String",
            required: true,
        },
    },
    { timestamps: true }
);

const user = mongoose.model("data",userSchema );
module.exports = user;