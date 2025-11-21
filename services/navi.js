"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteMenu = exports.UpdateMenu = exports.AddMenu = exports.GetMenu = exports.GetMenuListContent = exports.GetMenuList = void 0;
const plugins_1 = require("../plugins");
const logger_1 = __importDefault(require("../logger"));
const await_to_js_1 = __importDefault(require("await-to-js"));
const utils_1 = require("../utils");
const GetMenuList = async ({ request, reply }) => {
    const title = request.query.title;
    const [err, data] = await (0, await_to_js_1.default)((0, plugins_1.getMenuList)(title));
    if (!err)
        return reply.code(200).send(Array.isArray(data) ? (0, utils_1.flatToTree)(data, -1) : data);
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.GetMenuList = GetMenuList;
const GetMenuListContent = async ({ request, reply }) => {
    const [err, data] = await (0, await_to_js_1.default)((0, plugins_1.getMenuListContent)());
    if (!err)
        return reply.code(200).send(data);
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.GetMenuListContent = GetMenuListContent;
const GetMenu = async ({ request, reply }) => {
    const [err, data] = await (0, await_to_js_1.default)((0, plugins_1.getMenu)(Number(request.query.id)));
    if (!err)
        return reply.code(200).send(data);
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.GetMenu = GetMenu;
const AddMenu = async ({ request, reply }) => {
    let { url, ...rest } = request.body;
    url = (0, utils_1.generateUrl)(rest.title);
    const [errAdd] = await (0, await_to_js_1.default)((0, plugins_1.addMenu)({ ...rest, url }));
    if (!errAdd)
        return reply.code(200).send({ msg: "Add success!" });
    logger_1.default.error(errAdd.message);
    return reply.code(500).send({ msg: errAdd.message });
};
exports.AddMenu = AddMenu;
const UpdateMenu = async ({ request, reply }) => {
    const data = request.body;
    const [err] = await (0, await_to_js_1.default)((0, plugins_1.updateMenu)(data.id, data));
    if (!err)
        return reply.code(200).send({ msg: "Update success!" });
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.UpdateMenu = UpdateMenu;
const DeleteMenu = async ({ request, reply }) => {
    const [err] = await (0, await_to_js_1.default)((0, plugins_1.deleteMenu)(Number(request.query.id)));
    if (!err)
        return reply.code(200).send({ msg: "Delete success!" });
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.DeleteMenu = DeleteMenu;
