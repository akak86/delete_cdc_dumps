"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const aws_sdk_1 = __importDefault(require("aws-sdk"));
const s3 = new aws_sdk_1.default.S3();
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
app.use(express_1.default.raw({ type: 'application/octet-stream', limit: '10mb' }));
app.post('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const bucketName = process.env.S3_BUCKET_NAME;
        if (!bucketName) {
            console.error('S3_BUCKET_NAME environment variable not set.');
            return res.status(500).send('Server configuration error: S3 bucket name not set.');
        }
        if (!req.body || req.body.length === 0) {
            return res.status(400).send('Request body is empty.');
        }
        const now = new Date();
        const timestamp = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}T${now.getHours().toString().padStart(2, '0')}-${now.getMinutes().toString().padStart(2, '0')}-${now.getSeconds().toString().padStart(2, '0')}-${now.getMilliseconds().toString().padStart(3, '0')}`;
        const filename = `${timestamp}.dump`;
        const key = `CDC_Dump/${filename}`;
        const params = {
            Bucket: bucketName,
            Key: key,
            Body: req.body,
        };
        yield s3.upload(params).promise();
        console.log(`File uploaded successfully to ${bucketName}/${key}`);
        res.status(200).send(`File uploaded successfully as ${filename}`);
    }
    catch (error) {
        console.error('Error uploading to S3:', error);
        const message = error instanceof Error ? error.message : 'An unknown error occurred';
        res.status(500).send(`Error uploading to S3: ${message}`);
    }
}));
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
