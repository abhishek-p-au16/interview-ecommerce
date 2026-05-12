import { body } from "express-validator";

const userValidation  = [
    body("name").notEmpty().withMessage("Name should not be null"),
    body("email").notEmpty().withMessage("Email should not be null"),
    body("password").notEmpty().withMessage("Password should not be null"),
    body("mobileNumber").notEmpty().withMessage("Mobile number should not be null"),
    body("role").notEmpty().withMessage("role should not be null"),
]

export default userValidation