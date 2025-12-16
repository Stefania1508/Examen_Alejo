import { Router } from "express";
import { userController } from "../controllers/user.controller";
import { validate } from "../middlewares/validate.middleware";
import { createUserSchema, updateUserSchema } from "../schemas/user.schema";
import { idParamSchema } from "../schemas/params.schema";

const router = Router();

router.get("/", userController.getAll);
router.get("/:id", validate(idParamSchema, "params"), userController.getById);
router.post("/", validate(createUserSchema), userController.create);
router.put("/:id", validate(idParamSchema, "params"), validate(updateUserSchema), userController.update);
router.delete("/:id", validate(idParamSchema, "params"), userController.remove);

export default router;
