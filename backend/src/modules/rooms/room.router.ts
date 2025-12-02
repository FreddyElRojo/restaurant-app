import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  res.send("ROOMS OK");
});

export default router;
