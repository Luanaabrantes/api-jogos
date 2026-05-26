import { Router, Request, Response } from "express";
import { prisma } from "../prisma";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const plataformas = await prisma.plataforma.findMany({
    include: { jogos: true },
  });

  res.json(plataformas);
});

router.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ erro: "ID inválido." });
    return;
  }

  const plataforma = await prisma.plataforma.findUnique({
    where: { id },
    include: { jogos: true },
  });

  if (!plataforma) {
    res.status(404).json({ erro: "Plataforma não encontrada." });
    return;
  }

  res.json(plataforma);
});

router.post("/", async (req: Request, res: Response) => {
  const { nome } = req.body;

  if (!nome || nome.trim() === "") {
    res.status(400).json({ erro: "O campo nome é obrigatório." });
    return;
  }

  const plataforma = await prisma.plataforma.create({
    data: { nome: nome.trim() },
  });

  res.status(201).json(plataforma);
});

router.put("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { nome } = req.body;

  if (Number.isNaN(id)) {
    res.status(400).json({ erro: "ID inválido." });
    return;
  }

  if (!nome || nome.trim() === "") {
    res.status(400).json({ erro: "O campo nome é obrigatório." });
    return;
  }

  const plataforma = await prisma.plataforma.findUnique({ where: { id } });

  if (!plataforma) {
    res.status(404).json({ erro: "Plataforma não encontrada." });
    return;
  }

  const plataformaAtualizada = await prisma.plataforma.update({
    where: { id },
    data: { nome: nome.trim() },
  });

  res.json(plataformaAtualizada);
});

router.patch("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { nome } = req.body;

  if (Number.isNaN(id)) {
    res.status(400).json({ erro: "ID inválido." });
    return;
  }

  if (nome !== undefined && nome.trim() === "") {
    res.status(400).json({ erro: "O campo nome não pode ser vazio." });
    return;
  }

  const plataforma = await prisma.plataforma.findUnique({ where: { id } });

  if (!plataforma) {
    res.status(404).json({ erro: "Plataforma não encontrada." });
    return;
  }

  const plataformaAtualizada = await prisma.plataforma.update({
    where: { id },
    data: { nome: nome !== undefined ? nome.trim() : undefined },
  });

  res.json(plataformaAtualizada);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ erro: "ID inválido." });
    return;
  }

  const plataforma = await prisma.plataforma.findUnique({ where: { id } });

  if (!plataforma) {
    res.status(404).json({ erro: "Plataforma não encontrada." });
    return;
  }

  await prisma.plataforma.delete({ where: { id } });
  res.status(204).send();
});

export default router;
