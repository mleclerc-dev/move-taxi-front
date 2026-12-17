export default defineNuxtRouteMiddleware(() => {
  const { isAuthenticated } = useAuth();
  const { user } = useUser();
  const config = useRuntimeConfig();

  if (isAuthenticated.value === false) {
    return navigateTo(useNuxtApp().$lp(config.public.loginUrl), { replace: true });
  }
  
  if (user.value?.verified_at === null) {
    return navigateTo(useNuxtApp().$lp(config.public.verificationUrl), { replace: true });
  }
});
