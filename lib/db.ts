import { Pool } from "pg";

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false,
    },
});

export async function query(text: string, params?: any[]) {
    const start = Date.now();
    try {
        const res = await pool.query(text, params);
        const duration = Date.now() - start;
        console.log("Executed query", { text, duration, rows: res.rowCount });
        return res;
    } catch (error) {
        console.error("Database query error:", error);
        throw error;
    }
}

export async function getSakshamBitiyaData() {
    try {
        const result = await query('SELECT * FROM "SakshamBitiya" ORDER BY "createdAt" DESC');
        return result.rows;
    } catch (error) {
        console.error("Error fetching SakshamBitiya data:", error);
        throw new Error("Failed to fetch data from database");
    }
}

export default pool;
