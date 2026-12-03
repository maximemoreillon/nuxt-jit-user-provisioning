import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";

// export const users = pgTable("users", {
//   id: serial().primaryKey(),
//   sub: text().notNull(),
//   name: text(),
//   email: text(),
// });

export const items = pgTable("items", {
  id: serial().primaryKey(),
  name: text().notNull(),
  user_id: text(),
  // user_id: integer()
  //   .notNull()
  //   .references(() => users.id),
});
