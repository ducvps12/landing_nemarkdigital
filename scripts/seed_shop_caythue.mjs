import mysql from 'mysql2/promise';

async function seedShopCayThue() {
    console.log('🎮 Bắt đầu thêm Danh mục & Mẫu Website Shop Cày Thuê Blox Fruit vào DB...');

    const conn = await mysql.createConnection({
        host: process.env.MYSQL_HOST || '163.61.110.181',
        user: process.env.MYSQL_USER || 'landingnemark',
        password: process.env.MYSQL_PASSWORD || 'landingnemark',
        database: process.env.MYSQL_DATABASE || 'landingnemark'
    });

    // 1. Thêm danh mục gaming
    await conn.execute(`
        INSERT INTO WebsiteCategories (key_name, name, description, is_active, show_on_home, display_order)
        VALUES ('gaming', 'Shop Game & Cày Thuê', 'Hệ thống web shop bán acc game, nạp tiền tự động và dịch vụ cày thuê Blox Fruit / Roblox', 1, 1, 8)
        ON DUPLICATE KEY UPDATE name = VALUES(name), description = VALUES(description), is_active = 1, show_on_home = 1
    `);
    console.log('✅ Đã thêm/cập nhật danh mục: gaming (Shop Game & Cày Thuê)');

    // 2. Thêm mẫu website shop-cay-thue-blox-fruit
    const [existing] = await conn.execute('SELECT id FROM WebsiteTemplates WHERE slug = ?', ['shop-cay-thue-blox-fruit']);

    const templateData = [
        'shop-cay-thue-blox-fruit',
        'Web Shop Cày Thuê & Bán Acc Blox Fruit - Hachiware Shop',
        'gaming',
        'gaming',
        'Shop Game & Cày Thuê',
        JSON.stringify(['Blox Fruit', 'Cày Thuê', 'Bán Acc', 'Roblox', 'Laravel 11']),
        '1.500.000 ₫',
        'Bàn giao ngay 30 phút',
        'Hệ thống Web Shop Cày Thuê & Bán Acc Blox Fruit chuẩn Laravel 11. Tích hợp Full 10 mục cày thuê (98 gói dịch vụ: Leviathan Sea 3, V4, Draco, Beli...), nạp tiền tự động VietQR, bán Trái Rương / Skin độc quyền, Admin Panel 3 phần cho thợ cày.',
        'https://shophachiware.site',
        'https://shophachiware.site/uploads/hero_banner.jpg',
        JSON.stringify([
            'https://shophachiware.site/uploads/hero_banner.jpg',
            'https://shophachiware.site/uploads/trai_ruong_banner.webp',
            'https://shophachiware.site/uploads/cay_thue.webp',
            'https://shophachiware.site/uploads/leviathan_sea3.webp'
        ]),
        JSON.stringify([
            'Full 10 Mục Cày Thuê với 98 Gói Dịch Vụ có sẵn (Leviathan Sea 3, Thức tỉnh V4, Tộc Draco...)',
            'Admin Panel Phân Chia 3 Phần Độc Quyền: Đơn Chờ Xử Lý, Đơn Đang Cày, Đơn Hoàn Thành kèm nút Copy 1-Click User/Pass/2FA',
            'Hệ thống Bán Acc & Bán Trái Rương / Skin Blox Fruit độc quyền',
            'Nạp tiền tự động 24/7 qua VietQR & Thẻ cào (10-30s tiền vào ví)',
            'Giao diện Neon Gaming 60fps mượt mà, Banner Swiper, Responsive 100% Mobile & PC'
        ]),
        JSON.stringify([
            { label: 'Nền tảng', value: 'Laravel 11 & MySQL' },
            { label: 'Dịch vụ có sẵn', value: '10 mục - 98 gói cày thuê' },
            { label: 'Tự động hóa', value: 'Nạp VietQR & Thẻ cào tự động' },
            { label: 'Tải Source', value: 'MediaFire / Google Drive' },
            { label: 'Bảo hành', value: 'Bảo hành & Hỗ trợ setup trọn đời' }
        ]),
        JSON.stringify(['Laravel 11', 'Blox Fruit', 'Cày Thuê', 'VietQR', 'Shop Game', 'Roblox']),
        5.0,
        999,
        1, // is_featured
        1, // is_active
        1  // display_order
    ];

    if (existing.length === 0) {
        await conn.execute(`
            INSERT INTO WebsiteTemplates 
            (slug, title, category, category_id, category_label, subcategories, price, time, description, demo_url, image, main_images, features, details, tags, rating, likes, is_featured, is_active, display_order)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, templateData);
        console.log('✅ Đã thêm mới WebsiteTemplate: shop-cay-thue-blox-fruit');
    } else {
        await conn.execute(`
            UPDATE WebsiteTemplates SET
            title = ?, category = ?, category_id = ?, category_label = ?, subcategories = ?, price = ?, time = ?, description = ?, demo_url = ?, image = ?, main_images = ?, features = ?, details = ?, tags = ?, rating = ?, likes = ?, is_featured = ?, is_active = ?, display_order = ?
            WHERE slug = ?
        `, [
            templateData[1], templateData[2], templateData[3], templateData[4], templateData[5], templateData[6], templateData[7], templateData[8], templateData[9], templateData[10], templateData[11], templateData[12], templateData[13], templateData[14], templateData[15], templateData[16], templateData[17], templateData[18], templateData[19], templateData[0]
        ]);
        console.log('✅ Đã cập nhật WebsiteTemplate: shop-cay-thue-blox-fruit');
    }

    await conn.end();
    console.log('🎉 Hoàn tất gieo dữ liệu Shop Cày Thuê Blox Fruit!');
}

seedShopCayThue().catch(err => {
    console.error('❌ Lỗi:', err);
    process.exit(1);
});
