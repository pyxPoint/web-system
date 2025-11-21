"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = __importDefault(require("./logger"));
const plugins_1 = require("./plugins");
const webserver_1 = require("./webserver");
const await_to_js_1 = __importDefault(require("await-to-js"));
const routes_1 = __importDefault(require("./routes"));
function end(message) {
    logger_1.default.error("Failed to start the application:", message);
    process.exit(1);
}
async function initializeApplication() {
    (0, plugins_1.ConnecteDatabase)();
    (0, webserver_1.setRouter)(routes_1.default);
    const [error, res] = await (0, await_to_js_1.default)((0, webserver_1.startServer)());
    if (!!error)
        end(error.message);
    logger_1.default.info("Server started successfully.");
}
initializeApplication();
