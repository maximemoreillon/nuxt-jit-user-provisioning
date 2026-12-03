type OidcUser = {
  name?: string;
  sub: string;
  email?: string;
};

export async function upsertUser(oidcUser: OidcUser) {
  const { name, sub, email } = oidcUser;
  console.log({ name, sub, email });
  const [user] = await db
    .insert(schema.users)
    .values({ sub, name, email })
    .onConflictDoUpdate({
      target: [schema.users.sub],
      set: { name, email },
    })
    .returning();
  return user;
}
