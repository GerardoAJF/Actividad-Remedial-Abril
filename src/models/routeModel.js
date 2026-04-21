import {Schema, model} from "mongoose"

const routeModel = new Schema({
    origin: {"type": String},
    destination: {"type": String},
    distance: {"type": Number},
    estimatedTime: {"type": Number},
}, {strict: false, timestamps: false})

export default model("routeModel", routeModel)
