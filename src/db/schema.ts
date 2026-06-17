

import { pgTable, serial, text, varchar, integer, timestamp } from 'drizzle-orm/pg-core';

export const shortUrls = pgTable('short_urls', {
  // 1. Unique Identifier
  id: serial('id').primaryKey(),

  // 2. The original long destination URL
  longUrl: text('long_url').notNull(),

  // 3. The random short slug (e.g., 'b3X9z')
  shortCode: varchar('short_code', { length: 10 }).unique().notNull(),

  // 4. Click counter (starts at 0 clicks)
  clicks: integer('clicks').default(0).notNull(),

  // 5. Date created
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

