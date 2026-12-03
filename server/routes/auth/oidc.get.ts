export default defineOAuthOidcEventHandler({
  config: {
    scope: ["openid", "profile"],
  },
  async onSuccess(event, { user }) {
    // const dbuser = await upsertUser(user);

    await setUserSession(event, {
      user,
    });
    // @ts-ignore
    return sendRedirect(event, "/auth");
  },
  onError(event, error) {
    console.error("OIDC error:", error);
    // @ts-ignore
    return sendRedirect(event, "/auth");
  },
});
