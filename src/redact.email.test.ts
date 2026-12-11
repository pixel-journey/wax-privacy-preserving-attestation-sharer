import { describe, expect, it } from "vitest";
import { keptEmailAfterSecret } from "./redact";

describe("keptEmailAfterSecret", () => {
  it("drops secret and keeps email", () => {
    expect(
      keptEmailAfterSecret({ email: "a@b.co", secret: "nope" })
    ).toEqual({ ok: true, email: "a@b.co" });
  });
});
