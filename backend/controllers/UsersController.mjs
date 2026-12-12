import UserQueries from "../database/userQueries.mjs";

class UsersController {
  static async getNumberOfUsers() {
    const users = await UserQueries.getNumberOfUsers();
    return users;
  }
  static async getAccountOfUsers() {
    const accounts = await UserQueries.getAccountOfUsers();
    return accounts;
  }
  static async getCreationDates() {
    const creationDates = await UserQueries.getCreationDates();
    return creationDates;
  }
  static async deleteUser(accountIdINT) {
    const deletedUser = await UserQueries.deleteUser(accountIdINT);
    return deletedUser;
  }
  static async getAdmins() {
    const admins = await UserQueries.getAdmins();
    return admins;
  }
  static async switchRole(userId, userState) {
    if (!userId || !userState) {
      throw new Error("Nedostaju userId ili userState parametri!");
    }

    const role = await UserQueries.switchRole(userId, userState);
    return role;
  }
}

export default UsersController;
