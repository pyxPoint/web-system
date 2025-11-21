"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const imageStorage_1 = __importDefault(require("../utils/imageStorage"));
const await_to_js_1 = __importDefault(require("await-to-js"));
const logger_1 = __importDefault(require("../logger"));
class WebSocketImageHandler {
    constructor(socket, storageOptions = {}) {
        this.chunkBuffer = [];
        this.socket = socket;
        this.imageStorage = new imageStorage_1.default(storageOptions);
        this.setupWebSocketHandlers();
    }
    setupWebSocketHandlers() {
        this.socket.on("message", async (dataObject) => {
            const { data, chunkIndex, totalChunks, type } = JSON.parse(dataObject);
            if (type !== "IMAGE_CHUNK")
                return;
            this.handleImageChunk(data, chunkIndex, totalChunks);
        });
        this.socket.on("error", (err) => {
            console.error("WebSocket error:", err);
        });
        this.socket.on("open", () => logger_1.default.info("WebSocket Open"));
        this.socket.on("close", () => logger_1.default.info("WebSocket Close"));
    }
    async handleImageChunk(data, chunkIndex, totalChunks) {
        const { img, fileName, mimeType, format = "buffer" } = data;
        this.chunkBuffer[chunkIndex] = new Uint8Array(img).buffer;
        const receivedChunks = this.chunkBuffer.length;
        this.socket.send(JSON.stringify({
            status: "progress",
            progress: (receivedChunks / totalChunks) * 100
        }));
        if (receivedChunks !== totalChunks)
            return;
        const fullData = this.mergeChunks();
        const [error, result] = await (0, await_to_js_1.default)(this.imageStorage.storage({ format, img: fullData, fileName, mimeType }));
        logger_1.default.info(error);
        const { size, filePath } = result || {};
        this.socket.send(JSON.stringify(error
            ? { status: "error", message: error.message }
            : {
                status: "success",
                message: `Picture ${fileName} uploaded successfully`,
                fileName,
                filePath,
                size
            }));
        this.chunkBuffer.forEach((key) => delete this.chunkBuffer[key]);
    }
    mergeChunks() {
        const totalSize = this.chunkBuffer.reduce((sum, chunk) => sum + chunk.byteLength, 0);
        const mergedBuffer = new ArrayBuffer(totalSize);
        const mergedView = new Uint8Array(mergedBuffer);
        let offset = 0;
        for (let i = 0; i < this.chunkBuffer.length; i++) {
            const chunk = this.chunkBuffer[i];
            const chunkView = new Uint8Array(chunk);
            mergedView.set(chunkView, offset);
            offset += chunk.byteLength;
        }
        return Buffer.from(mergedBuffer);
    }
}
exports.default = WebSocketImageHandler;
