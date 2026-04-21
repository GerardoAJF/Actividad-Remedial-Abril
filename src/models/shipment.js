import {Schema, model} from "mongoose"

const shipmentModel = new Schema({
    "packageId": {"type": Schema.Types.ObjectId},
    "routeId": {"type": Schema.Types.ObjectId},
    "driverId": {"type": Schema.Types.ObjectId},
    "vehicleId": {"type": Schema.Types.ObjectId},
    "departureDate": {"type": Date},
    "deliveryDate": {"type": Date},
    "statud": {"type": String}

}, {strict: false, timestamps: false})

export default model("shipmentModel", shipmentModel)