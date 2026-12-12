import express from "express";
import UsersController from "../controllers/UsersController.mjs";
const router = express.Router();

router.get("/", async (req, res) => {
  const numberOfUsers = await UsersController.getNumberOfUsers();
  console.log(numberOfUsers);
  res.json(numberOfUsers);
});

router.get("/accounts", async (req, res) => {
  const accounts = await UsersController.getAccountOfUsers();
  console.log(accounts);
  res.json(accounts);
});

router.get("/creation-dates", async (req, res) => {
  const creationDates = await UsersController.getCreationDates();
  console.log(creationDates);
  res.json(creationDates);
});

router.delete("/delete-user", async (req, res) => {
  const { accountIdINT } = req.body;
  const deletedUser = await UsersController.deleteUser(accountIdINT);
  console.log(deletedUser);
  res.json(deletedUser);
});

router.get("/admin-accounts", async (req, res) => {
  const admins = await UsersController.getAdmins();
  console.log(admins);
  res.json(admins);
});

router.post("/role-switch", async (req, res) => {
  const { userState, userId } = req.body;
  try {
    const role = await UsersController.switchRole(userId, userState);
    console.log(role);
    res.json(role);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
