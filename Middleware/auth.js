const jwt = require('jsonwebtoken')
const User = require('../Module/UserModule')
const { success } = require('zod')

const authentactionToken = async (req,res,next) =>{
    const authHeaders = req.headers['authorization']
    const token = authHeaders && authHeaders.splt('')[1]

    if(!token){
        return res.status(401).json({
            success:false,
            message:"Access Token not found"
        })
    }

    const decode = jwt.verify(token, process.env.JWT_Key)

    const user = await User.findById(decode.userId).select('-password')

    if(!user){
        return res.status(401).json({
            success:false,
            message:"User did not found"
        })
    }

    req.user = user
}

module.exports = authentactionToken