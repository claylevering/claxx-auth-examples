// Page middleware protects navigation. The API must authorize a direct request too.
export default defineEventHandler(async (event) => {
  const session = await requireAuthSession(event)
  const member = useRuntimeConfig(event).memberEmail.trim().toLowerCase()
  if (!member || !session.emailVerified || session.email?.toLowerCase() !== member ||
      session.appUser?.role !== 'reviewer' || session.appUser.id !== session.sub) {
    throw createError({ statusCode: 403, statusMessage: 'Membership required' })
  }

  // Replace the sample releases with a query scoped to the member.
  return {
    role: session.appUser.role,
    releases: [
      { id: 'web-142', name: 'Customer portal', stage: 'Ready for review' },
      { id: 'api-108', name: 'Orders API', stage: 'Tests running' },
      { id: 'ios-037', name: 'Mobile checkout', stage: 'Approved' }
    ]
  }
})
