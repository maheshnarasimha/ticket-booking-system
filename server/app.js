const express = require('express')
const cors = require('cors')

const healthRoutes = require('./routes/healthRoutes')
const { clientOrigin } = require('./config/env')

const app = express()

app.use(cors({ origin: clientOrigin }))
app.use(express.json())
app.use('/api', healthRoutes)

module.exports = app
