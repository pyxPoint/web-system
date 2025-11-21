"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeletePage = exports.UpdatePage = exports.AddPage = exports.GetPage = exports.GetPageList = void 0;
const plugins_1 = require("../plugins");
const logger_1 = __importDefault(require("../logger"));
const await_to_js_1 = __importDefault(require("await-to-js"));
const utils_1 = require("../utils");
const GetPageList = async ({ request, reply }) => {
    const title = request.query.title;
    const [err, data] = await (0, await_to_js_1.default)((0, plugins_1.getPageList)(title));
    if (!err)
        return reply.code(200).send(data);
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.GetPageList = GetPageList;
const GetPage = async ({ request, reply }) => {
    const [err, data] = await (0, await_to_js_1.default)((0, plugins_1.getPage)(Number(request.query.id)));
    if (!err)
        return reply.code(200).send(data);
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.GetPage = GetPage;
const AddPage = async ({ request, reply }) => {
    let { url, ...rest } = request.body;
    url = (0, utils_1.generateUrl)(rest.title);
    const [err, page] = await (0, await_to_js_1.default)((0, plugins_1.isExists)(url));
    !!err && logger_1.default.error(err.message);
    if (!!page)
        return reply.code(409).send({ msg: "Page already exists!" });
    const [errAdd] = await (0, await_to_js_1.default)((0, plugins_1.addPage)({ ...rest, url }));
    if (!errAdd)
        return reply.code(200).send({ msg: "Add page success!" });
    logger_1.default.error(errAdd.message);
    return reply.code(500).send({ msg: errAdd.message });
};
exports.AddPage = AddPage;
const UpdatePage = async ({ request, reply }) => {
    const data = request.body;
    const [err] = await (0, await_to_js_1.default)((0, plugins_1.updatePage)(data.id, data));
    if (!err)
        return reply.code(200).send({ msg: "Update page success!" });
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.UpdatePage = UpdatePage;
const DeletePage = async ({ request, reply }) => {
    const [err] = await (0, await_to_js_1.default)((0, plugins_1.deletePage)(Number(request.query.id)));
    if (!err)
        return reply.code(200).send({ msg: "Delete page success!" });
    logger_1.default.error(err.message);
    return reply.code(500).send({ msg: err.message });
};
exports.DeletePage = DeletePage;
