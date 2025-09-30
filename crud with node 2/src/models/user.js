const mongoose = require("mongoose")

const userSchema =  new mongoose.Schema({
    name:{ type: String, require: true, MessageEvent: "Please Name is Req."},
    email: { type: String, require: true, MessageEvent: "Pease Email is Req."},
    password: { type: String, require: true, MessageEvent: "Please Password is Req."}
});

module.exports =  mongoose.model("users",userSchema);