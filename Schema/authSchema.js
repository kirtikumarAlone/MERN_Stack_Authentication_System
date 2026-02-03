const zod = require('zod')

const registerSchema = zod.object({
    email: zod.string().email("Invalid email format"),
    password: zod.string().min(6,'password must be more then 6 ')
    .max(100,'Password must be less then in 100 ')
})

const loginSchema = zod.object({
    email: zod.string().email("Invaild email"),
    password: zod.string().min(1,'passeord required')
})


module.exports = {
    registerSchema,
    loginSchema
}