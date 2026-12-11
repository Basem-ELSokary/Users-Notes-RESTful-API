import { Router, Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";

const router = Router();
const userRepo = AppDataSource.getRepository(User);

// إنشاء مستخدم جديد
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ status: "error", message: "الاسم والبريد الإلكتروني مطلوبان" });
    }
    const existing = await userRepo.findOneBy({ email });
    if (existing) {
      return res.status(409).json({ status: "error", message: "البريد الإلكتروني مسجل مسبقاً" });
    }
    const user = userRepo.create({ name, email });
    await userRepo.save(user);
    res.status(201).json({ status: "success", data: user });
  } catch (err) {
    next(err);
  }
});

// جلب جميع المستخدمين مع ملاحظاتهم
router.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await userRepo.find({ relations: ["notes"] });
    res.json({ status: "success", count: users.length, data: users });
  } catch (err) {
    next(err);
  }
});

export default router;
