import bcrypt from "bcryptjs";
import { PrismaClient, RecordType, Role, UserStatus } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("Password123!", 10);

  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: "admin@zorvyn.local" },
      update: {},
      create: {
        name: "Nina Patel",
        email: "admin@zorvyn.local",
        password: passwordHash,
        role: Role.ADMIN,
        status: UserStatus.ACTIVE
      }
    }),
    prisma.user.upsert({
      where: { email: "analyst@zorvyn.local" },
      update: {},
      create: {
        name: "Karan Mehta",
        email: "analyst@zorvyn.local",
        password: passwordHash,
        role: Role.ANALYST,
        status: UserStatus.ACTIVE
      }
    }),
    prisma.user.upsert({
      where: { email: "viewer@zorvyn.local" },
      update: {},
      create: {
        name: "Sara Khan",
        email: "viewer@zorvyn.local",
        password: passwordHash,
        role: Role.VIEWER,
        status: UserStatus.ACTIVE
      }
    })
  ]);

  const existingRecords = await prisma.financialRecord.count();

  if (existingRecords === 0) {
    await prisma.financialRecord.createMany({
      data: [
        {
          amount: 125000,
          type: RecordType.INCOME,
          category: "Subscription Revenue",
          date: new Date("2026-03-01"),
          notes: "Quarterly enterprise billing",
          createdBy: users[0].id
        },
        {
          amount: 18500,
          type: RecordType.EXPENSE,
          category: "Cloud Infrastructure",
          date: new Date("2026-03-04"),
          notes: "Monthly hosting invoice",
          createdBy: users[0].id
        },
        {
          amount: 9200,
          type: RecordType.EXPENSE,
          category: "Salaries",
          date: new Date("2026-03-06"),
          notes: "Contract analyst payout",
          createdBy: users[1].id
        },
        {
          amount: 34000,
          type: RecordType.INCOME,
          category: "Consulting",
          date: new Date("2026-03-08"),
          notes: "Implementation support retainer",
          createdBy: users[0].id
        },
        {
          amount: 4600,
          type: RecordType.EXPENSE,
          category: "Software",
          date: new Date("2026-03-10"),
          notes: "Annual tool renewal",
          createdBy: users[0].id
        },
        {
          amount: 8800,
          type: RecordType.EXPENSE,
          category: "Marketing",
          date: new Date("2026-03-14"),
          notes: "Campaign spend",
          createdBy: users[1].id
        },
        {
          amount: 27000,
          type: RecordType.INCOME,
          category: "Subscription Revenue",
          date: new Date("2026-03-18"),
          notes: "SMB customer renewals",
          createdBy: users[0].id
        }
      ]
    });
  }

  console.log("Seed completed");
  console.log("Admin login: admin@zorvyn.local / Password123!");
}

main()
  .catch((error) => {
    console.error("Seed failed", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
