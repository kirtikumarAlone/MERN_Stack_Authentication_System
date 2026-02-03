require("dotenv").config();
const experss = require('express')
const connection = require('./config/database')
const authRouter = require('./routes/route');
const connectDB = require("./config/database");

const app = experss()

app.use(experss.json())
app.use(experss.urlencoded({extended:true}))

connectDB();

app.use('/api/auth',authRouter)

app.get('/health', (req,res)=>{
    res.json({status:'ok', message: 'Severis running'});
});

app.use((err,req,res,next) =>{
    console.log(err.stack);
    res.status(500).json({
        success:false,
        message:"something went wrong"
    });
});

const PORT = process.env.port || 5000;

app.listen(PORT,()=>{
    consloe.log(`sever is running on ${PORT}`)
})
 