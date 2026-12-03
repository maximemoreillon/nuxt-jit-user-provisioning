export default defineEventHandler(async (event) => {
  const { user } = event.context;

  return await db
    .insert(schema.items)
    .values({
      user_id: user.sub,
      // user_id: user.id,
      name: Math.random().toString(36).substring(2, 10),
    })
    .returning();
});
