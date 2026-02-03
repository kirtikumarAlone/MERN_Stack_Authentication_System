const mongoose = require('mongoose')
const bycript = require('bcryptjs')

const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.Database_API).then(
            console.log("The Database is Connected"))
    }catch(error){
        console.log("Error :" , error)
        process.exit(1)
    }
}

module.exports = connectDB