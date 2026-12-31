import { describe, expect, it } from "vitest";
import schema from "../convex/schema";
import {
  DEMO_RESERVED_EMAILS,
  MAX_PAGINATION_LIMIT,
  clampPageLimit,
} from "../convex/constants";
import { hasConvexConfig } from "../src/lib/convex-server";
import { DEMO_SEED_EMAILS } from "../src/lib/seed-safety";
import { validateBackupPayload } from "../scripts/migrate-prisma-to-convex";
import {
  EXPECTED_BACKUP_TABLES as EXPECTED_TABLES,
  buildInMemoryBackupFixture,
  loadBackupJsonForTest,
} from "./helpers/backup-fixture";

describe("Convex Schema, Security Parity & Safe Migration Tooling", () => {
  it("defines all 25 Prisma domain tables plus revokedTokens and whatsappQueueItems inside convex/schema.ts", () => {
    const schemaTables = Object.keys(schema.tables);
    for (const table of EXPECTED_TABLES) {
      expect(schemaTables).toContain(table);
    }
    expect(schemaTables).toContain("revokedTokens");
    expect(schemaTables).toContain("whatsappQueueItems");
    expect(schemaTables.length).toBe(EXPECTED_TABLES.length + 2);
  });

  it("keeps demo reserved email lists synchronized and enforces Free-plan query pagination bounds", () => {
    expect([...DEMO_RESERVED_EMAILS].sort()).toEqual([...DEMO_SEED_EMAILS].sort());
    expect(clampPageLimit(undefined, 25)).toBe(25);
    expect(clampPageLimit(5000)).toBe(MAX_PAGINATION_LIMIT);
    expect(clampPageLimit(-10)).toBe(1);
  });

  it("hasConvexConfig() stays safely false when Convex env vars are unset", () => {
    const prevUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
    const prevKey = process.env.CONVEX_DEPLOY_KEY;
    try {
      delete process.env.NEXT_PUBLIC_CONVEX_URL;
      delete process.env.CONVEX_DEPLOY_KEY;
      expect(hasConvexConfig()).toBe(false);
    } finally {
      if (prevUrl !== undefined) process.env.NEXT_PUBLIC_CONVEX_URL = prevUrl;
      if (prevKey !== undefined) process.env.CONVEX_DEPLOY_KEY = prevKey;
    }
  });

  it("validates generated database backup integrity and rejects corrupted counts", async () => {
    const rawBackup = await loadBackupJsonForTest();
    const validated = await validateBackupPayload(rawBackup);
    for (const table of EXPECTED_TABLES) {
      expect(typeof validated.counts[table]).toBe("number");
      expect(Array.isArray(validated.data[table])).toBe(true);
    }

    // Always validate the in-memory CI fixture explicitly as well.
    const fixtureValidated = await validateBackupPayload(buildInMemoryBackupFixture());
    expect(fixtureValidated.counts.students).toBe(1);

    const tampered = JSON.stringify({
      counts: { users: 999 },
      data: { users: [] },
    });
    await expect(validateBackupPayload(tampered)).rejects.toThrow(
      /Backup integrity mismatch/i
    );
  });
});
