
require("dotenv").config();

const mysql = require("mysql2/promise");

async function testConnection() {
    try {
        const connection = await mysql.createConnection({
            host: "127.0.0.1",
            user: "root",
            password: process.env.DB_PASSWORD,
            database: "seo_dashbord_new",
            port: 3306,
            allowPublicKeyRetrieval: true
        });

        console.log("MySQL Connected Successfully!");

        const [result] = await connection.query(
            "SELECT CURRENT_USER() AS user"
        );

        console.log(result);

        await connection.end();

    } catch (error) {
        console.log("Error:", error.message);
    }
}

testConnection();
