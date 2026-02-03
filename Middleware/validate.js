const { success } = require("zod")

const validate = (schema) =>{
    return (req,res,next) =>{
        try{
            schema.pares(req.body)
            next()
        }catch(error){
            return res.status(400).json({
                success: false,
                message: "Validation error",
                errors : error.error.map(err =>({
                    field:error[0],
                    message:error.message
                }))
            })
        }
    }
}

module.exports = validate