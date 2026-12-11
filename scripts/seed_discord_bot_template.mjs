import mysql from 'mysql2/promise';

async function seedDiscordBotTemplate() {
    console.log('🤖 Bắt đầu thêm Mẫu Website Bot Discord V2 vào DB...');

    const conn = await mysql.createConnection({
        host: process.env.MYSQL_HOST || '163.61.110.181',
        user: process.env.MYSQL_USER || 'landingnemark',
        password: process.env.MYSQL_PASSWORD || 'landingnemark',
        database: process.env.MYSQL_DATABASE || 'landingnemark'
    });

    const templateData = [
        'hoanvi-discord-bot-v2',
        'Bot Discord V2 Commercial & Web Portal Master Admin - Hoàn Vị',
        'gaming',
        'gaming',
        'Bot Discord & Web Portal',
        JSON.stringify(['Discord.js v14', 'Anti-Raid', 'Treo Voice 24/7', 'Web Portal Admin', 'Node.js 20']),
        '1.390.000 ₫',
        'Bàn giao ngay 30 phút',
        'Bộ sản phẩm thương mại toàn diện Bot Discord V2: Tích hợp bảo vệ máy chủ Anti-Raid đa tầng, Treo Voice 24/7 phát âm thanh TTS tiếng Việt, Web Client Portal cho chủ server và Web Master Admin Dashboard quản lý License Key bản quyền, máy chủ và logs kiểm toán.',
        'http://163.61.111.226:4050/screenshots/index.html',
        '/discord_screenshots/07_admin_dashboard_pc.png',
        JSON.stringify([
            '/discord_screenshots/07_admin_dashboard_pc.png',
            '/discord_screenshots/01_client_overview_pc.png',
            '/discord_screenshots/03_client_protection_backup_pc.png',
            '/discord_screenshots/04_client_voice_pc.png',
            '/discord_screenshots/08_admin_commands_profile_pc.png',
            '/discord_screenshots/10_admin_licenses_pc.png'
        ]),
        JSON.stringify([
            'Hệ thống Anti-Raid, Anti-Nuke, Anti-Spam & Khóa kênh khẩn cấp bảo vệ máy chủ tuyệt đối',
            'Treo Voice 24/7 trong kênh thoại không bao giờ mất kết nối, phát giọng nói tiếng Việt (.noi TTS)',
            'Web Client Portal: Chủ server tự quản lý Whitelist, Blacklist, Nhà tù & Sao lưu kênh',
            'Master Admin Portal: Quản lý giấy phép bản quyền License Key, cấp phát hạn dùng và theo dõi máy chủ',
            'Tương thích hoàn hảo trên cả PC lẫn Điện thoại di động (100% Mobile Responsive)'
        ]),
        JSON.stringify([
            { label: 'Nền tảng', value: 'Discord.js v14 & Node.js 20+' },
            { label: 'Bảng quản trị', value: 'Web Portal Client & Master Admin' },
            { label: 'Tính năng chính', value: 'Anti-Raid, Treo Voice 24/7, TTS' },
            { label: 'Bản quyền', value: 'Hệ thống License Key thương mại' },
            { label: 'Bảo hành', value: 'Hỗ trợ setup trọn đời' }
        ]),
        JSON.stringify(['Discord Bot', 'Discord.js', 'Anti-Raid', 'Voice 24/7', 'Web Portal', 'Commercial']),
        5.0,
        950,
        1, // is_featured
        1, // is_active
        1  // display_order
    ];

    const [existing] = await conn.execute('SELECT id FROM WebsiteTemplates WHERE slug = ?', ['hoanvi-discord-bot-v2']);

    if (existing.length === 0) {
        await conn.execute(`
            INSERT INTO WebsiteTemplates 
            (slug, title, category, category_id, category_label, subcategories, price, time, description, demo_url, image, main_images, features, details, tags, rating, likes, is_featured, is_active, display_order)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, templateData);
        console.log('✅ Đã thêm mới WebsiteTemplate: hoanvi-discord-bot-v2');
    } else {
        await conn.execute(`
            UPDATE WebsiteTemplates SET
            title = ?, category = ?, category_id = ?, category_label = ?, subcategories = ?, price = ?, time = ?, description = ?, demo_url = ?, image = ?, main_images = ?, features = ?, details = ?, tags = ?, rating = ?, likes = ?, is_featured = ?, is_active = ?, display_order = ?
            WHERE slug = ?
        `, [
            templateData[1], templateData[2], templateData[3], templateData[4], templateData[5], templateData[6], templateData[7], templateData[8], templateData[9], templateData[10], templateData[11], templateData[12], templateData[13], templateData[14], templateData[15], templateData[16], templateData[17], templateData[18], templateData[19], templateData[0]
        ]);
        console.log('✅ Đã cập nhật WebsiteTemplate: hoanvi-discord-bot-v2');
    }

    await conn.end();
    console.log('🎉 Hoàn tất gieo dữ liệu Bot Discord V2!');
}

seedDiscordBotTemplate().catch(err => {
    console.error('❌ Lỗi:', err);
    process.exit(1);
});
