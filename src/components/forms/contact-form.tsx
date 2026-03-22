"use client";

import { useRef, useState, type FormEvent } from "react";

import type { ContactApiResponse } from "@/lib/contact/types";
import {
  contactFieldDefinitions,
  contactFormInitialValues,
  normalizeContactFormValues,
  validateContactForm
} from "@/lib/validation/contact";
import type { ContactFieldName, ContactFormErrors, ContactFormValues } from "@/types/content";

import { ContactFormField } from "@/components/forms/contact-form-field";

type ContactFormProps = {
  submitLabel?: string;
};

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const fallbackSubmissionError = "The enquiry could not be sent right now. Please try again later.";

export function ContactForm({ submitLabel = "Send enquiry" }: ContactFormProps) {
  const [values, setValues] = useState(contactFormInitialValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touchedFields, setTouchedFields] = useState<Partial<Record<ContactFieldName, boolean>>>({});
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [submissionState, setSubmissionState] = useState<SubmissionState>({ status: "idle" });
  const fieldRefs = useRef<Partial<Record<ContactFieldName, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  function updateValues(nextValues: ContactFormValues, shouldValidate: boolean) {
    setValues(nextValues);

    if (shouldValidate) {
      setErrors(validateContactForm(nextValues));
    }
  }

  function clearSubmissionFeedback() {
    setSubmissionState((currentState) => (currentState.status === "idle" ? currentState : { status: "idle" }));
  }

  function handleChange(name: ContactFieldName, value: string) {
    const nextValues = { ...values, [name]: value };
    updateValues(nextValues, Boolean(touchedFields[name] || hasSubmitted));
    clearSubmissionFeedback();
  }

  function handleBlur(name: ContactFieldName) {
    setTouchedFields((current) => ({ ...current, [name]: true }));
    setErrors(validateContactForm(values));
  }

  function focusFirstInvalidField(nextErrors: ContactFormErrors) {
    for (const field of contactFieldDefinitions) {
      if (nextErrors[field.name]) {
        fieldRefs.current[field.name]?.focus();
        break;
      }
    }
  }

  function setFieldRef(name: ContactFieldName) {
    return (element: HTMLInputElement | HTMLTextAreaElement | null) => {
      fieldRefs.current[name] = element;
    };
  }

  function markAllFieldsTouched() {
    setTouchedFields(
      contactFieldDefinitions.reduce<Partial<Record<ContactFieldName, boolean>>>((allFields, field) => {
        allFields[field.name] = true;
        return allFields;
      }, {})
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextValues = normalizeContactFormValues(values);
    const nextErrors = validateContactForm(nextValues);
    setValues(nextValues);
    setHasSubmitted(true);
    markAllFieldsTouched();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmissionState({ status: "idle" });
      focusFirstInvalidField(nextErrors);
      return;
    }

    setSubmissionState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(nextValues)
      });
      const payload = (await response.json().catch(() => null)) as ContactApiResponse | null;

      if (!payload) {
        throw new Error("Contact API returned a non-JSON response.");
      }

      if (!response.ok || !payload.ok) {
        const nextSubmissionErrors = payload.ok ? {} : payload.errors ?? {};

        if (Object.keys(nextSubmissionErrors).length > 0) {
          setErrors(nextSubmissionErrors);
          focusFirstInvalidField(nextSubmissionErrors);
        }

        setSubmissionState({
          status: "error",
          message: payload.ok ? fallbackSubmissionError : payload.message
        });
        return;
      }

      setValues(contactFormInitialValues);
      setErrors({});
      setTouchedFields({});
      setHasSubmitted(false);
      setSubmissionState({ status: "success", message: payload.message });
    } catch (error) {
      console.error("[contact] failed to submit form", error);
      setSubmissionState({
        status: "error",
        message: fallbackSubmissionError
      });
    }
  }

  const invalidFieldCount = Object.keys(errors).length;
  const isSubmitting = submissionState.status === "submitting";
  const shouldShowSubmissionError = submissionState.status === "error" && invalidFieldCount === 0;

  return (
    <form
      className="space-y-6"
      noValidate
      aria-labelledby="contact-form-heading"
      aria-describedby="contact-form-description"
      aria-busy={isSubmitting}
      onSubmit={handleSubmit}
    >
      <div className="space-y-2">
        <h2 id="contact-form-heading" className="font-display text-3xl text-ink">
          Booking enquiry form
        </h2>
        <p id="contact-form-description" className="max-w-prose text-sm leading-6 text-stone-600">
          Use the form to send a booking enquiry. The required details are checked before submission, and the page
          reports the server result honestly.
        </p>
      </div>

      <div className="rounded-[1.6rem] border border-stone-200 bg-stone-50/80 px-4 py-3 text-sm leading-6 text-stone-700">
        Required fields are reviewed in the browser first. If everything looks valid, the form posts to Bianca&apos;s
        contact endpoint and shows whether delivery succeeded.
      </div>

      {hasSubmitted && invalidFieldCount > 0 ? (
        <div
          id="contact-form-errors"
          className="rounded-[1.6rem] border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          Please correct {invalidFieldCount === 1 ? "the highlighted field" : `${invalidFieldCount} highlighted fields`}{" "}
          and try again.
        </div>
      ) : null}

      {shouldShowSubmissionError ? (
        <div className="rounded-[1.6rem] border border-red-200 bg-red-50/80 px-4 py-3 text-sm text-red-800" role="alert">
          {submissionState.message}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        {contactFieldDefinitions.map((field) => (
          <div key={field.name} className={field.inputType === "textarea" ? "sm:col-span-2" : undefined}>
            <ContactFormField
              field={field}
              value={values[field.name]}
              error={errors[field.name]}
              onBlur={handleBlur}
              onChange={handleChange}
              inputRef={setFieldRef(field.name)}
            />
          </div>
        ))}
      </div>

      <div className="space-y-3 border-t border-stone-200 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-bronze disabled:cursor-not-allowed disabled:bg-stone-400 disabled:hover:bg-stone-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
        >
          {isSubmitting ? "Sending..." : submitLabel}
        </button>
        <p className="text-sm text-stone-600">
          Pressing the button runs the on-page checks first, then attempts to submit the enquiry online.
        </p>
        <div aria-live="polite" aria-atomic="true">
          {submissionState.status === "success" ? (
            <p
              className="rounded-[1.6rem] border border-olive/30 bg-olive/10 px-4 py-3 text-sm text-ink"
              role="status"
            >
              {submissionState.message}
            </p>
          ) : null}
        </div>
      </div>
    </form>
  );
}
