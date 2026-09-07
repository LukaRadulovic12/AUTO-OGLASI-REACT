import Database from "./database.mjs";

class OffersQueries {
  static async getOffers(querySelectors) {
    const dbInstance = Database.getInstance();
    if (!querySelectors || Object.keys(querySelectors).length === 0) {
      const [result] =
        await dbInstance.connection.execute(`SELECT * FROM offers`);
      return result;
    }

    const array = Object.entries(querySelectors).flat();

    const queryParameterArray = [];
    const queryValueArray = [];

    for (let i = 0; i < array.length; i += 2) {
      queryParameterArray.push(array[i]);
      queryValueArray.push(array[i + 1]);
    }

    const querySumArray = [];
    querySumArray.push(
      queryParameterArray.map((parameter) => `${parameter} = ?`).join(" AND "),
    );

    const [[result]] = await dbInstance.connection.execute(
      `SELECT * FROM offers WHERE ${querySumArray}`,
      queryValueArray,
    );

    return result;
  }
  static async getFilters() {
    const dbInstance = Database.getInstance();
    const [result] = await dbInstance.connection.execute(
      "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'offers'",
    );
    return result;
  }
}

export default OffersQueries;
