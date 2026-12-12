import Database from "./database.mjs";

class UserQueries {
  static async createUser(username, email, password) {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, password],
    );
    return result;
  }
  static async getUser(username) {
    const dbInstance = Database.getInstance();

    const [[result]] = await dbInstance.connection.execute(
      "SELECT * FROM users WHERE username = ?",
      [username],
    );

    return result;
  }
  static async getAdmin(username) {
    const dbInstance = Database.getInstance();

    const [[result]] = await dbInstance.connection.execute(
      "SELECT * FROM admins WHERE username = ?",
      [username],
    );

    return result;
  }
  static async isUsernameFree(username) {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "SELECT username FROM users WHERE username = ? LIMIT 1",
      [username],
    );
    console.log(result);
    return result;
  }
  static async getNumberOfUsers() {
    const dbInstance = Database.getInstance();

    const [[result]] = await dbInstance.connection.execute(
      "SELECT COUNT(*) FROM users",
    );

    return result["COUNT(*)"];
  }
  static async getAccountOfUsers() {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute("SELECT * FROM users");

    return result;
  }
  static async getCreationDates() {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "SELECT createdAtTime FROM offers WHERE createdAtTime >= NOW() - INTERVAL 1 MONTH",
    );

    const datetimes = result.map(({ createdAtTime }) => createdAtTime);

    return datetimes;
  }
  static async deleteUser(accountIdINT) {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "DELETE FROM users WHERE id = ?",
      [accountIdINT],
    );

    return result;
  }
  static async getAdmins() {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "SELECT * FROM admins",
    );

    return result;
  }
  static async switchRole(userId, userState) {
    const dbInstance = Database.getInstance();
    const connection = await dbInstance.connection.getConnection(); // Get a dedicated connection for the transaction

    try {
      await connection.beginTransaction();

      // 1. Insert into admins
      await connection.execute(
        `INSERT INTO admins (username, password, role) 
     SELECT username, password, ? FROM users WHERE id = ?`,
        [userState, userId],
      );

      // 2. Delete from users
      const [result] = await connection.execute(
        `DELETE FROM users WHERE id = ?`,
        [userId],
      );

      // Commit if both succeed
      await connection.commit();
      return result;
    } catch (error) {
      // Rollback if anything goes wrong
      await connection.rollback();
      throw error;
    } finally {
      // Always release the connection back to the pool
      connection.release();
    }
  }
}

export default UserQueries;
