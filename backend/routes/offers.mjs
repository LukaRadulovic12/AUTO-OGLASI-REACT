import express from "express";
import OffersController from "../controllers/OffersController.mjs";
const router = express.Router();

router.get("/", async (req, res) => {
  const offers = await OffersController.getOffers(req.query);
  console.log(offers);
  res.json(offers);
});

router.get("/search-filters", async (req, res) => {
  const filters = await OffersController.getFilters();
  console.log(filters);
  res.json(filters);
});

export default router;
