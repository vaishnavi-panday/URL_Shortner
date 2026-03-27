import { fileURLToPath } from 'url';
import { Router } from "express";
import { postURLShortener, getShortenerPage, redirectToShortLink } from '../controllers/postshortener.controller.js'
const router = Router();
const __filename = fileURLToPath(import.meta.url);
router.get("/", getShortenerPage)
router.post("/", postURLShortener);
router.get("/:shortCode", redirectToShortLink)
export const shortenerRoutes = router;
