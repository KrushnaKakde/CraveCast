require("dotenv").config();
const ImageKit = require("imagekit");

let imagekit;

try {
    imagekit = new ImageKit({
        publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
        privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
        urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
    });
} catch (err) {
    console.warn("ImageKit initialization failed:", err.message);
    imagekit = null;
}

async function uploadFile(file, fileName) {
    try {
        if (!imagekit) {
            console.warn("ImageKit not available, using mock URL");
            return { url: `https://mock-storage.local/videos/${fileName}` };
        }

        const result = await imagekit.upload({
            file: file,
            fileName: fileName,
        });

        return result;
    } catch (error) {
        console.error("ImageKit upload error:", error.message);
        // Fallback to mock URL for development
        console.warn("Falling back to mock storage URL");
        return { url: `https://mock-storage.local/videos/${fileName}` };
    }
}

module.exports = {
    uploadFile
}