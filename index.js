require('dotenv').config()
const express = require('express')
const cors = require('cors')
require('./dbConnection/connection')
const router = require('./routes/router')

const cookpediaServer = express()

cookpediaServer.get('/', (req, res) => {
    res.status(200).send("<h1>Cookpedia Server is running and waiting for client requests!</h1>")
})

cookpediaServer.use(cors())
cookpediaServer.use(express.json())
cookpediaServer.use(router)

const PORT = process.env.PORT || 3000

cookpediaServer.listen(PORT, () => {
    console.log(`Cookpedia Server started at port: ${PORT}`);
})
