import { contactFieldManifest } from "@/content/assets";
import type {
  ContactFieldDefinition,
  ContactFieldLabel,
  ContactFieldName,
  ContactFormErrors,
  ContactFormValues
} from "@/types/content";

export const contactFieldDefinitions = [
  { name: "name", label: "Name", manifestLabel: "Name (required)", required: true, inputType: "text" },
  { name: "firstName", label: "First Name", manifestLabel: "First Name", required: false, inputType: "text" },
  { name: "lastName", label: "Last Name", manifestLabel: "Last Name", required: false, inputType: "text" },
  { name: "email", label: "Email", manifestLabel: "Email (required)", required: true, inputType: "email" },
  { name: "phone", label: "Phone", manifestLabel: "Phone", required: false, inputType: "tel" },
  { name: "message", label: "Message", manifestLabel: "Message (required)", required: true, inputType: "textarea" }
] as const satisfies readonly ContactFieldDefinition[];

const expectedContactFieldManifest = contactFieldDefinitions.map(
  (field) => field.manifestLabel
) as readonly ContactFieldLabel[];

if (
  contactFieldManifest.length !== expectedContactFieldManifest.length ||
  expectedContactFieldManifest.some((field, index) => contactFieldManifest[index] !== field)
) {
  throw new Error("Contact field manifest drift detected. Update the validation schema to match the observed six fields.");
}

export const contactFormInitialValues: ContactFormValues = {
  name: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: ""
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readContactFieldValue(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function normalizeContactFormValues(values: ContactFormValues): ContactFormValues {
  return {
    name: values.name.trim(),
    firstName: values.firstName.trim(),
    lastName: values.lastName.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    message: values.message.trim()
  };
}

export function coerceContactFormValues(input: unknown): ContactFormValues {
  const record =
    input && typeof input === "object" ? (input as Partial<Record<ContactFieldName, unknown>>) : {};

  return normalizeContactFormValues({
    name: readContactFieldValue(record.name),
    firstName: readContactFieldValue(record.firstName),
    lastName: readContactFieldValue(record.lastName),
    email: readContactFieldValue(record.email),
    phone: readContactFieldValue(record.phone),
    message: readContactFieldValue(record.message)
  });
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const normalizedValues = normalizeContactFormValues(values);
  const errors: ContactFormErrors = {};

  if (!normalizedValues.name) {
    errors.name = "Name is required.";
  }

  if (!normalizedValues.email) {
    errors.email = "Email is required.";
  } else if (!emailPattern.test(normalizedValues.email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!normalizedValues.message) {
    errors.message = "Message is required.";
  }

  return errors;
}
