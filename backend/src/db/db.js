const mongoose = require('mongoose');

function getMongoUris() {
    return [process.env.MONGODB_URI, 'mongodb://127.0.0.1:27017/cravecast']
        .filter(Boolean)
        .filter((uri, index, uris) => uris.indexOf(uri) === index);
}

async function connectDB() {
    const uris = getMongoUris();

    for (const uri of uris) {
        try {
            await mongoose.connect(uri, {
                serverSelectionTimeoutMS: 5000,
            });

            console.log('Connected to MongoDB.');
            return;
        } catch (err) {
            console.error('MongoDB connection failed:', err.message);
        }
    }

    console.warn('MongoDB is not reachable. The server will continue running in development mode without a database connection.');
}

module.exports = connectDB;
module.exports.getMongoUris = getMongoUris;