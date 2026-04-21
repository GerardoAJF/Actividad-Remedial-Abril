import express from "express"

import customerRegisterController from "../controllers/customerRegisterController.js"

const router = express.Router();
router.route("/")
.post(customerRegisterController.registerCustomer)

router.route("/verifyCode")
.post(customerRegisterController.verifyCode)

export default router;