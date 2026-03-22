import type { ContactFormValues } from "@/types/content";

import { createContactSubmissionPayload } from "@/lib/contact/payload";
import { getContactProvider } from "@/lib/contact/provider";
import type { ContactDeliveryResult, ContactSubmissionSource } from "@/lib/contact/types";

type SubmitContactEnquiryOptions = {
  source: ContactSubmissionSource;
  submittedAt?: string;
};

export async function submitContactEnquiry(
  values: ContactFormValues,
  options: SubmitContactEnquiryOptions
): Promise<ContactDeliveryResult> {
  const payload = createContactSubmissionPayload(values, options);

  return getContactProvider().deliver(payload);
}
