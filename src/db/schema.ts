import {
  date,
  index,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * Every booking / call-back request is a lead.
 * The whole website funnels into this one table: it is the product goal.
 */
export const inspections = pgTable(
  "inspections",
  {
    id: serial("id").primaryKey(),
    reference: varchar("reference", { length: 16 }).notNull().unique(),
    fullName: varchar("full_name", { length: 120 }).notNull(),
    phone: varchar("phone", { length: 32 }).notNull(),
    email: varchar("email", { length: 160 }),
    offerId: varchar("offer_id", { length: 64 }),
    intent: varchar("intent", { length: 16 }).notNull().default("live"),
    mode: varchar("mode", { length: 16 }).notNull().default("in_person"),
    visitDate: date("visit_date", { mode: "string" }),
    slot: varchar("slot", { length: 8 }),
    message: text("message"),
    planSummary: text("plan_summary"),
    status: varchar("status", { length: 16 }).notNull().default("new"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("inspections_slot_idx").on(t.visitDate, t.slot)],
);

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 160 }).notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 160 }).notNull(),
  subject: varchar("subject", { length: 200 }).notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Inspection = typeof inspections.$inferSelect;
export type Message = typeof messages.$inferSelect;
