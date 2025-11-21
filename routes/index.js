"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = __importDefault(require("./user"));
const page_1 = __importDefault(require("./page"));
const navi_1 = __importDefault(require("./navi"));
const other_1 = __importDefault(require("./other"));
const Home = async () => {
    return { hello: "I fly to world " };
};
const routes = [{ path: "/", action: { method: "GET", action: Home } }, ...user_1.default, ...page_1.default, ...navi_1.default, ...other_1.default];
exports.default = routes;
