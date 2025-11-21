"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pino_1 = __importDefault(require("pino"));
const isProduction = process.env.NODE_ENV === "production";
const logger = (0, pino_1.default)({
    base: {
        pid: false
    },
    timestamp: pino_1.default.stdTimeFunctions.isoTime,
    transport: isProduction
        ? undefined
        : {
            target: "pino-pretty",
            options: { colorize: true }
        }
});
exports.default = logger;
