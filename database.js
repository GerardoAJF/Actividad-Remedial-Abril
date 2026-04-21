import mongoose from "mongoose"

mongoose.connect("mongodb://localhost:27017/ExpressC087")

const connection = mongoose.connection

connection.once("open", () => console.log("DB is connected") )
connection.once("disconnected", () => console.log("DB is disconnected"))
connection.once("error", (error) => console.log("Error found " + error))