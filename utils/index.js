"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.flatToTree = exports.generateUrl = exports.getToken = exports.isIncludeObject = void 0;
const isIncludeObject = (obj, target) => {
    const keys = Object.keys(target);
    return keys.every((key) => obj.hasOwnProperty(key) && obj[key] === target[key]);
};
exports.isIncludeObject = isIncludeObject;
const getToken = (request, reply) => {
    return request.headers?.authorization?.replace("Bearer ", "") || request?.query?.token;
};
exports.getToken = getToken;
const generateUrl = (url) => {
    return (url
        .toLowerCase()
        .replace(/[^\w\u4e00-\u9fa5\s]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "") + ".html");
};
exports.generateUrl = generateUrl;
const flatToTree = (data, parentId) => {
    if (!data || data.length === 0)
        return [];
    const result = [];
    data.forEach((item) => {
        if (item.parentId !== parentId)
            return;
        const children = (0, exports.flatToTree)(data, item.id);
        children.length > 0 && (item.children = children);
        result.push(item);
    });
    return result;
};
exports.flatToTree = flatToTree;
