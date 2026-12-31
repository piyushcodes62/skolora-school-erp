import fs from "node:fs/promises";
import path from "node:path";

export const EXPECTED_BACKUP_TABLES = [
  "schoolSettings",
  "users",
  "schoolClasses",
  "subjects",
  "teacherAssignments",
  "schoolIdSequences",
  "uploadedFiles",
  "students",
  "admissionApplications",
  "feeInvoices",
  "paymentTransactions",
  "attendanceRecords",
  "leaveApplications",
  "examTerms",
  "examMarks",
  "studyModules",
  "moduleProgress",
  "quizTests",
  "quizQuestions",
  "quizAttempts",
  "homeworks",
  "timetableEntries",
  "notices",
  "whatsAppLogs",
  "auditLogs",
] as const;

export function buildInMemoryBackupFixture(): string {
  const nowIso = "2026-12-01T10:00:00.000Z";
  const data: Record<string, Array<Record<string, unknown>>> = {};
  for (const table of EXPECTED_BACKUP_TABLES) {
    data[table] = [];
  }

  data.schoolSettings = [
    {
      id: "default",
      schoolName: "Skolora Academy",
      schoolCode: "SCH",
      upiId: "skolora@upi",
      payeeName: "Skolora Academy",
      requireDobForResults: true,
      lateFeePerDay: 20,
      monthlyDueDay: 10,
      updatedAt: nowIso,
    },
  ];
  data.users = [
    {
      id: "u_admin_1",
      email: "admin@skolora.test",
      name: "Test Admin",
      role: "ADMIN",
      isActive: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    {
      id: "u_parent_1",
      email: "parent@skolora.test",
      name: "Test Parent",
      role: "PARENT_STUDENT",
      isActive: true,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
  data.schoolClasses = [
    {
      id: "cls_5a",
      name: "Grade 5",
      section: "A",
      displayName: "Grade 5 - A",
      academicYear: "2026",
      admissionFeeInr: 2500,
      monthlyFeeInr: 1500,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
  data.students = [
    {
      id: "stu_1",
      schoolId: "SCH-2026-0001",
      name: "Aarav Test",
      dob: "2015-05-14",
      gender: "MALE",
      classId: "cls_5a",
      parentUserId: "u_parent_1",
      parentName: "Test Parent",
      parentWhatsapp: "+919811110001",
      parentEmail: "parent@skolora.test",
      status: "ACTIVE",
      admittedAt: nowIso,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
  data.feeInvoices = [
    {
      id: "inv_1",
      invoiceRef: "FEE-202612-0001",
      studentId: "stu_1",
      billingMonth: "2026-12",
      title: "Monthly Tuition Fee",
      baseAmountInr: 1500,
      lateFeeInr: 0,
      totalAmountInr: 1500,
      dueDate: nowIso,
      status: "PAID",
      paidAt: nowIso,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];
  data.paymentTransactions = [
    {
      id: "tx_1",
      targetType: "FEE_INVOICE",
      feeInvoiceId: "inv_1",
      amountInr: 1500,
      method: "UPI_UTR",
      status: "PAID",
      utrNumber: "UTR202600011500",
      verifiedAt: nowIso,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
  ];

  const counts: Record<string, number> = {};
  for (const table of EXPECTED_BACKUP_TABLES) {
    counts[table] = data[table]!.length;
  }

  return JSON.stringify({ counts, data });
}

export async function loadBackupJsonForTest(
  backupDir = path.resolve(process.cwd(), "storage", "backups")
): Promise<string> {
  try {
    const files = await fs.readdir(backupDir);
    const jsonBackups = files.filter((f) => f.endsWith(".json")).sort();
    if (jsonBackups.length >= 1) {
      return await fs.readFile(
        path.join(backupDir, jsonBackups[jsonBackups.length - 1]!),
        "utf8"
      );
    }
  } catch {
    // storage/backups is gitignored and absent in CI environments.
  }
  return buildInMemoryBackupFixture();
}
