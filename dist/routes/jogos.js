"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../prisma");
const router = (0, express_1.Router)();
const jogoInclude = {
    genero: true,
    plataformas: {
        include: {
            plataforma: true,
        },
    },
};
async function plataformasExistem(plataformasIds) {
    const plataformas = await prisma_1.prisma.plataforma.findMany({
        where: { id: { in: plataformasIds } },
    });
    return plataformas.length === plataformasIds.length;
}
router.get("/", async (req, res) => {
    const jogos = await prisma_1.prisma.jogo.findMany({
        include: jogoInclude,
    });
    res.json(jogos);
});
router.get("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    const jogo = await prisma_1.prisma.jogo.findUnique({
        where: { id },
        include: jogoInclude,
    });
    if (!jogo) {
        res.status(404).json({ erro: "Jogo não encontrado." });
        return;
    }
    res.json(jogo);
});
router.post("/", async (req, res) => {
    const { titulo, idGenero, plataformasIds } = req.body;
    const generoId = Number(idGenero);
    if (!titulo || titulo.trim() === "") {
        res.status(400).json({ erro: "O campo título é obrigatório." });
        return;
    }
    if (Number.isNaN(generoId)) {
        res.status(400).json({ erro: "O campo idGenero é obrigatório e deve ser numérico." });
        return;
    }
    const genero = await prisma_1.prisma.genero.findUnique({ where: { id: generoId } });
    if (!genero) {
        res.status(400).json({ erro: "Gênero inexistente." });
        return;
    }
    if (plataformasIds !== undefined) {
        if (!Array.isArray(plataformasIds) || plataformasIds.some((id) => Number.isNaN(Number(id)))) {
            res.status(400).json({ erro: "plataformasIds deve ser uma lista de IDs numéricos." });
            return;
        }
        const ids = plataformasIds.map((id) => Number(id));
        const existem = await plataformasExistem(ids);
        if (!existem) {
            res.status(400).json({ erro: "Uma ou mais plataformas não existem." });
            return;
        }
    }
    const idsPlataformas = plataformasIds
        ? [...new Set(plataformasIds.map((id) => Number(id)))]
        : [];
    const jogo = await prisma_1.prisma.jogo.create({
        data: {
            titulo: titulo.trim(),
            idGenero: generoId,
            plataformas: {
                create: idsPlataformas.map((plataformaId) => ({
                    plataforma: { connect: { id: plataformaId } },
                })),
            },
        },
        include: jogoInclude,
    });
    res.status(201).json(jogo);
});
router.put("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { titulo, idGenero } = req.body;
    const generoId = Number(idGenero);
    if (Number.isNaN(id)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    if (!titulo || titulo.trim() === "") {
        res.status(400).json({ erro: "O campo título é obrigatório." });
        return;
    }
    if (Number.isNaN(generoId)) {
        res.status(400).json({ erro: "O campo idGenero é obrigatório e deve ser numérico." });
        return;
    }
    const jogo = await prisma_1.prisma.jogo.findUnique({ where: { id } });
    if (!jogo) {
        res.status(404).json({ erro: "Jogo não encontrado." });
        return;
    }
    const genero = await prisma_1.prisma.genero.findUnique({ where: { id: generoId } });
    if (!genero) {
        res.status(400).json({ erro: "Gênero inexistente." });
        return;
    }
    const jogoAtualizado = await prisma_1.prisma.jogo.update({
        where: { id },
        data: {
            titulo: titulo.trim(),
            idGenero: generoId,
        },
        include: jogoInclude,
    });
    res.json(jogoAtualizado);
});
router.patch("/:id", async (req, res) => {
    const id = Number(req.params.id);
    const { titulo, idGenero } = req.body;
    const generoId = idGenero !== undefined ? Number(idGenero) : undefined;
    if (Number.isNaN(id)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    if (titulo !== undefined && titulo.trim() === "") {
        res.status(400).json({ erro: "O campo título não pode ser vazio." });
        return;
    }
    if (generoId !== undefined && Number.isNaN(generoId)) {
        res.status(400).json({ erro: "O campo idGenero deve ser numérico." });
        return;
    }
    const jogo = await prisma_1.prisma.jogo.findUnique({ where: { id } });
    if (!jogo) {
        res.status(404).json({ erro: "Jogo não encontrado." });
        return;
    }
    if (generoId !== undefined) {
        const genero = await prisma_1.prisma.genero.findUnique({ where: { id: generoId } });
        if (!genero) {
            res.status(400).json({ erro: "Gênero inexistente." });
            return;
        }
    }
    const jogoAtualizado = await prisma_1.prisma.jogo.update({
        where: { id },
        data: {
            titulo: titulo !== undefined ? titulo.trim() : undefined,
            idGenero: generoId,
        },
        include: jogoInclude,
    });
    res.json(jogoAtualizado);
});
router.delete("/:id", async (req, res) => {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    const jogo = await prisma_1.prisma.jogo.findUnique({ where: { id } });
    if (!jogo) {
        res.status(404).json({ erro: "Jogo não encontrado." });
        return;
    }
    await prisma_1.prisma.jogo.delete({ where: { id } });
    res.status(204).send();
});
router.post("/:id/plataformas", async (req, res) => {
    const id = Number(req.params.id);
    const { plataformasIds } = req.body;
    if (Number.isNaN(id)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    if (!Array.isArray(plataformasIds) || plataformasIds.length === 0) {
        res.status(400).json({ erro: "plataformasIds deve ser uma lista com pelo menos um ID." });
        return;
    }
    if (plataformasIds.some((plataformaId) => Number.isNaN(Number(plataformaId)))) {
        res.status(400).json({ erro: "Todos os IDs de plataformas devem ser numéricos." });
        return;
    }
    const jogo = await prisma_1.prisma.jogo.findUnique({ where: { id } });
    if (!jogo) {
        res.status(404).json({ erro: "Jogo não encontrado." });
        return;
    }
    const idsPlataformas = [...new Set(plataformasIds.map((plataformaId) => Number(plataformaId)))];
    const existem = await plataformasExistem(idsPlataformas);
    if (!existem) {
        res.status(400).json({ erro: "Uma ou mais plataformas não existem." });
        return;
    }
    const relacionamentosExistentes = await prisma_1.prisma.jogoPlataforma.findMany({
        where: {
            jogoId: id,
            plataformaId: { in: idsPlataformas },
        },
    });
    const idsJaRelacionados = relacionamentosExistentes.map((relacionamento) => relacionamento.plataformaId);
    const idsParaRelacionar = idsPlataformas.filter((plataformaId) => !idsJaRelacionados.includes(plataformaId));
    await prisma_1.prisma.$transaction(idsParaRelacionar.map((plataformaId) => prisma_1.prisma.jogoPlataforma.create({
        data: {
            jogoId: id,
            plataformaId,
        },
    })));
    const jogoAtualizado = await prisma_1.prisma.jogo.findUnique({
        where: { id },
        include: jogoInclude,
    });
    res.json(jogoAtualizado);
});
router.delete("/:id/plataformas/:plataformaId", async (req, res) => {
    const id = Number(req.params.id);
    const plataformaId = Number(req.params.plataformaId);
    if (Number.isNaN(id) || Number.isNaN(plataformaId)) {
        res.status(400).json({ erro: "ID inválido." });
        return;
    }
    const relacionamento = await prisma_1.prisma.jogoPlataforma.findFirst({
        where: {
            jogoId: id,
            plataformaId,
        },
    });
    if (!relacionamento) {
        res.status(404).json({ erro: "Relacionamento não encontrado." });
        return;
    }
    await prisma_1.prisma.jogoPlataforma.delete({ where: { id: relacionamento.id } });
    res.status(204).send();
});
exports.default = router;
