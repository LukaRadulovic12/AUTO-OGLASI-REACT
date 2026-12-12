import Database from "./database.mjs";

class SessionQueries {
  static async createSession(id, token, username) {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "INSERT INTO sessions (createdBy, createdByUsername, token) VALUES (?, ?, ?)",
      [id, username, token],
    );
    return result;
  }
  static async getToken(sessionToken) {
    const dbInstance = Database.getInstance();

    const [[result]] = await dbInstance.connection.execute(
      "SELECT * FROM sessions WHERE token = ?",
      [sessionToken],
    );

    return result;
  }
  static async deleteToken(sessionToken) {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "DELETE FROM sessions WHERE token = ?",
      [sessionToken],
    );
  }
}

export default SessionQueries;
