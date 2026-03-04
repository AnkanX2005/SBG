import axios from "axios"

const ML_SERVER_URL = process.env.ML_SERVER_URL ?? "http://127.0.0.1:5001"

export interface MLPrediction {
  url: string
  result: "safe" | "suspicious"
  confidence: number
}

export async function callMLServer(url: string): Promise<MLPrediction> {
  const response = await axios.post<MLPrediction>(
    `${ML_SERVER_URL}/scan`,
    { url },
    { timeout: 10_000 }
  )
  return response.data
}
