import { integer, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const tributeOrders = pgTable('tribute_orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  ownerEmail: text('owner_email').notNull(),
  whatsapp: text('whatsapp').notNull(),
  relationship: text('relationship').notNull(),
  plan: text('plan').notNull(),
  amountCents: integer('amount_cents').notNull(),
  photoPath: text('photo_path').notNull(),
  status: text('status').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  email: text('email').notNull(),
})
