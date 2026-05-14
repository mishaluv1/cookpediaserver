require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const users = require('../Models/userModel');

const connectionString = process.env.CONNECTION_STRING;

async function createAdmin() {
    try {
        await mongoose.connect(connectionString);
        console.log("Connected to MongoDB Atlas");

        const adminEmail = "admin@cookpedia.com";
        const adminPassword = "adminpassword123";
        const adminUsername = "SuperAdmin";

        const existingAdmin = await users.findOne({ email: adminEmail });
        if (existingAdmin) {
            console.log("Admin already exists. Updating to ensure Admin role and Approved status...");
            existingAdmin.role = "Admin";
            existingAdmin.status = "Approved";
            await existingAdmin.save();
            console.log("Admin account updated.");
        } else {
            console.log("Creating new Admin account...");
            const hashedPassword = await bcrypt.hash(adminPassword, 10);
            const newAdmin = new users({
                username: adminUsername,
                email: adminEmail,
                password: hashedPassword,
                role: "Admin",
                status: "Approved"
            });
            await newAdmin.save();
            console.log("Admin account created successfully!");
        }
        
        console.log("\nADMIN LOGIN DETAILS:");
        console.log(`Email: ${adminEmail}`);
        console.log(`Password: ${adminPassword}`);

    } catch (err) {
        console.error("Error creating admin:", err);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
