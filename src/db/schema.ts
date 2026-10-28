import {
  pgTable,
  serial,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

export const partners = pgTable("partners", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  slug: varchar("slug", { length: 140 }).notNull().unique(),
  tagline: varchar("tagline", { length: 220 }),
  bonus: varchar("bonus", { length: 220 }),
  description: text("description"),
  perks: text("perks").array(),
  code: varchar("code", { length: 80 }),
  affiliateUrl: text("affiliate_url").notNull(),
  image: varchar("image", { length: 320 }),
  accent: varchar("accent", { length: 24 }).default("#ffb545"),
  featured: boolean("featured").default(false).notNull(),
  active: boolean("active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  clicks: integer("clicks").default(0).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
