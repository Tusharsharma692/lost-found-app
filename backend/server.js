const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Connect Atlas
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

app.use('/api', require('./routes/auth'));
app.use('/api/items', require('./routes/items'));

app.listen(5000, () => console.log("Server running on port 5000"));