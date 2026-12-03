export default defineEventHandler(async (event) => {
  const { pathname: path } = getRequestURL(event);

  if (!path.startsWith("/api/")) return;

  const { user } = await requireUserSession(event);
  event.context.user = user;
});
