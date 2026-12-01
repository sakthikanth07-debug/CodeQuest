
import app from './app.js'

const PORT = process.env.PORT || 5000

// Start Express server
app.listen(PORT, () => {
  console.log(`CodeQuest server running on port ${PORT}`)
})
