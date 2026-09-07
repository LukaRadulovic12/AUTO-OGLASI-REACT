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
}

export default OffersController;
