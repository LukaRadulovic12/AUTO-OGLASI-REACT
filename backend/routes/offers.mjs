import express from "express";
import OffersController from "../controllers/OffersController.mjs";
const router = express.Router();

router.get("/", async (req, res) => {
  const offers = await OffersController.getOffers(req.query);
  res.json(offers);
});

router.get("/fields", async (req, res) => {
  const filters = await OffersController.getFilters();
  console.log(filters);
  res.json(filters);
});

router.post("/", async (req, res) => {
  const offer = req.body;
  const result = await OffersController.addOffer(offer);
  console.log(result);
  res.json(result);
});

router.post("/enum-values", async (req, res) => {
  const { columnName } = req.body;
  const enumValues = await OffersController.getEnumValues(columnName);
  console.log(enumValues);
  res.json(enumValues);
});

router.get("/creation-dates", async (req, res) => {
  const dates = await OffersController.getCreationDates();
  console.log(dates);
  res.json(dates);
});

export default router;
