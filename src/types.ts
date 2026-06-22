export interface PredictionResult {
  prediction: "SPAM" | "HAM";
  confidence: number;
  reason: string;
}

export interface BatchPredictionResult extends PredictionResult {
  id: number;
  emailText?: string;
}
