"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const other_1 = __importDefault(require("../services/other"));
const routes = [
    { path: "/ws/wsImage", action: { method: "GET", action: async (socket, req) => await other_1.default.addImage({ socket, req }), ws: true } }
];
exports.default = routes;
