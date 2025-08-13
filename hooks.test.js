import { it, expect } from "vitest";
import { User } from "./hooks";
import { beforeEach } from "vitest";

const testEmail = "test@gmail.com";
let user;

beforeEach(() => {
  user = new User(testEmail);
});

it("should have all email property", () => {
  expect(user).toHaveProperty("email");
});

it("should update the email", () => {
  const newTestEmail = "test2@gmail.com";

  user.updateEmail(newTestEmail);

  expect(user.email).toBe(newTestEmail);
});

it("should store the provided email", () => {
  expect(user.email).toBe(testEmail);
});

it("should clear the email", () => {
  user.clearEmail();

  expect(user.email).toBe("");
});
