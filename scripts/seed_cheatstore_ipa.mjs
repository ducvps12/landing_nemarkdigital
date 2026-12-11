import mysql from 'mysql2/promise';

async function seedCheatStore() {
    console.log('💎 Bắt đầu thêm Mẫu Website CheatStore iPA vào DB...');

    const conn = await mysql.createConnection({
        host: process.env.MYSQL_HOST || '163.61.110.181',
        user: process.env.MYSQL_USER || 'landingnemark',
        password: process.env.MYSQL_PASSWORD || 'landingnemark',
        database: process.env.MYSQL_DATABASE || 'landingnemark'
    });

    const templateData = [
        'cheatstore-ipa-store',
        'Web Shop Bán Key & Cài Đặt File iPA iOS - CheatStore',
        'gaming',
        'gaming',
        'Shop Game & Cài Đặt iPA',
        JSON.stringify(['Bán Key Hack', 'Cài iPA iOS', 'Liên Quân', 'VietQR', 'Gạch Thẻ 1S', 'Laravel']),
        '1.490.000 ₫',
        'Bàn giao ngay 30 phút',
        'Hệ thống Web Shop Tự Động Bán Key Game & Cài Đặt File iPA iOS (Liên Quân, PUBG...). Tích hợp Direct Install iPA không cần PC, kho Key tự động theo ngày/tuần/tháng, nạp VietQR MBBank & Gạch Thẻ 1S, phân quyền CTV/Seller giá sỉ.',
        'https://cheatingcommunity.store',
        'https://cheatingcommunity.store/images/showcase_banner.jpg',
        JSON.stringify([
            'https://cheatingcommunity.store/images/showcase_banner.jpg',
            'https://cheatingcommunity.store/images/deposit_ui_screenshot.png'
        ]),
        JSON.stringify([
            'Cài đặt trực tiếp file iPA iOS (Direct Install) không cần máy tính PC',
            'Hệ thống bán Key tự động theo gói biến thể: 1 ngày, 7 ngày, 30 ngày, Vĩnh viễn',
            'Tự động nạp tiền VietQR MBBank & Gạch Thẻ 1S Callback trong 10-30 giây',
            'Phân quyền Cộng tác viên / Đại lý / Seller với cơ chế Giá Sỉ & Chiết khấu riêng',
            'Quản lý kho Key hàng loạt (Import TXT / CSV), Live Activity đơn hàng realtime'
        ]),
        JSON.stringify([
            { label: 'Nền tảng', value: 'Laravel & MySQL' },
            { label: 'Cài đặt iPA', value: 'Direct Install iOS không cần PC' },
            { label: 'Tự động hóa', value: 'Auto VietQR & Gạch Thẻ 1S 24/7' },
            { label: 'Đại lý', value: 'Phân quyền CTV / Seller giá sỉ' },
            { label: 'Tải Source', value: 'MediaFire / Google Drive' }
        ]),
        JSON.stringify(['Laravel', 'CheatStore', 'iPA iOS', 'Bán Key', 'VietQR', 'Liên Quân']),
        5.0,
        888,
        1, // is_featured
        1, // is_active
        2  // display_order
    ];

    const [existing] = await conn.execute('SELECT id FROM WebsiteTemplates WHERE slug = ?', ['cheatstore-ipa-store']);

    if (existing.length === 0) {
        await conn.execute(`
            INSERT INTO WebsiteTemplates 
            (slug, title, category, category_id, category_label, subcategories, price, time, description, demo_url, image, main_images, features, details, tags, rating, likes, is_featured, is_active, display_order)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, templateData);
        console.log('✅ Đã thêm mới WebsiteTemplate: cheatstore-ipa-store');
    } else {
        await conn.execute(`
            UPDATE WebsiteTemplates SET
            title = ?, category = ?, category_id = ?, category_label = ?, subcategories = ?, price = ?, time = ?, description = ?, demo_url = ?, image = ?, main_images = ?, features = ?, details = ?, tags = ?, rating = ?, likes = ?, is_featured = ?, is_active = ?, display_order = ?
            WHERE slug = ?
        `, [
            templateData[1], templateData[2], templateData[3], templateData[4], templateData[5], templateData[6], templateData[7], templateData[8], templateData[9], templateData[10], templateData[11], templateData[12], templateData[13], templateData[14], templateData[15], templateData[16], templateData[17], templateData[18], templateData[19], templateData[0]
        ]);
        console.log('✅ Đã cập nhật WebsiteTemplate: cheatstore-ipa-store');
    }

    await conn.end();
    console.log('🎉 Hoàn tất gieo dữ liệu CheatStore iPA!');
}

seedCheatStore().catch(err => {
    console.error('❌ Lỗi:', err);
    process.exit(1);
});
