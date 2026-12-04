import { test, expect } from "@playwright/test";
import { contactSchema } from "../src/lib/validation";
const valid = {
  name: "Test Person",
  email: "test@example.com",
  organization: "Example Organization",
  phone: "",
  interest: "technology",
  message: "A meaningful inquiry about a new technology project.",
  website: "",
  startedAt: Date.now() - 5000,
};
test("shared schema accepts intended contact data and trims input", () => {
  const result = contactSchema.safeParse({ ...valid, name: "  Test Person  " });
  expect(result.success).toBe(true);
  if (result.success) expect(result.data.name).toBe("Test Person");
});
test("shared schema rejects malformed email, missing organization, invalid interest and long messages", () => {
  for (const data of [
    { ...valid, email: "invalid" },
    { ...valid, organization: "" },
    { ...valid, interest: "invalid" },
    { ...valid, message: "x".repeat(5001) },
    { ...valid, phone: "<script>" },
    { ...valid, name: "" },
  ])
    expect(contactSchema.safeParse(data).success).toBe(false);
});
