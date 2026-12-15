import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opening",
  message: "We would like to talk to you about a role.",
};

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects a message shorter than 10 characters", () => {
    expect(contactSchema.safeParse({ ...valid, message: "Hi" }).success).toBe(false);
  });
});
