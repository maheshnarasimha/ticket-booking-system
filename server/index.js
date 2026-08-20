const http = require('http')

const app = require('./app')
const { connectDatabase } = require('./config/db')
const { nodeEnv, port, clientOrigin } = require('./config/env')
const { setupSocket } = require('./socket')

const startServer = async () => {
  try {
    await connectDatabase()

    const server = http.createServer(app)
    setupSocket(server, clientOrigin)

    server.listen(port, () => {
      console.log(`Server running in ${nodeEnv} mode on port ${port}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
