import type User from "../models/User";

export const useUser = () => {
  const user = useState<User | null>("user", () => null);

  const updateUser = async (updatedUser: User): Promise<void> => {
    const { userService } = useApi();

    user.value = await userService.updateUser(updatedUser);
  };

  const updateUserPassword = async (updatePassword: any): Promise<void> => {
    const { userService } = useApi();

    return await userService.updateUserPassword(updatePassword);
  };

  return {
    updateUser,
    updateUserPassword,

    user,
  };
};
