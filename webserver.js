"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.startServer = void 0;
exports.setRouter = setRouter;
const fastify_1 = __importDefault(require("fastify"));
const config_1 = require("./config");
const logger_1 = __importDefault(require("./logger"));
const await_to_js_1 = __importDefault(require("await-to-js"));
const multipart_1 = __importDefault(require("@fastify/multipart"));
const jwt_1 = __importDefault(require("@fastify/jwt"));
const auth_1 = __importDefault(require("@fastify/auth"));
const websocket_1 = __importDefault(require("@fastify/websocket"));
const hook_1 = require("./hook");
const app = (0, fastify_1.default)({
    logger: true
});
app.register(jwt_1.default, { secret: (0, config_1.getConfig)("AUTH_SECRET"), sign: { expiresIn: "36h" } });
app.register(auth_1.default);
app.register(websocket_1.default, {
    options: { maxPayload: 5 * 1024 * 1024 }
});
app.register(multipart_1.default);
app.decorate("authenticate", async (req, reply) => {
    const [err] = await (0, await_to_js_1.default)(req.jwtVerify());
    !!err && reply.code(401).send({ msg: "Invalid token" });
});
app.addHook("preValidation", async (req, reply) => await (0, hook_1.socketAuth)(app, req, reply));
function setRouter(routes) {
    app.register(async function () {
        routes.forEach(({ path, action }) => {
            const { method, ws, authenticate } = action;
            logger_1.default.info(`Registering route: ${method} ${path}, ws: ${ws} , authenticate: ${authenticate}`);
            app.route({ url: path, method, handler: action.action, preHandler: !!authenticate ? [app.authenticate] : [], websocket: !!ws });
        });
    });
}
async function Listen() {
    const startTime = Date.now(), APP_INFO = (0, config_1.getConfig)("APP");
    await app.listen({ port: APP_INFO.port, host: APP_INFO.host });
    const endTime = Date.now(), startupTime = (endTime - startTime) / 1000;
    logger_1.default.info(`Starting ${APP_INFO.name} server on ${APP_INFO.host}:${APP_INFO.port}`);
    logger_1.default.info(`Server started in ${startupTime} seconds.`);
}
function end(message) {
    logger_1.default.error(`Failed to start the application: ${message}`);
    process.exit(1);
}
const startServer = async () => {
    const [error, res] = await (0, await_to_js_1.default)(Listen());
    if (!!error)
        end(error.message);
};
exports.startServer = startServer;
