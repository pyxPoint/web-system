"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_1 = require("../services/user");
const routes = [
    { path: "/user/login", action: { method: "POST", action: async (request, reply) => await (0, user_1.Login)({ request, reply }) } },
    { path: "/user/register", action: { method: "POST", action: async (request, reply) => await (0, user_1.Register)({ request, reply }) } }
];
exports.default = routes;
