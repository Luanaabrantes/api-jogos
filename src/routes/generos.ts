import { Router, Request, Response } from "express";
import { prisma } from "../prisma";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  const generos = await prisma.genero.findMany({
    include: { jogos: true },
  });

  res.json(generos);
});

router.get("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ erro: "ID inválido." });
    return;
  }

  const genero = await prisma.genero.findUnique({
    where: { id },
    include: { jogos: true },
  });

  if (!genero) {
    res.status(404).json({ erro: "Gênero não encontrado." });
    return;
  }

  res.json(genero);
});

router.post("/", async (req: Request, res: Response) => {
  const { nome } = req.body;

  if (!nome || nome.trim() === "") {
    res.status(400).json({ erro: "O campo nome é obrigatório." });
    return;
  }

  const genero = await prisma.genero.create({
    data: { nome: nome.trim() },
  });

  res.status(201).json(genero);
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

  const genero = await prisma.genero.findUnique({ where: { id } });

  if (!genero) {
    res.status(404).json({ erro: "Gênero não encontrado." });
    return;
  }

  const generoAtualizado = await prisma.genero.update({
    where: { id },
    data: { nome: nome.trim() },
  });

  res.json(generoAtualizado);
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

  const genero = await prisma.genero.findUnique({ where: { id } });

  if (!genero) {
    res.status(404).json({ erro: "Gênero não encontrado." });
    return;
  }

  const generoAtualizado = await prisma.genero.update({
    where: { id },
    data: { nome: nome !== undefined ? nome.trim() : undefined },
  });

  res.json(generoAtualizado);
});

router.delete("/:id", async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ erro: "ID inválido." });
    return;
  }

  const genero = await prisma.genero.findUnique({ where: { id } });

  if (!genero) {
    res.status(404).json({ erro: "Gênero não encontrado." });
    return;
  }

  try {
    await prisma.genero.delete({ where: { id } });
    res.status(204).send();
  } catch {
    res.status(400).json({ erro: "Não é possível remover um gênero que possui jogos." });
  }
});

export default router;
