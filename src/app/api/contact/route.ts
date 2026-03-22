import { NextResponse } from "next/server";

import { submitContactEnquiry } from "@/lib/contact/service";
import type { ContactApiResponse, ContactSubmissionSource } from "@/lib/contact/types";
import { coerceContactFormValues, validateContactForm } from "@/lib/validation/contact";

function json(body: ContactApiResponse, status: number) {
  return NextResponse.json(body, { status });
}

function getContactPagePath(request: Request): string {
  const referer = request.headers.get("referer");

  if (!referer) {
    return "/contact";
  }

  try {
    return new URL(referer).pathname;
  } catch {
    return "/contact";
  }
}

function buildSubmissionSource(request: Request): ContactSubmissionSource {
  const requestUrl = new URL(request.url);

  return {
    site: "Website_Bianca",
    pathname: getContactPagePath(request),
    origin: requestUrl.origin,
    userAgent: request.headers.get("user-agent"),
    forwardedFor: request.headers.get("x-forwarded-for")
  };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return json(
      {
        ok: false,
        code: "INVALID_REQUEST",
        message: "Please try sending the enquiry again."
      },
      400
    );
  }

  const values = coerceContactFormValues(body);
  const errors = validateContactForm(values);

  if (Object.keys(errors).length > 0) {
    return json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please correct the highlighted fields and try again.",
        errors
      },
      400
    );
  }

  try {
    const result = await submitContactEnquiry(values, {
      source: buildSubmissionSource(request),
      submittedAt: new Date().toISOString()
    });

    if (!result.ok) {
      return json(
        {
          ok: false,
          code: result.code,
          message: result.message
        },
        result.code === "NOT_CONFIGURED" ? 503 : 502
      );
    }

    return json(
      {
        ok: true,
        message: "Your enquiry has been sent successfully. Bianca will be in touch as soon as possible."
      },
      200
    );
  } catch (error) {
    console.error("[contact] unexpected submission error", error);

    return json(
      {
        ok: false,
        code: "DELIVERY_ERROR",
        message: "The enquiry could not be delivered right now. Please try again later."
      },
      500
    );
  }
}
