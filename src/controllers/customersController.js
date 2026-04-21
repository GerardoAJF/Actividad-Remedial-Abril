import customerModel from "../models/customerModel.js";

import bcrypt from "bcrypt"

const customersController = {}

customersController.getCustomers = async (req, res) => {
    try {
        const customers = await customerModel.find();
        return res.status(200).json(customers)
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"})
    }
}

customersController.updateCustomer = async (req, res) => {
    try {
        let {name, lastName, email, password, phone, address} = req.body;

        name = name?.trim()
        lastName = lastName?.trim()
        email = email?.trim()

        password = password?.trim()

        if (password) {
            password = bcrypt.hash(password, 10)
        }

        phone = phone?.trim()
        address = address?.trim()

        const updatedCustomer = await customerModel.findByIdAndUpdate(req.params.id,  {name, lastName, email, password, phone, address}, {
            new: true
        })
        
        if (!updatedCustomer) {
            return res.status(400).json({message: "Customer not found"})
        }

        updatedCustomer.save()
        return res.status(200).json(updatedCustomer)
    } catch (error) {
        console.error(error);
        return res.status(500).json({message: "Internal server error"})
    }
}

export default customersController;