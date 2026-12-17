export const useAuth = () => {
  const router = useRouter();
  const { authenticationService } = useApi();
  const { user } = useUser();

  const isAuthenticated = computed(() => user.value !== null);

  async function fetchUser(): Promise<any> {
    user.value = await authenticationService.user();
  }

  async function login(
    email: string,
    password: string,
    remember = true
  ): Promise<any> {
    if (isAuthenticated.value === true) {
      return;
    }

    await authenticationService.login(email, password, remember);
    await fetchUser();

    await router.push("/account/home");
  }

  async function register(registerUser: any): Promise<any> {
    await authenticationService.register(registerUser);
    await fetchUser();

    await router.push("/account/home");
  }

  async function sendVerificationCode(): Promise<any> {
    return await authenticationService.sendVerificationCode();
  }

  async function resetPassword(
    token: string,
    email: string,
    password: string,
    password_confirmation: string
  ): Promise<any> {
    await authenticationService.resetPassword(
      token,
      email,
      password,
      password_confirmation
    );
  }

  async function forgotPassword(email: string): Promise<any> {
    await authenticationService.forgotPassword(email);
  }

  async function setVerificationPhone(phone: string, acceptTos: boolean): Promise<any> {
    await authenticationService.setVerificationPhone(phone, acceptTos);
    await fetchUser();
  }

  async function verifyAccount(code: string): Promise<any> {
    await authenticationService.verify(code);
    await fetchUser();

    await router.push("/account/home");
  }

  async function logout(): Promise<any> {
    if (isAuthenticated.value === false) {
      return;
    }

    await authenticationService.logout();
    user.value = null;

    await router.push("/");
  }

  return {
    user,
    isAuthenticated,

    login,
    register,
    forgotPassword,
    resetPassword,
    sendVerificationCode,
    setVerificationPhone,
    verifyAccount,
    logout,
  };
};
