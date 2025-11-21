"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnecteDatabase = ConnecteDatabase;
exports.addPage = addPage;
exports.addUser = addUser;
exports.getUser = getUser;
exports.updatePage = updatePage;
exports.deletePage = deletePage;
exports.getPageById = getPageById;
exports.getPageByUrl = getPageByUrl;
exports.isExists = isExists;
exports.getPageList = getPageList;
exports.getPage = getPage;
exports.addMenu = addMenu;
exports.updateMenu = updateMenu;
exports.getMenuList = getMenuList;
exports.getMenuListContent = getMenuListContent;
exports.getMenu = getMenu;
exports.deleteMenu = deleteMenu;
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../logger"));
let prisma = null;
function ConnecteDatabase() {
    prisma = new client_1.PrismaClient();
    logger_1.default.info("Database connected");
}
function isConnected() {
    return !!prisma || (prisma = new client_1.PrismaClient());
}
async function disConnect() {
    return await prisma?.$disconnect?.();
}
async function addPage({ id, ...rest }) {
    if (!isConnected())
        return false;
    return await prisma?.page.create({
        data: rest
    });
}
async function addUser(userData) {
    return await prisma?.user.create({
        data: userData
    });
}
async function getUser(email) {
    return await prisma?.user.findUnique({
        where: { email }
    });
}
async function updatePage(id, data) {
    if (!isConnected())
        return false;
    return await prisma?.page.update({
        where: { id: id },
        data: data
    });
}
async function deletePage(id) {
    if (!isConnected())
        return false;
    return await prisma?.page.delete({
        where: { id: id }
    });
}
async function getPageById(id) {
    if (!isConnected())
        return false;
    return await prisma?.page.findUnique({
        where: { id: id }
    });
}
async function getPageByUrl(url) {
    if (!isConnected())
        return false;
    return await prisma?.page.findUnique({
        where: { url: url }
    });
}
async function isExists(url) {
    if (!isConnected())
        return false;
    return await prisma?.page.findUnique({
        where: { url: url }
    });
}
async function getPageList(title) {
    if (!isConnected())
        return false;
    return await prisma?.page.findMany({
        where: { title: { startsWith: title } },
        select: { id: true, title: true, url: true }
    });
}
async function getPage(id) {
    if (!isConnected())
        return false;
    return await prisma?.page.findUnique({
        where: { id }
    });
}
async function addMenu({ id, ...rest }) {
    if (!isConnected())
        return false;
    return await prisma?.navigation.create({
        data: rest
    });
}
async function updateMenu(id, data) {
    if (!isConnected())
        return false;
    return await prisma?.navigation.update({
        where: { id: id },
        data: data
    });
}
async function getMenuList(title) {
    if (!isConnected())
        return undefined;
    return await prisma?.navigation.findMany({
        where: { title: { startsWith: title } },
        select: { id: true, title: true, url: true, order: true, parentId: true, mainMenu: true, sideBar: true, breadcrumbs: true }
    });
}
async function getMenuListContent() {
    if (!isConnected())
        return false;
    return await prisma?.navigation.findMany({
        select: { id: true, title: true }
    });
}
async function getMenu(id) {
    if (!isConnected())
        return false;
    return await prisma?.navigation.findUnique({
        where: { id }
    });
}
async function deleteMenu(id) {
    if (!isConnected())
        return false;
    return await prisma?.navigation.delete({
        where: { id: id }
    });
}
