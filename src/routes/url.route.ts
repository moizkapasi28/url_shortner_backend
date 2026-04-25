import { Router } from "express";

import { redirectUrl, shortenUrl } from "../controllers/url.controller";

const router = Router();

router.post("/shorten", shortenUrl);

router.get("/:code", redirectUrl);
export default router;
