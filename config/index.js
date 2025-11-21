"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getConfig = exports.getEnv = void 0;
const fs_1 = require("fs");
const path_1 = require("path");
const yaml_1 = require("yaml");
const logger_1 = __importDefault(require("../logger"));
let configCache = null;
const getEnv = () => {
    return process.env.NODE_ENV || "dev";
};
exports.getEnv = getEnv;
const getConfig = (type) => {
    const environment = (0, exports.getEnv)();
    logger_1.default.info(`getConfig: ${environment}`);
    if (configCache)
        return type ? configCache[type] : configCache;
    try {
        const yamlPath = (0, path_1.join)(process.cwd(), `./src/config/.${environment}.yaml`);
        const file = (0, fs_1.readFileSync)(yamlPath, "utf8");
        const parsedConfig = (0, yaml_1.parse)(file);
        configCache = parsedConfig;
        return type ? parsedConfig[type] : parsedConfig;
    }
    catch (error) {
        console.error(`Failed to read or parse the config file: ${error}`);
        process.exit(1);
    }
};
exports.getConfig = getConfig;
