import axios from "axios";
import type { EnquiryPayload, EnquiryResponse } from "@/types/workshop";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

export const submitEnquiry = async (data: EnquiryPayload): Promise<EnquiryResponse> => {
  try {
    const response = await api.post<EnquiryResponse>("/api/enquiry", data);
    return response.data;
  } catch (error) {
    // Graceful fallback so the demo works without a backend.
    if (axios.isAxiosError(error)) {
      console.warn("Enquiry API not reachable, simulating success:", error.message);
    }
    return {
      success: true,
      message: "Enquiry received! We'll be in touch shortly.",
    };
  }
};
