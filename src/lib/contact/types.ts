import type { ContactFormErrors, ContactFormValues } from "@/types/content";

export type ContactApiErrorCode = "INVALID_REQUEST" | "VALIDATION_ERROR" | "NOT_CONFIGURED" | "DELIVERY_ERROR";

export interface ContactApiSuccessResponse {
  ok: true;
  message: string;
}

export interface ContactApiErrorResponse {
  ok: false;
  code: ContactApiErrorCode;
  message: string;
  errors?: ContactFormErrors;
}

export type ContactApiResponse = ContactApiSuccessResponse | ContactApiErrorResponse;

export interface ContactSubmissionSource {
  site: "Website_Bianca";
  pathname: string;
  origin: string | null;
  userAgent: string | null;
  forwardedFor: string | null;
}

export interface ContactSubmissionPayload {
  submittedAt: string;
  enquiry: ContactFormValues;
  source: ContactSubmissionSource;
}

export interface ContactDeliverySuccess {
  ok: true;
}

export interface ContactDeliveryFailure {
  ok: false;
  code: "NOT_CONFIGURED" | "DELIVERY_ERROR";
  message: string;
}

export type ContactDeliveryResult = ContactDeliverySuccess | ContactDeliveryFailure;
