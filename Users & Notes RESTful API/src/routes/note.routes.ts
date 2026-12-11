import { Router, Request, Response, NextFunction } from "express";
import { AppDataSource } from "../config/data-source";
import { Note } from "../entities/Note";
import { User } from "../entities/User";

const router = Router();
const noteRepo = AppDataSource.getRepository(Note);
const userRepo = AppDataSource.getRepository(User);

// إضافة ملاحظة لمستخدم
router.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, content, userId } = req.body;
    if (!title || !content || !userId) {
      return res.status(400).json({ status: "error", message: "العنوان والمحتوى ومعرف المستخدم مطلوبون" });
    }
    const user = await userRepo.findOneBy({ id: userId });
    if (!user) {
      return res.status(404).json({ status: "error", message: "المستخدم غير موجود" });
    }
    const note = noteRepo.create({ title, content, user });
    await noteRepo.save(note);
    res.status(201).json({ status: "success", data: note });
  } catch (err) {
    next(err);
  }
});

// جلب جميع الملاحظات
router.get("/", async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const notes = await noteRepo.find({ relations: ["user"] });
    res.json({ status: "success", count: notes.length, data: notes });
  } catch (err) {
    next(err);
  }
});

// تعديل ملاحظة
router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const note = await noteRepo.findOneBy({ id: req.params.id });
    if (!note) {
      return res.status(404).json({ status: "error", message: "الملاحظة غير موجودة" });
    }
    noteRepo.merge(note, req.body);
    const updated = await noteRepo.save(note);
    res.json({ status: "success", data: updated });
  } catch (err) {
    next(err);
  }
});

// حذف ملاحظة
router.delete("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await noteRepo.delete(req.params.id);
    if (result.affected === 0) {
      return res.status(404).json({ status: "error", message: "الملاحظة غير موجودة" });
    }
    res.json({ status: "success", message: "تم حذف الملاحظة بنجاح" });
  } catch (err) {
    next(err);
  }
});

export default router;
