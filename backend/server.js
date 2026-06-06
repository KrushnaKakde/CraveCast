const app = require('./src/app');
const connectDB = require('./src/db/db');
require("dotenv").config();

// Connect to the database
connectDB();
    

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});