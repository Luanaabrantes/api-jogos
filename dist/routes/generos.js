"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../prisma");
const router = (0, express_1.Router)();
router.get("/", async (req, res) => {
    const generos = await prisma_1.prisma.genero.findMany({
        include: { jogos: true },
    });
    res.json(generos);
});
router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    const genero = await prisma_1.prisma.genero.findUnique({
        where: { id },
        include: { jogos: true },
    });
    if (!genero) {
        res.status(404).json({ erro: "Gênero não encontrado." });
        return;
    }
    res.json(genero);
});
router.post("/", async (req, res) => {
    const { nome } = req.body;
    if (!nome || nome.trim() === "") {
        res.status(400).json({ erro: "O campo nome é obrigatório." });
        return;
    }
    const genero = await prisma_1.prisma.genero.create({
        data: { nome: nome.trim() },
    });
    res.status(201).json(genero);
});
router.put("/:id", async (req, res) => {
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
    const genero = await prisma_1.prisma.genero.findUnique({ where: { id } });
    if (!genero) {
        res.status(404).json({ erro: "Gênero não encontrado." });
        return;
    }
    const generoAtualizado = await prisma_1.prisma.genero.update({
        where: { id },
        data: { nome: nome.trim() },
    });
    res.json(generoAtualizado);
});
router.patch("/:id", async (req, res) => {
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
    const genero = await prisma_1.prisma.genero.findUnique({ where: { id } });
    if (!genero) {
        res.status(404).json({ erro: "Gênero não encontrado." });
        return;
    }
    const generoAtualizado = await prisma_1.prisma.genero.update({
        where: { id },
        data: { nome: nome !== undefined ? nome.trim() : undefined },
    });
    res.json(generoAtualizado);
});
router.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    const genero = await prisma_1.prisma.genero.findUnique({ where: { id } });
    if (!genero) {
        res.status(404).json({ erro: "Gênero não encontrado." });
        return;
    }
    try {
        await prisma_1.prisma.genero.delete({ where: { id } });
        res.status(204).send();
    }
    catch {
        res.status(400).json({ erro: "Não é possível remover um gênero que possui jogos." });
    }
});
exports.default = router;
