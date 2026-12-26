require('dotenv').config()

const cors = require('cors')
const express = require('express')
const connectDatabase = require('./config/database')

const app = express()
const PORT = process.env.PORT || 5000
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173'

app.use(cors({ origin: CLIENT_URL }))
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found' })
})

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err)
  }

  console.error(err)
  res.status(err.status || 500).json({ message: 'Internal server error' })
})

async function startServer() {
  try {
    await connectDatabase()

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`)
    })
    } catch (error) {
    console.error('Failed to connect to MongoDB.')
    console.error('Reason:', error.message)
    console.error('Server was not started.')
    process.exit(1)
  }
}

startServer()
