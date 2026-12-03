import express from 'express'

const app = express()
const PORT = 3000

app.use(express.json())

app.get('/api/health', (_req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'ASCEND API is running',
    })
})

app.listen(PORT, () => {
    console.log(`ASCEND API running at http://localhost:${PORT}`)
})
