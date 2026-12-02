import { expect, test } from "vitest";
import { getAPIKey } from "../api/auth.js";
import { IncomingHttpHeaders } from "http";

test("retrives api key from http authorziation headers", () => {
  const headers: IncomingHttpHeaders = {
    authorization: "ApiKey JoMama",
  };
  expect(getAPIKey(headers)).toBe("JoMama");
});
