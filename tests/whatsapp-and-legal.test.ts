import { execFileSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatMetaPhone } from "../src/lib/whatsapp";

describe("WhatsApp Live-Readiness & Legal Pages Suite", () => {
  it("normalizes Indian and international phone numbers via formatMetaPhone", () => {
    expect(formatMetaPhone("9876543210")).toBe("919876543210");
    expect(formatMetaPhone("09876543210")).toBe("919876543210");
    expect(formatMetaPhone("+91 98765-43210")).toBe("919876543210");
    expect(formatMetaPhone("919876543210")).toBe("919876543210");
    expect(formatMetaPhone("+1 (415) 555-0199")).toBe("14155550199");
    expect(formatMetaPhone("+44 7700 900123")).toBe("447700900123");
  });

  it("uses hasPendingWhatsAppItems in convex/whatsappQueue.ts instead of stale claimed.hasMore", async () => {
    const src = await fs.readFile(
      path.resolve(process.cwd(), "convex", "whatsappQueue.ts"),
      "utf8"
    );
    expect(src).toContain("export const hasPendingWhatsAppItems = internalQuery");
    expect(src).toContain("internal.whatsappQueue.hasPendingWhatsAppItems");
    expect(src).not.toContain("if (claimed.hasMore)");
    expect(src).toContain("function formatMetaPhone(phone: string)");
    expect(src).toContain("to: formatMetaPhone(params.recipientPhone)");
  });

  it("keeps payment files completely untouched in git diff", () => {
    const diffOutput = execFileSync("git", ["diff", "--name-only"], {
      encoding: "utf8",
    });
    const modifiedFiles = diffOutput
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    for (const file of modifiedFiles) {
      expect(file).not.toBe("src/lib/payments.ts");
      expect(file.startsWith("src/app/api/payments/")).toBe(false);
      expect(file.startsWith("src/app/api/webhooks/")).toBe(false);
    }
  });
});
