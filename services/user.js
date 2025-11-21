"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetUserInfo = exports.Register = exports.Login = void 0;
const plugins_1 = require("../plugins");
const logger_1 = __importDefault(require("../logger"));
const await_to_js_1 = __importDefault(require("await-to-js"));
const utils_1 = require("../utils");
const Login = async ({ request, reply }) => {
    if (!request.body)
        return reply.code(400).send("No Data!");
    const { email, password } = request.body, [errorIsUserExist, userData] = await (0, await_to_js_1.default)((0, plugins_1.getUser)(email));
    if (errorIsUserExist)
        return reply.code(500).send(errorIsUserExist.message);
    if (!(0, utils_1.isIncludeObject)(userData, { email, password }))
        return reply.code(404).send({
            statusCode: 404,
            message: "Please check your email and password!"
        });
    const token = await reply.jwtSign({ userId: userData.id });
    return reply.code(200).send({
        statusCode: 200,
        data: { token }
    });
};
exports.Login = Login;
const Register = async ({ request, reply }) => {
    const { name, email, password } = request.body, [errorIsUserExist, resUser] = await (0, await_to_js_1.default)((0, plugins_1.getUser)(email));
    if (errorIsUserExist)
        return reply.code(500).send(errorIsUserExist.message);
    if (!!resUser)
        return reply.code(500).send("user already exist!");
    const [error, res] = await (0, await_to_js_1.default)((0, plugins_1.addUser)({ name, email, password, role: "user" }));
    if (!error)
        return reply.code(201).send(res);
    logger_1.default.error(error.message);
    return reply.code(500).send(error.message);
};
exports.Register = Register;
const GetUserInfo = async ({ request, reply }) => {
    return reply.send({ data: "getUserInfo" });
};
exports.GetUserInfo = GetUserInfo;
