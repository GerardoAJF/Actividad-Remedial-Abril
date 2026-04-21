import {Schema, Shema, model} from "mongoose"

const vehicleModel = new Schema({
    "plate": {"type": String},
    "model": {"type": String},
    "capacity": {"type": Number},
    "status": {"type": String},
    "driverId": {"type": Schema.Types.ObjectId}
}, {strict: false, timestamps: false})

export default model("vehicleModel", vehicleModel)