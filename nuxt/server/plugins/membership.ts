// This one-member desk denies access until the operator specifies a verified address.
// For a team, load a member by the issuer and pairwise subject in your database.
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('claxx-auth:signed-in', (context) => {
    const member = useRuntimeConfig(context.event).memberEmail.trim().toLowerCase()
    if (!member || context.verifiedEmail?.toLowerCase() !== member) {
      context.denied = { reason: 'no_membership', redirectTo: '/?access=denied' }
      return
    }
    context.appUser = { id: context.claims.sub, role: 'reviewer' }
  })
})
