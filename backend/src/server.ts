import express, { Request, Response, NextFunction } from "express"
import cors from "cors"
import dotenv from "dotenv"
import scanRoute from "./routes/scan.js"

dotenv.config()

const app = express()

// Allow frontend + extension requests
app.use(cors())

// Parse JSON bodies
app.use(express.json())

// Mount scan route
app.use("/api/scan", scanRoute)

// Health check route
app.get("/", (_req: Request, res: Response) => {
  res.send("Secure Browse Guard Backend Running")
})

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  res.status(500).json({ error: "Internal server error" })
})

const PORT = Number(process.env.PORT) || 5000
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
