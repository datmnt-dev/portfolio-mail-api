import { Router } from "express";
import { contactRateLimiter } from "../middleware/security.js";
import { sendContactEmail } from "../services/mailService.js";
import { validateContactPayload } from "../validators/contactValidator.js";

const router = Router();

const contactHandler = async (req, res, next) => {
  try {
    const payload = validateContactPayload(req.body);
    const result = await sendContactEmail(payload);

    return res.status(200).json({
      success: true,
      message: "Email sent successfully.",
      id: result?.id,
    });
  } catch (error) {
    return next(error);
  }
};

router.post("/send-email", contactRateLimiter, contactHandler);
router.post("/api/contact", contactRateLimiter, contactHandler);

export default router;
