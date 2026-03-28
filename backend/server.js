import express from 'express'
import cors from 'cors'
import healthRoutes from './routes/healthRoutes.js'
import patientRoutes from './routes/patientRoutes.js'
import { notFoundHandler } from './utils/httpErrors.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.json({
    name: 'Smart OPD Queue Manager API',
    phase: 2,
    message: 'Patient intake API connected successfully.',
  })
})

app.use('/api/health', healthRoutes)
app.use('/api/patients', patientRoutes)

app.use(notFoundHandler)

const PORT = process.env.PORT || 5001
app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`)
})