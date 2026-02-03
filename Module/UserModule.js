const mongoose = require("mongoose")
const { email, string } = require("zod")
const { required } = require("zod/mini")
const bcrypt = require('bcryptjs')

const UserSchema = mongoose.Schema({
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        unique:true,
        required:true
    }
})

//hash password
UserSchema.pre('save', async function(next){
    if(!this.isModified('password')) return next();

    this.password = await bcrypt.hash(this.password, 10)
    next()
})

//compare password
UserSchema.methods.comparePassword = async function (candidatepassword) {
    return await bcrypt.compare(candidatepassword, this.password)
}

module.exports = mongoose.model("User" ,UserSchema)