import dotenv from "dotenv/config";
import express from "express";
import cors from "cors";
import auth from "./routes/auth.mjs";
import Database from "./database/database.mjs";
import offers from "./routes/offers.mjs";
import users from "./routes/users.mjs";
import { checkSession } from "./middlewares/checkSession.mjs";

const app = express();

app.use(
  cors({
    // dozvoljava frontend na localhost-u na bilo kom portu (5173, 5174...)
    // jer Vite prelazi na sledeci port ako je 5173 zauzet
    origin: /^http:\/\/(localhost|127\.0\.0\.1):\d+$/,
    credentials: true,
  }),
);
app.use(express.json());
app.use("/api/auth", auth);
app.use("/api/offers", checkSession, offers);
app.use("/api/users", checkSession, users);
Database.getInstance();

app.listen(process.env.BACKEND_PORT, () => {
  console.log(`SERVER IS RUNNING ON PORT ${process.env.BACKEND_PORT}`);
});
