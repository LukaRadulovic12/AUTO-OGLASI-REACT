import Database from "../database/database.mjs";
import OffersQueries from "../database/offersQueries.mjs";

class OffersController {
  static async getOffers(querySelectors) {
    const offers = await OffersQueries.getOffers(querySelectors);
    return offers;
  }
  static async getFilters() {
    const filters = await OffersQueries.getFilters();
    return filters;
  }
  static async addOffer(offer) {
    const addOffer = await OffersQueries.addOffer(offer);
    return addOffer;
  }
  static async getEnumValues(columnName) {
    const enumValues = await OffersQueries.getEnumValues(columnName);
    return enumValues;
    console.log(enumValues);
  }
  static async getCreationDates() {
    const dates = await OffersQueries.getCreationDates();
    return dates;
  }
}

export default OffersController;
