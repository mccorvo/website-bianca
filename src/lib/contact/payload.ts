import { normalizeContactFormValues } from "@/lib/validation/contact";
import type { ContactFormValues } from "@/types/content";

import type { ContactSubmissionPayload, ContactSubmissionSource } from "@/lib/contact/types";

type CreateContactSubmissionPayloadOptions = {
  source: ContactSubmissionSource;
  submittedAt?: string;
};

export function createContactSubmissionPayload(
  values: ContactFormValues,
  options: CreateContactSubmissionPayloadOptions
): ContactSubmissionPayload {
  return {
    submittedAt: options.submittedAt ?? new Date().toISOString(),
    enquiry: normalizeContactFormValues(values),
    source: options.source
  };
}
