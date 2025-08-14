import { it, expect, vi } from "vitest";
import { saveTokenToFile } from "./io";
import { promises as fs } from "fs";

vi.mock("fs");

vi.mock("path");

it("should store the token to the file", () => {
  const data = "dummay token";
  const filename = "token.txt";

  saveTokenToFile(data, filename);

  // expect(saveTokenToFile(data, filename)).resolves.toBeUndefined();
  // expect(fs.writeFile).toHaveBeenCalled();
  expect(fs.writeFile).toBeCalledWith(filename, data);
});
