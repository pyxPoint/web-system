"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const navi_1 = require("../services/navi");
const routes = [
    { path: "/getMenuList", action: { method: "GET", authenticate: true, action: async (request, reply) => await (0, navi_1.GetMenuList)({ request, reply }) } },
    {
        path: "/getMenuListContent",
        action: { method: "GET", authenticate: true, action: async (request, reply) => await (0, navi_1.GetMenuListContent)({ request, reply }) }
    },
    { path: "/getMenu", action: { method: "GET", authenticate: true, action: async (request, reply) => await (0, navi_1.GetMenu)({ request, reply }) } },
    { path: "/menu", action: { method: "POST", authenticate: true, action: async (request, reply) => await (0, navi_1.AddMenu)({ request, reply }) } },
    { path: "/menu", action: { method: "PUT", authenticate: true, action: async (request, reply) => await (0, navi_1.UpdateMenu)({ request, reply }) } },
    { path: "/menu", action: { method: "DELETE", authenticate: true, action: async (request, reply) => await (0, navi_1.DeleteMenu)({ request, reply }) } }
];
exports.default = routes;
