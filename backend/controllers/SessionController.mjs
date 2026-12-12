import Database from "../database/database.mjs";
import SessionQueries from "../database/sessionQueries.mjs";

class SessionController {
  static async getToken(sessionToken) {
    const token = await SessionQueries.getToken(sessionToken);

    return token;
  }
}

export default SessionController;
