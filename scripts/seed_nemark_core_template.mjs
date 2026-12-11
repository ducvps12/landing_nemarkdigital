import mysql from 'mysql2/promise';

async function seedNemarkCoreTemplate() {
    console.log('🚀 Bắt đầu thêm Mẫu Website Mã Nguồn Nemark Core vào DB...');

    const conn = await mysql.createConnection({
        host: process.env.MYSQL_HOST || '163.61.110.181',
        user: process.env.MYSQL_USER || 'landingnemark',
        password: process.env.MYSQL_PASSWORD || 'landingnemark',
        database: process.env.MYSQL_DATABASE || 'landingnemark'
    });

    const templateData = [
        'source-code-nemark-digital-crm',
        'Mã Nguồn Landing Page Agency Web & Admin CRM 4.0 - Nemark Core',
        'intro',
        'gioi-thieu',
        'Agency & Phần Mềm SaaS',
        JSON.stringify(['Next.js 16', 'React 19', 'Tailwind CSS v4', 'Admin CRM', 'VietQR Auto', 'MySQL']),
        '1.990.000 ₫',
        'Bàn giao ngay lập tức',
        'Trọn bộ mã nguồn hoàn chỉnh của Nemark Digital: Nền tảng Next.js 16, React 19, Tailwind CSS v4, MySQL. Tích hợp Kho mẫu website xem trước đa thiết bị PC/Tablet/Mobile, Admin CRM 2 Tab quản trị mẫu web và danh mục thời gian thực, nạp VietQR MBBank tự động, gửi thông báo Telegram tức thì.',
        'https://nemarkdigital.com',
        '/screenshots/01_trang_chu_hero.png',
        JSON.stringify([
            '/screenshots/01_trang_chu_hero.png',
            '/screenshots/02_trang_chu_du_an_tieu_bieu.png',
            '/screenshots/03_kho_mau_website.png',
            '/screenshots/04_chi_tiet_mau_website.png',
            '/screenshots/06_admin_crm_mau_website.png',
            '/screenshots/07_admin_crm_danh_muc.png'
        ]),
        JSON.stringify([
            'Nền tảng Next.js 16 (App Router) + React 19 + Tailwind CSS v4 tối tân nhất 2026',
            'Kho Mẫu Website với tính năng Xem Trước Đa Thiết Bị (PC, Tablet, Mobile) độc quyền',
            'Bảng Quản Trị Admin CRM 2 Tab: Quản lý Mẫu Website & Danh mục kèm công tắc Bật/Tắt tức thì',
            'Tự động hóa thanh toán VietQR MBBank, Crypto USDT và thông báo Telegram Bot tức thì',
            'Điểm số hiệu năng Google PageSpeed 99/100, chuẩn SEO On-page từ thẻ Meta đến Sitemap'
        ]),
        JSON.stringify([
            { label: 'Công nghệ', value: 'Next.js 16, React 19, Tailwind CSS v4' },
            { label: 'Cơ sở dữ liệu', value: 'MySQL (Đã có sẵn Schema & Seed Data)' },
            { label: 'Bảng quản trị', value: 'Admin CRM 2 Tab chuyên nghiệp' },
            { label: 'Thanh toán', value: 'VietQR MBBank & USDT Crypto Auto' },
            { label: 'Bảo hành', value: 'Bảo hành & Hỗ trợ kỹ thuật trọn đời' }
        ]),
        JSON.stringify(['Next.js 16', 'React 19', 'Tailwind CSS', 'Admin CRM', 'VietQR', 'Agency Web']),
        5.0,
        999,
        1, // is_featured
        1, // is_active
        0  // display_order (first position)
    ];

    const [existing] = await conn.execute('SELECT id FROM WebsiteTemplates WHERE slug = ?', ['source-code-nemark-digital-crm']);

    if (existing.length === 0) {
        await conn.execute(`
            INSERT INTO WebsiteTemplates 
            (slug, title, category, category_id, category_label, subcategories, price, time, description, demo_url, image, main_images, features, details, tags, rating, likes, is_featured, is_active, display_order)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, templateData);
        console.log('✅ Đã thêm mới WebsiteTemplate: source-code-nemark-digital-crm');
    } else {
        await conn.execute(`
            UPDATE WebsiteTemplates SET
            title = ?, category = ?, category_id = ?, category_label = ?, subcategories = ?, price = ?, time = ?, description = ?, demo_url = ?, image = ?, main_images = ?, features = ?, details = ?, tags = ?, rating = ?, likes = ?, is_featured = ?, is_active = ?, display_order = ?
            WHERE slug = ?
        `, [
            templateData[1], templateData[2], templateData[3], templateData[4], templateData[5], templateData[6], templateData[7], templateData[8], templateData[9], templateData[10], templateData[11], templateData[12], templateData[13], templateData[14], templateData[15], templateData[16], templateData[17], templateData[18], templateData[19], templateData[0]
        ]);
        console.log('✅ Đã cập nhật WebsiteTemplate: source-code-nemark-digital-crm');
    }

    await conn.end();
    console.log('🎉 Hoàn tất gieo dữ liệu Mã Nguồn Nemark Core!');
}

seedNemarkCoreTemplate().catch(err => {
    console.error('❌ Lỗi:', err);
    process.exit(1);
});
