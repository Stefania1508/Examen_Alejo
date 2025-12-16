import { Router } from "express";
import { bookingController } from "../controllers/booking.controller";
import { validate } from "../middlewares/validate.middleware";
import { createBookingSchema } from "../schemas/booking.schema";
import { idParamSchema } from "../schemas/params.schema";

const router = Router();

router.get("/", bookingController.getAll);
router.get("/:id", validate(idParamSchema, "params"), bookingController.getById);
router.get("/room/:id", validate(idParamSchema, "params"), bookingController.getByRoom);
router.post("/", validate(createBookingSchema), bookingController.create);
router.delete("/:id", validate(idParamSchema, "params"), bookingController.remove);

export default router;
