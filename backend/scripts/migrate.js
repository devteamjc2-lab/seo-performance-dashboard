
require("dotenv").config();

const db = require("../config/database");

async function migrate() {

    try {

        // Migration history table
        await db.query(`
            CREATE TABLE IF NOT EXISTS migrations (
                id INT AUTO_INCREMENT PRIMARY KEY,
                migration VARCHAR(255) NOT NULL UNIQUE,
                executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        const [files] = await db.query(
            "SELECT migration FROM migrations"
        );

        console.log("Migration system ready!");

        console.log("Already executed migrations:", files);

    } catch (error) {

        console.error("Migration Error:", error.message);

        process.exitCode = 1;

    } finally {

        await db.end();

    }
}

migrate();
