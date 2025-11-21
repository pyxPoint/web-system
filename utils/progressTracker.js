"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_stream_1 = require("node:stream");
const logger_1 = __importDefault(require("../logger"));
class AdvancedProgressTracker extends node_stream_1.Transform {
    constructor(totalSize, options) {
        super(options);
        this.totalSize = totalSize;
        this.bytesProcessed = 0;
        this.startTime = Date.now();
        this.lastReportTime = this.startTime;
        this.reportInterval = options.reportInterval || 10;
        this.onProgress = options.onProgress || (() => { });
    }
    _transform(chunk, encoding, callback) {
        logger_1.default.info(`Processing chunk of size ${chunk.length} bytes`);
        this.bytesProcessed += chunk.length;
        const currentTime = Date.now();
        if (currentTime - this.lastReportTime >= this.reportInterval) {
            this.lastReportTime = currentTime;
        }
        const progress = (this.bytesProcessed / this.totalSize) * 100;
        const elapsedTime = currentTime - this.startTime;
        const speed = this.bytesProcessed / (elapsedTime / 1000);
        const progressInfo = {
            percentage: progress,
            transferred: this.bytesProcessed,
            total: this.totalSize,
            elapsed: elapsedTime,
            speed: speed,
            eta: progress < 100 ? (elapsedTime / progress) * (100 - progress) : 0
        };
        this?.onProgress?.(progressInfo);
        callback(null, chunk);
    }
}
class StreamProgressMonitor extends node_stream_1.EventEmitter {
    constructor(totalSize) {
        super();
        this.totalSize = totalSize;
        this.bytesProcessed = 0;
    }
    createTracker() {
        return new node_stream_1.Transform({
            transform: (chunk, encoding, callback) => {
                this.bytesProcessed += chunk.length;
                this.emit("progress", this.getProgressStats());
                callback(null, chunk);
            },
            flush: (callback) => {
                this.emit("complete", this.getProgressStats());
                callback();
            }
        });
    }
    getProgressStats() {
        const progress = (this.bytesProcessed / this.totalSize) * 100;
        return {
            percentage: progress,
            transferred: this.bytesProcessed,
            total: this.totalSize
        };
    }
}
exports.default = AdvancedProgressTracker;
