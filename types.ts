
export interface UserProfile {
  email: string;
  name: string;
}

export interface HealthData {
  age: number;
  weight: number;
  systolic: number;
  diastolic: number;
  isSmoker: boolean;
  alcoholConsumption: 'None' | 'Occasional' | 'Regular' | 'Frequent';
  physicalActivity: 'Low' | 'Moderate' | 'High';
}

export interface PredictionResult {
  riskScore: number;
  riskCategory: 'Low' | 'Moderate' | 'High' | 'Critical';
  analysis: string;
  precautions: string[];
  recommendations: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
