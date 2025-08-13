import { it, expect, beforeAll, afterAll, beforeEach, afterEach } from "vitest";
import { encryptMessage, encryptMessagePromise } from "./async";
import CryptoJS from "crypto-js";

beforeAll(() => {
  console.log("Before All");
});

beforeEach(() => {
  console.log("Before each");
});

afterEach(() => {
  console.log("After each");
});

afterAll(() => {
  console.log("After all");
});

it("should encrypt a message", async () => {
  const message = "Programming Hero";
  const secretKey = "4kijeioda#6^82";

  const encryptedData = await new Promise((resolve, reject) => {
    encryptMessage(message, secretKey, (message) => {
      resolve(message);
    });
  });

  expect(encryptedData).toBeDefined();
});

it("should also just pass", async () => {
  const message = "Programming Hero";
  const secretKey = "4kijeioda#6^82";

  const encryptedData = await encryptMessagePromise(message, secretKey);

  expect(encryptedData).toBeDefined();
});

it("should should encrypt the message correctly", async () => {
  const message = "Programming Hero";
  const secretKey = "4kijeioda#6^82";

  const encryptedData = await encryptMessagePromise(message, secretKey);

  expect(encryptedData).toBeDefined();

  const decryptedMessage = CryptoJS.AES.decrypt(
    encryptedData,
    secretKey
  ).toString(CryptoJS.enc.Utf8);
  expect(decryptedMessage).toBe(message);
});
