import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { proxy } from "../src/proxy";

describe("Proxy & Security Headers (Offline CI Guard)", () => {
  it("sets per-request nonce CSP with strict-dynamic, Turnstile frame-src, and HSTS in production", () => {
    const prevNodeEnv = process.env.NODE_ENV;
    try {
      Object.assign(process.env, { NODE_ENV: "production" });

      const req1 = new NextRequest("https://skolora.example/admission", {
        headers: { "x-forwarded-proto": "https" },
      });
      const req2 = new NextRequest("https://skolora.example/login", {
        headers: { "x-forwarded-proto": "https" },
      });

      const res1 = proxy(req1);
      const res2 = proxy(req2);

      const csp1 = res1.headers.get("content-security-policy") ?? "";
      const csp2 = res2.headers.get("content-security-policy") ?? "";

      const nonce1 = /'nonce-([^']+)'/.exec(csp1)?.[1];
      const nonce2 = /'nonce-([^']+)'/.exec(csp2)?.[1];
      expect(nonce1).toBeTruthy();
      expect(nonce2).toBeTruthy();
      expect(nonce1).not.toBe(nonce2);

      const scriptSrc = csp1
        .split(";")
        .map((d) => d.trim())
        .find((d) => d.startsWith("script-src "));
      expect(scriptSrc).toContain("'strict-dynamic'");
      expect(scriptSrc).not.toContain("'unsafe-inline'");
      expect(scriptSrc).not.toContain("'unsafe-eval'");

      const frameSrc = csp1
        .split(";")
        .map((d) => d.trim())
        .find((d) => d.startsWith("frame-src "));
      expect(frameSrc).toContain("https://challenges.cloudflare.com");
      expect(csp1).toContain("frame-ancestors 'none'");

      expect(res1.headers.get("strict-transport-security")).toBe(
        "max-age=31536000; includeSubDomains"
      );
      expect(res1.headers.get("x-frame-options")).toBe("DENY");
      expect(res1.headers.get("x-content-type-options")).toBe("nosniff");
      expect(res1.headers.get("referrer-policy")).toBe(
        "strict-origin-when-cross-origin"
      );
    } finally {
      Object.assign(process.env, { NODE_ENV: prevNodeEnv });
    }
  });
});
