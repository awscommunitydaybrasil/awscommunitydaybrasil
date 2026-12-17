import { describe, expect, it } from "vitest";
import { parseTargetDate } from "./date";

describe("parseTargetDate", () => {
  it("retorna null para vazio, espaços ou inválido", () => {
    expect(parseTargetDate("")).toBeNull();
    expect(parseTargetDate("   ")).toBeNull();
    expect(parseTargetDate(undefined)).toBeNull();
    expect(parseTargetDate("não é data")).toBeNull();
  });

  it("retorna Date para ISO válido", () => {
    const d = parseTargetDate("2026-09-27T09:00:00-03:00");
    expect(d).toBeInstanceOf(Date);
    expect(d?.toISOString()).toBe("2026-09-27T12:00:00.000Z");
  });
});
