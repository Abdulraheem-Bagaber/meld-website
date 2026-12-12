/** Validation shared by the form and the API route. */

export const serviceIds = ["consulting", "implementation", "integration", "qa", "managed", "unsure"] as const;

export const inquiryFields = ["name", "company", "email", "service", "message"] as const;
export type InquiryField = (typeof inquiryFields)[number];
export type Inquiry = Record<InquiryField, string>;

export const limits: Record<InquiryField, number> = {
  name: 100,
  company: 120,
  email: 200,
  service: 40,
  message: 4000,
};

/** Hidden from people. Bots that fill every field give themselves away. */
export const honeypot = "company_fax";

const emailPattern = /^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:".]{2,}$/;

const rules: Record<InquiryField, (value: string) => boolean> = {
  name: (v) => v.length >= 2,
  company: (v) => v.length >= 2,
  email: (v) => emailPattern.test(v),
  service: (v) => (serviceIds as readonly string[]).includes(v),
  message: (v) => v.length >= 20,
};

export const isFieldValid = (field: InquiryField, value: string) => {
  const trimmed = value.trim();
  return trimmed.length <= limits[field] && rules[field](trimmed);
};

export const invalidFields = (values: Inquiry) => inquiryFields.filter((field) => !isFieldValid(field, values[field]));

/** Reads untrusted input into a complete, trimmed inquiry. */
export function readInquiry(input: unknown): Inquiry {
  const source = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const read = (field: InquiryField) => {
    const value = source[field];
    return typeof value === "string" ? value.trim() : "";
  };
  return { name: read("name"), company: read("company"), email: read("email"), service: read("service"), message: read("message") };
}

export type InquiryError = "invalid" | "unconfigured" | "rate" | "delivery";
