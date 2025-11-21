"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.socketAuth = void 0;
const socketAuth = async (fastify, request, reply) => {
    if (!request?.raw?.url?.startsWith("/ws"))
        return;
    const token = request.headers["sec-websocket-protocol"];
    if (!token) {
        throw new Error("Need token!");
    }
    const decoded = await fastify.jwt.verify(token);
    request.user = decoded;
};
exports.socketAuth = socketAuth;
