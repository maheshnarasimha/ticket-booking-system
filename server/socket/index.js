const { Server } = require('socket.io')

const setupSocket = (httpServer, clientOrigin) => {
  const io = new Server(httpServer, {
    cors: {
      origin: clientOrigin,
      methods: ['GET', 'POST']
    }
  })

  io.on('connection', (socket) => {
    socket.emit('connected', { message: 'Socket connection established' })
  })

  return io
}

module.exports = { setupSocket }
