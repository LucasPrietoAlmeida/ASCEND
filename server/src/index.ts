import 'dotenv/config'
import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import { healthSchema } from './schemas/health.schema.js'
import { globalRateLimiter } from './middlewares/rate-limit.middleware.js'
import { prisma } from './lib/prisma.js'

const app = express()
const PORT = Number(process.env.PORT) || 3000

const corsOptions: cors.CorsOptions = {
    origin: (origin, callback) => {
        const allowedOrigins = ['http://localhost:5173']

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true)
            return
        }

        callback(null, false)
    },
}

app.use(helmet())
app.use(cors(corsOptions))
app.use(globalRateLimiter)
app.use(express.json())

app.get('/api/health', (_req, res) => {
    const response = {
        status: 'ok',
        message: 'ASCEND API is running',
    }

    const validation = healthSchema.safeParse(response)

    if (!validation.success) {
        res.status(500).json({
            status: 'error',
            message: 'Invalid health check response',
        })
        return
    }

    res.status(200).json(validation.data)
})

async function startServer() {
    try {
        await prisma.$connect()

        console.log('PostgreSQL connected successfully')

        app.listen(PORT, () => {
            console.log(`ASCEND API running at http://localhost:${PORT}`)
        })
    } catch (error) {
        console.error('Failed to connect to PostgreSQL:', error)
        process.exit(1)
    }
}

startServer()