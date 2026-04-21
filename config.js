import dotenv from "dotenv"

dotenv.config()

const config = {
    JWT: {
        secret_key: process.env.SECRET_KEY
    },
    email: {
        email: process.env.EMAIL,
        password: process.env.EMAIL_PASSWORD
    }
}

export default config