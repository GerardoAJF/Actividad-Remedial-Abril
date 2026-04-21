import {Schema, model} from "mongoose"

const customerModel = new Schema({
    "name": {"type": String},
    "lastName": {"type": String},
    "email": {"type": String},
    "password": {"type": String},
    "phone": {"type": String},
    "address": {"type": String},
    "isVerified": {"type": Boolean},
    "loginAttempts": {"type": Number},
    "timeOut": {"type": Date},
}, {strict: false, timestamps: false})

export default model("customerModel", customerModel);