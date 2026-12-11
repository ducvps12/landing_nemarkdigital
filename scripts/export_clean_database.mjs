import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Danh sách các bảng chứa data mẫu hợp lệ được xuất cùng dữ liệu
const SEED_TABLES = [
    'Admins',
    'WebsiteCategories',
    'WebsiteTemplates',
    'Blogs',
    'Options',
    'LegalChecklistItems',
    'RiskItems'
];

// Danh sách các bảng riêng tư của khách hàng / giao dịch / phiên / token -> CHỈ TẠO SCHEMA, KHÔNG XUẤT DATA
const SENSITIVE_TABLES = [
    'CustomerInfomations',
    'Customers',
    'Customer_Sessions',
    'Transactions',
    'PasswordResetTokens',
    'Webhook_Logs',
    'Conversations',
    'Messages',
    'MessageImages',
    'Contracts',
    'FinancialRecords',
    'Employees',
    'InsuranceRecords',
    'Users',
    'API_Keys'
];

async function exportCleanDatabase() {
    console.log('🚀 Bắt đầu xuất Database sạch cho đóng gói bàn giao...');

    const conn = await mysql.createConnection({
        host: process.env.MYSQL_HOST || '163.61.110.181',
        user: process.env.MYSQL_USER || 'landingnemark',
        password: process.env.MYSQL_PASSWORD || 'landingnemark',
        database: process.env.MYSQL_DATABASE || 'landingnemark'
    });

    const outputDir = path.resolve(__dirname, '..', 'database');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    const outputFile = path.join(outputDir, 'database_clean.sql');

    let sqlDump = `-- =====================================================================\n`;
    sqlDump += `-- NEMARK DIGITAL - CLEAN DATABASE DUMP CHO BÀN GIAO & PHÂN PHỐI\n`;
    sqlDump += `-- Thời gian tạo: ${new Date().toISOString()}\n`;
    sqlDump += `-- Lưu ý: Toàn bộ dữ liệu khách hàng & token cá nhân đã được làm sạch.\n`;
    sqlDump += `-- Mật khẩu tài khoản admin mặc định: admin / admin123\n`;
    sqlDump += `-- =====================================================================\n\n`;
    sqlDump += `SET FOREIGN_KEY_CHECKS = 0;\n`;
    sqlDump += `SET NAMES utf8mb4;\n\n`;

    const [tables] = await conn.execute('SHOW TABLES');
    const tableNames = tables.map(t => Object.values(t)[0]);

    for (const tableName of tableNames) {
        console.log(`📦 Đang xử lý bảng: ${tableName}...`);
        sqlDump += `-- ---------------------------------------------------------------------\n`;
        sqlDump += `-- Cấu trúc bảng: \`${tableName}\`\n`;
        sqlDump += `-- ---------------------------------------------------------------------\n`;
        sqlDump += `DROP TABLE IF EXISTS \`${tableName}\`;\n`;

        const [createTableResult] = await conn.execute(`SHOW CREATE TABLE \`${tableName}\``);
        const createSql = createTableResult[0]['Create Table'];
        sqlDump += `${createSql};\n\n`;

        // Nếu bảng là bảng seed được phép xuất data
        if (SEED_TABLES.includes(tableName)) {
            const [rows] = await conn.execute(`SELECT * FROM \`${tableName}\``);
            if (rows.length > 0) {
                sqlDump += `-- Dữ liệu khởi tạo cho bảng: \`${tableName}\` (${rows.length} bản ghi)\n`;
                for (const row of rows) {
                    const columns = Object.keys(row).map(c => `\`${c}\``).join(', ');
                    const values = Object.values(row).map(val => {
                        if (val === null || val === undefined) return 'NULL';
                        if (typeof val === 'number') return val;
                        if (typeof val === 'boolean') return val ? 1 : 0;
                        if (val instanceof Date) return `'${val.toISOString().slice(0, 19).replace('T', ' ')}'`;
                        if (typeof val === 'object') return `'${JSON.stringify(val).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
                        return `'${String(val).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
                    }).join(', ');

                    sqlDump += `INSERT INTO \`${tableName}\` (${columns}) VALUES (${values});\n`;
                }
                sqlDump += `\n`;
            }
        } else {
            sqlDump += `-- [AN TOÀN BẢO MẬT] Bảng \`${tableName}\` được để trống (Zero Customer Data)\n\n`;
        }
    }

    sqlDump += `SET FOREIGN_KEY_CHECKS = 1;\n`;
    sqlDump += `-- ======================= HOÀN TẤT DUMP =======================\n`;

    fs.writeFileSync(outputFile, sqlDump, 'utf8');
    console.log(`✅ Xuất database sạch thành công tại: ${outputFile}`);
    console.log(`📊 Kích thước file SQL: ${(fs.statSync(outputFile).size / 1024).toFixed(2)} KB`);

    await conn.end();
}

exportCleanDatabase().catch(err => {
    console.error('❌ Lỗi khi xuất database:', err);
    process.exit(1);
});
