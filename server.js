const express = require('express');

const app = express();

app.use(express.json());

const studentRoutes = require('./route/studentroute');
app.use('/student', studentRoutes);

app.listen(5000, () => {
    console.log('Server is running on port http://localhost:5000');
});
// /*require('dotenv').config();
// const express = require("express");
// const cors = require("cors");
// const connectDB = require("./mongodb_data/mongodb");

// const app = express();

// /* ---------- MIDDLEWARE ---------- */
// app.use(cors());              
// app.use(express.json());  
// const jwt = require('jsonwebtoken');
// app.get("/profile", (req, res) => {
//   const header = req.headers.authorization;
//   if (!header) {
//     return res.status(401).json({ message: 'Token missing' });
//   }
//   const token = header.split(' ')[1];
//   try {
    

// /* ---------- DATABASE ---------- */
// connectDB();
// const authRoutes = require("./route/authrouter");
// app.use("/auth", authRoutes);
// /* ---------- ROUTES ---------- */
// const studentRoutes = require("./route/routemongo");
// app.use("/student", studentRoutes);

// /* ---------- SERVER ---------- */
// app.listen(5000, () => {
//   console.log("Server running on http://localhost:5000");
// });
// */

//.env file content for mongo

//PORT=5000
//MONGO_URL=mongodb://localhost:27017/cloud_demo
//JWT_SECRET=mysecretkey 
