import Database from "./database.mjs";

class OffersQueries {
  static async getOffers(querySelectors) {
    const dbInstance = Database.getInstance();
    if (!querySelectors || Object.keys(querySelectors).length === 0) {
      const [result] =
        await dbInstance.connection.execute(`SELECT * FROM offers`);
      return result;
    }

    // dozvoljeni su samo nazivi kolona (slova, brojevi, _) da ne bi doslo do SQL injection
    const array = Object.entries(querySelectors)
      .filter(([key]) => /^w+$/.test(key))
      .flat();

    if (array.length === 0) {
      const [result] =
        await dbInstance.connection.execute(`SELECT * FROM offers`);
      return result;
    }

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

    const [result] = await dbInstance.connection.execute(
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
  static async addOffer(offer) {
    const dbInstance = Database.getInstance();
    const {
      vehicle,
      brand,
      model,
      imageURL,
      postedBy,
      postedByUsername,
      location,
      description,
      drivetrain,
      kilometrage,
      promo,
    } = offer;
    const [newOffer] = await dbInstance.connection.execute(
      "INSERT INTO offers (vehicle, brand, model, imageURL, postedBy, postedByUsername, location, description, drivetrain, kilometrage, promo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        vehicle || null,
        brand || null,
        model || null,
        imageURL || null,
        postedBy || null,
        postedByUsername || null,
        location || null,
        description || null,
        drivetrain || null,
        kilometrage ? Number(kilometrage) : null, // Pretvara tekst iz inputa u pravi broj za bazu
        promo !== undefined ? promo : 0, // Sigurnost za checkbox
      ],
    );
    return newOffer;
  }
  static async getEnumValues(columnName) {
    const dbInstance = Database.getInstance();
    const [result] = await dbInstance.connection.execute(
      "SELECT COLUMN_TYPE FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ?",
      [process.env.DATABASE_NAME, "offers", columnName],
    );
    return result;
  }
  static async getCreationDates() {
    const dbInstance = Database.getInstance();

    const [result] = await dbInstance.connection.execute(
      "SELECT createdAtTime FROM offers",
    );

    return result;
  }
}

export default OffersQueries;
