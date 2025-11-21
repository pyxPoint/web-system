"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const promises_1 = require("node:fs/promises");
const node_path_1 = __importDefault(require("node:path"));
const promises_2 = require("node:stream/promises");
const await_to_js_1 = __importDefault(require("await-to-js"));
const progressTracker_1 = __importDefault(require("./progressTracker"));
const node_fs_1 = __importDefault(require("node:fs"));
const logger_1 = __importDefault(require("../logger"));
const config_1 = require("../config");
class ImageStorage {
    constructor(options = {}) {
        logger_1.default.info(`path: ${process.env.IMAGE_PATH}`);
        this.baseDir = !!(0, config_1.getConfig)("IMAGE_PATH") ? (0, config_1.getConfig)("IMAGE_PATH") : node_path_1.default.join(__dirname, options.baseDir || "uploads");
        this.maxFileSize = options.maxFileSize || 5 * 1024 * 1024;
        this.allowedMimeTypes = options.allowedMimeTypes || ["image/jpeg", "image/png", "image/gif", "image/webp"];
        this.ensureDirectoryExists();
    }
    async ensureDirectoryExists() {
        const [err] = await (0, await_to_js_1.default)((0, promises_1.access)?.(this.baseDir));
        if (!err)
            return;
        await (0, promises_1.mkdir)(this.baseDir, { recursive: true });
    }
    generateFileName(originalName, mimeType) {
        const timestamp = Date.now();
        const randomStr = Math.random().toString(36).substring(2, 8);
        const ext = this.getFileExtension(mimeType);
        return `${originalName}${ext}`;
    }
    getFileExtension(mimeType) {
        const extMap = {
            "image/jpeg": ".jpg",
            "image/png": ".png",
            "image/gif": ".gif",
            "image/webp": ".webp"
        };
        return extMap[mimeType] || ".bin";
    }
    validateImage(imageData, mimeType) {
        if (imageData.length > this.maxFileSize) {
            return {
                valid: false,
                error: `文件大小超过限制: ${this.maxFileSize} bytes`
            };
        }
        if (!this.allowedMimeTypes.includes(mimeType)) {
            return {
                valid: false,
                error: `不支持的图片格式: ${mimeType}`
            };
        }
        return { valid: true };
    }
    async storage({ format, img, fileName, mimeType }) {
        switch (format) {
            case "buffer":
                return await this.storeBufferImage(img, fileName, mimeType);
            case "base64":
                return await this.storeBase64Image(img, fileName, mimeType);
            case "binary":
                return await this.storeBinaryImage(img, fileName, mimeType);
            default:
                throw new Error("不支持的图片格式");
        }
    }
    async storeBase64Image(base64Data, originalName, mimeType) {
        logger_1.default.info("storeBase64Image");
        if (!base64Data.startsWith("data:image/")) {
            throw new Error("Invalid Base64 data");
        }
        const base64String = base64Data.replace(/^data:image\/\w+;base64,/, ""), imageBuffer = Buffer.from(base64String, "base64"), [err, imgMessage] = await (0, await_to_js_1.default)(this.storeBufferImage(imageBuffer, originalName, mimeType));
        if (err)
            throw new Error(`Base64图片存储失败: ${err?.message}`);
        return imgMessage;
    }
    async writeFileWithProgress(data, filePath) {
        const totalSize = Buffer.isBuffer(data) ? data.length : Buffer.byteLength(data);
        logger_1.default.info(`totalSize: ${totalSize}`);
        if (totalSize === 0)
            return { success: false, error: "Invalid data" };
        const progressTracker = new progressTracker_1.default(totalSize, {
            onProgress: (stats) => {
                logger_1.default.info(`progress: ${stats.percentage}`);
            }
        });
        const writeStream = node_fs_1.default.createWriteStream(filePath);
        const [err] = await (0, await_to_js_1.default)((0, promises_2.pipeline)([data], progressTracker, writeStream));
        if (err)
            return { success: false, error: err.message };
        return { success: true, size: totalSize };
    }
    async storeBufferImage(imageBuffer, originalName, mimeType) {
        logger_1.default.info(`storeBufferImage`);
        return new Promise(async (resolve, reject) => {
            if (!Buffer.isBuffer(imageBuffer))
                return reject(new Error("Image data must be a Buffer"));
            const validation = this.validateImage(imageBuffer, mimeType);
            if (!validation.valid) {
                return reject(new Error(validation.error));
            }
            const fileName = this.generateFileName(originalName, mimeType);
            const filePath = node_path_1.default.join(this.baseDir, fileName);
            const { success, size, error } = await this.writeFileWithProgress(imageBuffer, filePath);
            if (!success) {
                return reject(new Error(error));
            }
            resolve({
                success: true,
                fileName: fileName,
                filePath: filePath,
                size: size
            });
        });
    }
    async storeBinaryImage(arrayBuffer, originalName, mimeType) {
        if (!Buffer.isBuffer(arrayBuffer))
            throw new Error("Image data is empty");
        const imageBuffer = Buffer.from(arrayBuffer);
        return await this.storeBufferImage(imageBuffer, originalName, mimeType);
    }
    async deleteImage(fileName) {
        return new Promise((resolve, reject) => {
            const filePath = node_path_1.default.join(this.baseDir, fileName);
            node_fs_1.default.unlink(filePath, (error) => {
                if (error) {
                    reject(new Error(`图片删除失败: ${error.message}`));
                }
                else {
                    resolve(true);
                }
            });
        });
    }
    async getImageInfo(fileName) {
        return new Promise((resolve, reject) => {
            const filePath = node_path_1.default.join(this.baseDir, fileName);
            node_fs_1.default.stat(filePath, (error, stats) => {
                if (error) {
                    reject(new Error(`获取图片信息失败: ${error.message}`));
                }
                else {
                    resolve({
                        fileName: fileName,
                        filePath: filePath,
                        size: stats.size,
                        birthtime: stats.birthtime,
                        modifiedAt: stats.mtime
                    });
                }
            });
        });
    }
}
exports.default = ImageStorage;
