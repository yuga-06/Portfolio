import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact";
import { appendContactMessage } from "./contact.server";

// Public on purpose: any visitor may send a message. Input is validated before use.
export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => appendContactMessage(data));
