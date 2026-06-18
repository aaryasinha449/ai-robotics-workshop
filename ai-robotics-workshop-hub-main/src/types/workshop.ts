export interface WorkshopDetail {
  label: string;
  value: string;
  icon: string;
}

export interface LearningOutcome {
  title: string;
  description: string;
  icon: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface EnquiryPayload {
  name: string;
  email: string;
  phone: string;
}

export interface EnquiryResponse {
  success: boolean;
  message: string;
}
