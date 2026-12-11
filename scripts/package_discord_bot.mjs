import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

async function packageDiscordBot() {
    console.log('🤖 Bắt đầu đóng gói bản thương mại Bot Discord V2...');

    const srcDir = 'C:\\xampp\\discord-bot';
    const distDir = 'C:\\xampp\\package-dist\\hoanvi-discord-bot-v2';
    const desktopDistDir = 'C:\\Users\\Administrator\\Desktop\\Goi_Ban_Giao_Discord_Bot_V2';

    if (fs.existsSync(distDir)) {
        fs.rmSync(distDir, { recursive: true, force: true });
    }
    fs.mkdirSync(distDir, { recursive: true });

    // 1. Sao chép các thư mục cốt lõi
    const copyDirs = ['src', 'public', 'scripts', 'setup'];
    for (const d of copyDirs) {
        const from = path.join(srcDir, d);
        const to = path.join(distDir, d);
        if (fs.existsSync(from)) {
            console.log(`📁 Copying ${d}...`);
            try {
                execSync(`robocopy "${from}" "${to}" /E /XD node_modules .git /XF *.log`);
            } catch (err) {
                if (err.status && err.status > 7) throw err;
            }
        }
    }

    // 2. Sao chép các file cấu hình
    const copyFiles = ['package.json', '.env.example', 'README.md'];
    for (const f of copyFiles) {
        const from = path.join(srcDir, f);
        const to = path.join(distDir, f);
        if (fs.existsSync(from)) {
            fs.copyFileSync(from, to);
        }
    }

    // 3. Tạo data/store.json sạch 100% (Zero Customer Data)
    const cleanDataDir = path.join(distDir, 'data');
    if (!fs.existsSync(cleanDataDir)) {
        fs.mkdirSync(cleanDataDir, { recursive: true });
    }

    const rawStore = JSON.parse(fs.readFileSync(path.join(srcDir, 'data', 'store.json'), 'utf8'));
    const cleanStore = {
        settings: rawStore.settings || {},
        admins: [
            {
                id: 'admin-1',
                email: 'admin@hoanvi.com',
                username: 'admin',
                passwordHash: 'a36aef5a11c4073fbe60314fc9df530a9d5f986533594d1f5190742ff9e0e408', // admin123456
                name: 'Super Admin HoanVi',
                role: 'superadmin'
            }
        ],
        licenses: [
            {
                id: 'lic-default-1',
                key: 'NEMARK-PRO-8F2A-9K1L',
                planType: 'PRO',
                durationDays: 30,
                isUsed: false,
                usedByGuild: null,
                usedByGuildName: null,
                createdAt: new Date().toISOString(),
                usedAt: null
            },
            {
                id: 'lic-default-2',
                key: 'HOANVI-VIP-2026-9999',
                planType: 'VIP',
                durationDays: 90,
                isUsed: false,
                usedByGuild: null,
                usedByGuildName: null,
                createdAt: new Date().toISOString(),
                usedAt: null
            }
        ],
        guilds: [], // ZERO CUSTOMER GUILDS
        auditLogs: [], // ZERO LOGS
        voiceSessions: [],
        backups: []
    };

    fs.writeFileSync(path.join(cleanDataDir, 'store.json'), JSON.stringify(cleanStore, null, 2), 'utf8');
    console.log('✅ Đã tạo data/store.json sạch 100% không chứa dữ liệu server khách cũ');

    // 4. Đồng bộ sang thư mục Desktop
    try {
        execSync(`robocopy "${distDir}" "${desktopDistDir}" /E`);
    } catch (err) {
        if (err.status && err.status > 7) throw err;
    }
    console.log('✅ Đã đồng bộ sang: ' + desktopDistDir);

    // 5. Nén file ZIP tại cả 2 vị trí: C:\xampp\hoanvi-discord-bot-v2-commercial.zip và Desktop
    console.log('📦 Đang nén file zip thương mại...');
    const zipDesktop = 'C:\\Users\\Administrator\\Desktop\\Goi_Ban_Giao_Discord_Bot_V2.zip';
    const zipXampp = 'C:\\xampp\\hoanvi-discord-bot-v2-commercial.zip';

    execSync(`powershell -Command "Compress-Archive -Path '${distDir}\\*' -DestinationPath '${zipDesktop}' -Force"`);
    fs.copyFileSync(zipDesktop, zipXampp);

    const sizeMb = (fs.statSync(zipDesktop).size / (1024 * 1024)).toFixed(2);
    console.log(`🎉 Nén thành công! Dung lượng: ${sizeMb} MB`);
    console.log(`👉 File Desktop: ${zipDesktop}`);
    console.log(`👉 File XAMPP: ${zipXampp}`);
}

packageDiscordBot().catch(console.error);
