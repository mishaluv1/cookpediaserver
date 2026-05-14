require('dotenv').config()
const express=require('express')
const cors=require('cors')
require('./dbConnection/connection')
const router=require('./routes/router')

const cookpediaServer=express()
cookpediaServer.use(cors())
cookpediaServer.use(express.json())
cookpediaServer.use(router)
const PORT=process.env.PORT || 3000

cookpediaServer.listen(PORT,()=>{
    console.log(`cookpediaServer running at port ${PORT} and waiting for client request`);
        
    })


cookpediaServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>cookpedia server running and waiting for client request</h1>`)

})



