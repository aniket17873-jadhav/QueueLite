const mongoose = require('mongoose')

async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI

  if (!mongoUri) {
    throw new Error('MONGODB_URI is not configured')
  }

  await mongoose.connect(mongoUri)
  console.log('MongoDB connected successfully')
}

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected')
})

mongoose.connection.on('error', () => {
  console.error('MongoDB connection error')
})

module.exports = connectDatabase
