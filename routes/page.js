"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const page_1 = require("../services/page");
const routes = [
    { path: "/getPageList", action: { method: "GET", authenticate: true, action: async (request, reply) => await (0, page_1.GetPageList)({ request, reply }) } },
    { path: "/getPage", action: { method: "GET", authenticate: true, action: async (request, reply) => await (0, page_1.GetPage)({ request, reply }) } },
    { path: "/page", action: { method: "POST", authenticate: true, action: async (request, reply) => await (0, page_1.AddPage)({ request, reply }) } },
    { path: "/page", action: { method: "PUT", authenticate: true, action: async (request, reply) => await (0, page_1.UpdatePage)({ request, reply }) } },
    { path: "/page", action: { method: "DELETE", authenticate: true, action: async (request, reply) => await (0, page_1.DeletePage)({ request, reply }) } }
];
exports.default = routes;
