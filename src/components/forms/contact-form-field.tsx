import type { ChangeEvent } from "react";

import type { ContactFieldDefinition, ContactFieldName } from "@/types/content";

type ContactFormFieldProps = {
  field: ContactFieldDefinition;
  value: string;
  error?: string;
  onBlur: (name: ContactFieldName) => void;
  onChange: (name: ContactFieldName, value: string) => void;
  inputRef?: ((element: HTMLInputElement | HTMLTextAreaElement | null) => void) | undefined;
};

const autocompleteByField: Record<ContactFieldName, string> = {
  name: "name",
  firstName: "given-name",
  lastName: "family-name",
  email: "email",
  phone: "tel",
  message: "off"
};

export function ContactFormField({ field, value, error, onBlur, onChange, inputRef }: ContactFormFieldProps) {
  const id = `contact-${field.name}`;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hintId, error ? errorId : null].filter(Boolean).join(" ");
  const sharedClassName = [
    "w-full rounded-[1.4rem] border px-4 py-3 text-base text-ink shadow-sm transition",
    "placeholder:text-stone-400",
    error
      ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-red-200"
      : "border-stone-300 bg-white focus:border-bronze focus:ring-bronze/25"
  ].join(" ");

  const controlProps = {
    id,
    name: field.name,
    value,
    required: field.required,
    onBlur: () => onBlur(field.name),
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(field.name, event.target.value),
    "aria-invalid": error ? "true" : "false",
    "aria-describedby": describedBy,
    "aria-errormessage": error ? errorId : undefined,
    autoComplete: autocompleteByField[field.name],
    className: sharedClassName
  } as const;

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium uppercase tracking-[0.18em] text-stone-700">
          {field.label}
          {field.required ? " *" : ""}
        </label>
        <span className="text-xs uppercase tracking-[0.18em] text-stone-500">
          {field.required ? "Required" : "Optional"}
        </span>
      </div>

      {field.inputType === "textarea" ? (
        <textarea
          {...controlProps}
          ref={inputRef as ((element: HTMLTextAreaElement | null) => void) | undefined}
          rows={7}
        />
      ) : (
        <input
          {...controlProps}
          ref={inputRef as ((element: HTMLInputElement | null) => void) | undefined}
          type={field.inputType}
          inputMode={field.inputType === "tel" ? "tel" : undefined}
        />
      )}

      <p id={hintId} className="text-sm text-stone-500">
        {field.required ? "Please complete this field." : "You can leave this blank if it does not apply."}
      </p>

      {error ? (
        <p id={errorId} className="text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
