import customerModel from "../models/customerModel.js"

import bcrypt from "bcrypt"
import jsonwebtoken from "jsonwebtoken"
import nodemailer from "nodemailer"
import crypto from "crypto"

import config from "../../config.js"

const customerRegisterController = {}

customerRegisterController.registerCustomer = async (req, res) => {
    try {
        let {name, lastName, email, password, phone, address} = req.body;

        name = name?.trim()
        lastName = lastName?.trim()
        email = email?.trim()
        password = password?.trim()
        phone = phone?.trim()
        address = address?.trim()

        if (!email || !password) {
            return res.status(400).json({message: "email and password required"})
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const randomCode = crypto.randomBytes(3).toString("hex")

        const token = jsonwebtoken.sign(
            {name, lastName, email, password: hashedPassword, phone, address, randomCode},
            config.JWT.secret_key,
            {"expiresIn": "15m"}
        )

        res.cookie("registerCustomer", token, {"maxAge": Date.now() + 15 * 60 * 1000})

        const transport = nodemailer.createTransport({
            "service": "gmail",
            "auth": {
                "user": config.email.email,
                "pass": config.email.password
            },
        })         
        transport.sendMail({
            "from": config.email.email,
            "to": email,
            "subject": "Código de verificación para Express C087",
            "text": "El código de verificación de su cuenta es: " + randomCode + ". El código expirará en 15 minutos."
        }, (err, info) => {
            if (err) {
                return res.status(500).json({message: "Error sending the email"})
            } 
            return res.status(200).json({message: "Email sended"})
        })

    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"})
    }
}

customerRegisterController.verifyCode = async (req, res) => {
    try {
        const {verifyCode} = req.body;
        const {name, lastName, email, hashedPassword, phone, address, randomCode} = jsonwebtoken.decode(req.cookies.registerCustomer)

        if (!bcrypt.compare(verifyCode, randomCode)) {
            return res.status(400).json({message: "Invalid verification code"})
        }

        const customer = new customerModel({name, lastName, email, password: hashedPassword, phone, address, isVerified: true})
        customer.save()

        return res.status(200).json(customer)

    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Internal server error"})
    }
}

export default customerRegisterController;