import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"

import customerRoutes from "./src/routes/customersRoute.js"
import customerRegisterRoutes from "./src/routes/customerRegisterRoute.js"

const app = express()

app.use(cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    // permitir el envío de cookies y credenciales
    credentials: true
}))
app.use(cookieParser())
app.use(express.json())

app.use("/api/customers", customerRoutes)
app.use("/api/registerCustomer", customerRegisterRoutes)


export default app
