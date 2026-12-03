export default defineEventHandler(async (event) => {
  const items = await db.select().from(schema.items);
  return { items };
});
