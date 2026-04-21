import mongoose, { Schema, model } from "mongoose";

const packetModel = new Schema({
    "trackingNumber": {"type": Number},
    "weigth": {"type": Number},
    "dimensions": {"type": Number},
    "description": {"type": String},
    "senderId": {"type": Schema.Types.ObjectId},
    "receiverId": {"type": Schema.Types.ObjectId},
    "status": {"type": Boolean},
}, {strict: true, timestamps: true})

export default model("packetModel", packetModel)