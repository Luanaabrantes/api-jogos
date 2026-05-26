"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const generos_1 = __importDefault(require("./routes/generos"));
const jogos_1 = __importDefault(require("./routes/jogos"));
const plataformas_1 = __importDefault(require("./routes/plataformas"));
const app = (0, express_1.default)();
const PORT = 3000;
app.use(express_1.default.json());
app.use("/generos", generos_1.default);
app.use("/plataformas", plataformas_1.default);
app.use("/jogos", jogos_1.default);
app.listen(PORT, () => {
    console.log(`Servidor executando em localhost:${PORT}`);
});
