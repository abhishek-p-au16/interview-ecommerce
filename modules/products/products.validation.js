import { body } from "express-validator";

const productValidation  = [
    body("title").notEmpty().withMessage("Title should not be null"),
    body("price").notEmpty().withMessage("price should not be null"),

]

export default productValidation