import SessionController from "../controllers/SessionController.mjs";

export async function checkSession(req, res, next) {
  // const sessionToken = req.headers["authorization"];

  // console.log(sessionToken);
  // if (!sessionToken) {
  //   return res.status(401).json({ error: "Missing token" });
  // }
  // //token je nepostojeci
  // const token = await SessionController.getToken(sessionToken);

  // if (!token) {
  //   return res.status(401).json({ error: "Session is unknown" });
  // }
  // const currentTime = new Date();
  // const sessionDuration = Number(process.env.SESSION_DURATION);
  // const remainingSessionDuration =
  //   token.createdAt - currentTime + sessionDuration;
  // if (remainingSessionDuration <= 0) {
  //   return res.status(401).json({ error: "Session expired" });
  // }

  next();
  //token je istekao
}
