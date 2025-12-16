import { Router } from "express";
import { roomController } from "../controllers/room.controller";
import { validate } from "../middlewares/validate.middleware";
import { createRoomSchema, updateRoomSchema } from "../schemas/room.schema";
import { idParamSchema } from "../schemas/params.schema";

const router = Router();

router.get("/", roomController.getAll);
router.get("/:id", validate(idParamSchema, "params"), roomController.getById);
router.post("/", validate(createRoomSchema), roomController.create);
router.put("/:id", validate(idParamSchema, "params"), validate(updateRoomSchema), roomController.update);
router.delete("/:id", validate(idParamSchema, "params"), roomController.remove);

export default router;
