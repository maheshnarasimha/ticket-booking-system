const mongoose = require('mongoose')
const { mongoUri } = require('./env')

const connectDatabase = async () => {
  if (!mongoUri) {
    return
  }

  await mongoose.connect(mongoUri)
}

module.exports = { connectDatabase }
