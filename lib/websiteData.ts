// ====================================================================
// Single source of truth for all website template data.
// Used by: Project.tsx (homepage carousel), mau-website/page.tsx (listing),
//          mau-website/[slug]/page.tsx (detail page)
// ====================================================================

export interface WebsiteTemplate {
    slug: string
    title: string
    category: string          // For homepage filter (translation key)
    categoryId: string        // For listing page filter
    categoryLabel: string     // Display label (Vietnamese)
    subcategories: string[]
    price: string
    time: string
    description: string
    demoUrl: string
    image: string             // Primary thumbnail (carousel + listing)
    mainImages: string[]      // Gallery images (detail page)
    features: string[]
    details: { label: string; value: string }[]
    tags: string[]
    rating: number
    likes: number
}

// All website templates with correct, high quality images
export const websiteTemplates: WebsiteTemplate[] = [
    {
        slug: 'source-code-nemark-digital-crm',
        title: 'Mã Nguồn Landing Page Agency Web & Admin CRM 4.0 - Nemark Core',
        category: 'intro',
        categoryId: 'gioi-thieu',
        categoryLabel: 'Agency & Phần Mềm SaaS',
        subcategories: ['Next.js 16', 'React 19', 'Tailwind CSS v4', 'Admin CRM', 'VietQR Auto', 'MySQL'],
        price: '1.990.000 ₫',
        time: 'Bàn giao ngay lập tức',
        description: 'Trọn bộ mã nguồn hoàn chỉnh của Nemark Digital: Nền tảng Next.js 16, React 19, Tailwind CSS v4, MySQL. Tích hợp Kho mẫu website xem trước đa thiết bị PC/Tablet/Mobile, Admin CRM 2 Tab quản trị mẫu web và danh mục thời gian thực, nạp VietQR MBBank tự động, gửi thông báo Telegram tức thì.',
        demoUrl: 'https://nemarkdigital.com',
        image: '/templates/source-code-nemark-digital-crm/hero.jpg',
        mainImages: [
            '/templates/source-code-nemark-digital-crm/hero.jpg',
            '/templates/source-code-nemark-digital-crm/features.jpg',
            '/templates/source-code-nemark-digital-crm/mobile.jpg',
            '/templates/source-code-nemark-digital-crm/full.jpg',
            '/screenshots/06_admin_crm_mau_website.png',
            '/screenshots/07_admin_crm_danh_muc.png'
        ],
        features: [
            'Nền tảng Next.js 16 (App Router) + React 19 + Tailwind CSS v4 tối tân nhất 2026',
            'Kho Mẫu Website với tính năng Xem Trước Đa Thiết Bị (PC, Tablet, Mobile) độc quyền',
            'Bảng Quản Trị Admin CRM 2 Tab: Quản lý Mẫu Website & Danh mục kèm công tắc Bật/Tắt tức thì',
            'Tự động hóa thanh toán VietQR MBBank, Crypto USDT và thông báo Telegram Bot tức thì',
            'Điểm số hiệu năng Google PageSpeed 99/100, chuẩn SEO On-page từ thẻ Meta đến Sitemap'
        ],
        details: [
            { label: 'Công nghệ', value: 'Next.js 16, React 19, Tailwind CSS v4' },
            { label: 'Cơ sở dữ liệu', value: 'MySQL (Đã có sẵn Schema & Seed Data)' },
            { label: 'Bảng quản trị', value: 'Admin CRM 2 Tab chuyên nghiệp' },
            { label: 'Thanh toán', value: 'VietQR MBBank & USDT Crypto Auto' },
            { label: 'Bảo hành', value: 'Bảo hành & Hỗ trợ kỹ thuật trọn đời' }
        ],
        tags: ['Next.js 16', 'React 19', 'Tailwind CSS', 'Admin CRM', 'VietQR', 'Agency Web'],
        rating: 5.0,
        likes: 999
    },
    {
        slug: 'hoanvi-discord-bot-v2',
        title: 'Bot Discord V2 Commercial & Web Portal Master Admin - Hoàn Vị',
        category: 'gaming',
        categoryId: 'gaming',
        categoryLabel: 'Bot Discord & Web Portal',
        subcategories: ['Discord.js v14', 'Anti-Raid', 'Treo Voice 24/7', 'Web Portal Admin', 'Node.js 20'],
        price: '1.390.000 ₫',
        time: 'Bàn giao ngay 30 phút',
        description: 'Bộ sản phẩm thương mại toàn diện Bot Discord V2: Tích hợp bảo vệ máy chủ Anti-Raid đa tầng, Treo Voice 24/7 phát âm thanh TTS tiếng Việt, Web Client Portal cho chủ server và Web Master Admin Dashboard quản lý License Key bản quyền, máy chủ và logs kiểm toán.',
        demoUrl: '/landing/hoanvi-discord-bot-v2',
        image: '/templates/hoanvi-discord-bot-v2/hero.jpg',
        mainImages: [
            '/templates/hoanvi-discord-bot-v2/hero.jpg',
            '/discord_screenshots/07_admin_dashboard_pc.png',
            '/templates/hoanvi-discord-bot-v2/mobile.jpg',
            '/templates/hoanvi-discord-bot-v2/full.jpg',
            '/discord_screenshots/01_client_overview_pc.png',
            '/discord_screenshots/10_admin_licenses_pc.png'
        ],
        features: [
            'Hệ thống Anti-Raid, Anti-Nuke, Anti-Spam & Khóa kênh khẩn cấp bảo vệ máy chủ tuyệt đối',
            'Treo Voice 24/7 trong kênh thoại không bao giờ mất kết nối, phát giọng nói tiếng Việt (.noi TTS)',
            'Web Client Portal: Chủ server tự quản lý Whitelist, Blacklist, Nhà tù & Sao lưu kênh',
            'Master Admin Portal: Quản lý giấy phép bản quyền License Key, cấp phát hạn dùng và theo dõi máy chủ',
            'Tương thích hoàn hảo trên cả PC lẫn Điện thoại di động (100% Mobile Responsive)'
        ],
        details: [
            { label: 'Nền tảng', value: 'Discord.js v14 & Node.js 20+' },
            { label: 'Bảng quản trị', value: 'Web Portal Client & Master Admin' },
            { label: 'Tính năng chính', value: 'Anti-Raid, Treo Voice 24/7, TTS' },
            { label: 'Bản quyền', value: 'Hệ thống License Key thương mại' },
            { label: 'Bảo hành', value: 'Hỗ trợ setup trọn đời' }
        ],
        tags: ['Discord Bot', 'Discord.js', 'Anti-Raid', 'Voice 24/7', 'Web Portal', 'Commercial'],
        rating: 5.0,
        likes: 950
    },
    {
        slug: 'shop-cay-thue-blox-fruit',
        title: 'Web Shop Cày Thuê & Bán Acc Blox Fruit - Hachiware Shop',
        category: 'gaming',
        categoryId: 'gaming',
        categoryLabel: 'Shop Game & Cày Thuê',
        subcategories: ['Blox Fruit', 'Cày Thuê', 'Bán Acc', 'Roblox', 'Laravel 11'],
        price: '1.500.000 ₫',
        time: 'Bàn giao trong 30 phút',
        description: 'Hệ thống Web Shop Cày Thuê & Bán Acc Blox Fruit chuẩn Laravel 11. Tích hợp Full 10 mục cày thuê (98 gói dịch vụ: Leviathan Sea 3, V4, Draco, Beli...), nạp tiền tự động VietQR, bán Trái Rương / Skin độc quyền, Admin Panel 3 phần cho thợ cày.',
        demoUrl: '/landing/shop-cay-thue-blox-fruit',
        image: '/templates/shop-cay-thue-blox-fruit/hero.jpg',
        mainImages: [
            '/templates/shop-cay-thue-blox-fruit/hero.jpg',
            '/templates/shop-cay-thue-blox-fruit/features.jpg',
            '/templates/shop-cay-thue-blox-fruit/mobile.jpg',
            '/templates/shop-cay-thue-blox-fruit/full.jpg',
            '/landing-assets/hachiware/trai_ruong_banner.png',
            '/landing-assets/hachiware/cay_thue.png'
        ],
        features: [
            'Full 10 Mục Cày Thuê với 98 Gói Dịch Vụ có sẵn (Leviathan Sea 3, Thức tỉnh V4, Tộc Draco...)',
            'Admin Panel Phân Chia 3 Phần Độc Quyền: Đơn Chờ Xử Lý, Đơn Đang Cày, Đơn Hoàn Thành kèm nút Copy 1-Click User/Pass/2FA',
            'Hệ thống Bán Acc & Bán Trái Rương / Skin Blox Fruit độc quyền',
            'Nạp tiền tự động 24/7 qua VietQR & Thẻ cào (10-30s tiền vào ví)',
            'Giao diện Neon Gaming 60fps mượt mà, Banner Swiper, Responsive 100% Mobile & PC'
        ],
        details: [
            { label: 'Nền tảng', value: 'Laravel 11 & MySQL' },
            { label: 'Dịch vụ có sẵn', value: '10 mục - 98 gói cày thuê' },
            { label: 'Tự động hóa', value: 'Nạp VietQR & Thẻ cào tự động' },
            { label: 'Tải Source', value: 'MediaFire / Google Drive' },
            { label: 'Bảo hành', value: 'Bảo hành & Hỗ trợ setup trọn đời' }
        ],
        tags: ['Laravel 11', 'Blox Fruit', 'Cày Thuê', 'VietQR', 'Shop Game', 'Roblox'],
        rating: 5.0,
        likes: 999
    },
    {
        slug: 'cheatstore-ipa-store',
        title: 'Web Shop Bán Key & Cài Đặt File iPA iOS - CheatStore',
        category: 'gaming',
        categoryId: 'gaming',
        categoryLabel: 'Shop Game & Cài Đặt iPA',
        subcategories: ['Bán Key Hack', 'Cài iPA iOS', 'Liên Quân', 'VietQR', 'Gạch Thẻ 1S', 'Laravel'],
        price: '1.490.000 ₫',
        time: 'Bàn giao trong 30 phút',
        description: 'Hệ thống Web Shop Tự Động Bán Key Game & Cài Đặt File iPA iOS (Liên Quân, PUBG...). Tích hợp Direct Install iPA không cần PC, kho Key tự động theo ngày/tuần/tháng, nạp VietQR MBBank & Gạch Thẻ 1S, phân quyền CTV/Seller giá sỉ.',
        demoUrl: '/landing/cheatstore-ipa',
        image: '/templates/cheatstore-ipa-store/hero.jpg',
        mainImages: [
            '/templates/cheatstore-ipa-store/hero.jpg',
            '/templates/cheatstore-ipa-store/features.jpg',
            '/templates/cheatstore-ipa-store/mobile.jpg',
            '/templates/cheatstore-ipa-store/full.jpg',
            '/landing-assets/cheatstore/deposit_ui_screenshot.png'
        ],
        features: [
            'Cài đặt trực tiếp file iPA iOS (Direct Install) không cần máy tính PC',
            'Hệ thống bán Key tự động theo gói biến thể: 1 ngày, 7 ngày, 30 ngày, Vĩnh viễn',
            'Tự động nạp tiền VietQR MBBank & Gạch Thẻ 1S Callback trong 10-30 giây',
            'Phân quyền Cộng tác viên / Đại lý / Seller với cơ chế Giá Sỉ & Chiết khấu riêng',
            'Quản lý kho Key hàng loạt (Import TXT / CSV), Live Activity đơn hàng realtime'
        ],
        details: [
            { label: 'Nền tảng', value: 'Laravel & MySQL' },
            { label: 'Cài đặt iPA', value: 'Direct Install iOS không cần PC' },
            { label: 'Tự động hóa', value: 'Auto VietQR & Gạch Thẻ 1S 24/7' },
            { label: 'Đại lý', value: 'Phân quyền CTV / Seller giá sỉ' },
            { label: 'Tải Source', value: 'MediaFire / Google Drive' }
        ],
        tags: ['Laravel', 'CheatStore', 'iPA iOS', 'Bán Key', 'VietQR', 'Liên Quân'],
        rating: 5.0,
        likes: 888
    },
    {
        slug: 'website-my-pham-cao-cap',
        title: 'Website Mỹ Phẩm Hàn Quốc - GC Nature',
        category: 'selling',
        categoryId: 'my-pham',
        categoryLabel: 'Mỹ phẩm',
        subcategories: ['Thời trang', 'Bán hàng', 'Mỹ phẩm', 'Hàn Quốc'],
        price: 'Liên hệ',
        time: '3-5 ngày (Tùy thuộc)',
        description: 'Dự án website thương mại điện tử mỹ phẩm & chăm sóc sắc đẹp nhập khẩu Hàn Quốc chính hãng - GC Nature (gcnature.com.vn). Tích hợp chương trình Flashsale, săn voucher, đa danh mục, giỏ hàng chuẩn SEO và giao diện K-Beauty hiện đại.',
        demoUrl: '/mau-website/website-my-pham-cao-cap',
        image: '/templates/website-my-pham-cao-cap/hero.jpg',
        mainImages: [
            '/templates/website-my-pham-cao-cap/hero.jpg',
            '/templates/website-my-pham-cao-cap/features.jpg',
            '/templates/website-my-pham-cao-cap/mobile.jpg',
            '/templates/website-my-pham-cao-cap/full.jpg',
        ],
        features: [
            'Thiết kế E-commerce chuẩn K-Beauty nhập khẩu Hàn Quốc',
            'Tích hợp Flashsale, săn voucher giảm 23% toàn shop',
            'Danh mục sản phẩm đa tầng (Dưỡng da, Tóc, Body, Makeup, Set quà)',
            'Tối ưu SEO On-page & tốc độ tải trang 99/100',
        ],
        details: [
            { label: 'Khách hàng', value: 'GC Nature Vietnam (gcnature.com.vn)' },
            { label: 'Ngành hàng', value: 'Mỹ phẩm & Chăm sóc sắc đẹp nhập khẩu Hàn Quốc' },
            { label: 'Tính năng', value: 'Flashsale, Đa danh mục, Giỏ hàng, Review KOLs, Đa ngôn ngữ' },
            { label: 'Bảo hành', value: 'Bảo hành & Hỗ trợ vận hành trọn đời' },
        ],
        tags: ['E-commerce', 'Cosmetics', 'Korean Beauty', 'Flashsale'],
        rating: 4.9,
        likes: 248,
    },
    {
        slug: 'website-trang-suc-cao-cap',
        title: 'Website Trang Sức Cao Cấp',
        category: 'selling',
        categoryId: 'thoi-trang',
        categoryLabel: 'Thời trang',
        subcategories: ['Thời trang', 'Luxury'],
        price: 'Liên hệ',
        time: '5-7 ngày',
        description: 'Mẫu website trang sức cao cấp với thiết kế sang trọng, tinh tế. Tông màu đen - vàng gold tạo cảm giác luxury. Phù hợp cho các thương hiệu trang sức, kim hoàn, đá quý.',
        demoUrl: '/mau-website/website-trang-suc-cao-cap',
        image: '/templates/website-trang-suc-cao-cap/hero.jpg',
        mainImages: [
            '/templates/website-trang-suc-cao-cap/hero.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com (trị giá 340.000 đ)',
            'Tặng Hosting 4 GB (trị giá 2.980.000 đ)',
            'Thiết kế Luxury cao cấp',
        ],
        details: [
            { label: 'Thiết kế', value: 'Luxury, Responsive' },
            { label: 'Tính năng', value: 'Catalog sản phẩm, Đặt hàng online' },
            { label: 'SEO', value: 'Tối ưu SEO hoàn toàn' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Luxury', 'Responsive', 'SEO'],
        rating: 4.9,
        likes: 203,
    },
    {
        slug: 'website-ban-bong-the-thao',
        title: 'Website Bán Bóng Thể Thao',
        category: 'selling',
        categoryId: 'ban-hang',
        categoryLabel: 'Bán hàng',
        subcategories: ['Thể thao', 'Bán hàng'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website bán đồ thể thao với thiết kế năng động, trẻ trung. Tích hợp đầy đủ tính năng e-commerce, hiển thị sản phẩm theo danh mục thể thao.',
        demoUrl: '/mau-website/website-ban-bong-the-thao',
        image: '/templates/website-ban-bong-the-thao/hero.jpg',
        mainImages: [
            '/templates/website-ban-bong-the-thao/hero.jpg',
            '/templates/website-ban-bong-the-thao/features.jpg',
            '/templates/website-ban-bong-the-thao/mobile.jpg',
            '/templates/website-ban-bong-the-thao/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thiết kế thể thao, năng động',
        ],
        details: [
            { label: 'Thiết kế', value: 'Sport, Mobile First' },
            { label: 'Tính năng', value: 'E-commerce, Giỏ hàng' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Sport', 'E-commerce', 'Mobile First'],
        rating: 4.5,
        likes: 89,
    },
    {
        slug: 'website-ban-may-pha-ca-phe',
        title: 'Website Bán Máy Pha Cà Phê',
        category: 'selling',
        categoryId: 'ban-hang',
        categoryLabel: 'Bán hàng',
        subcategories: ['Bán hàng', 'Đồ gia dụng'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website bán máy pha cà phê với thiết kế hiện đại, ấm cúng. Tích hợp đầy đủ tính năng e-commerce, so sánh sản phẩm.',
        demoUrl: '/mau-website/website-ban-may-pha-ca-phe',
        image: '/templates/website-ban-may-pha-ca-phe/hero.jpg',
        mainImages: [
            '/templates/website-ban-may-pha-ca-phe/hero.jpg',
            '/templates/website-ban-may-pha-ca-phe/features.jpg',
            '/templates/website-ban-may-pha-ca-phe/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thiết kế ấm cúng, chuyên nghiệp',
        ],
        details: [
            { label: 'Thiết kế', value: 'Modern, Warm' },
            { label: 'Tính năng', value: 'E-commerce, Giỏ hàng, So sánh sản phẩm' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Coffee', 'E-commerce', 'Responsive'],
        rating: 4.6,
        likes: 78,
    },
    {
        slug: 'website-khoa-cua-thong-minh',
        title: 'Website Khóa Cửa Thông Minh',
        category: 'selling',
        categoryId: 'ban-hang',
        categoryLabel: 'Bán hàng',
        subcategories: ['Smart Home', 'Công nghệ'],
        price: 'Liên hệ',
        time: '5-7 ngày',
        description: 'Mẫu website khóa cửa thông minh với thiết kế hiện đại, công nghệ cao. Phù hợp cho các sản phẩm smart home, IoT.',
        demoUrl: '/mau-website/website-khoa-cua-thong-minh',
        image: '/templates/website-khoa-cua-thong-minh/hero.jpg',
        mainImages: [
            '/templates/website-khoa-cua-thong-minh/hero.jpg',
            '/templates/website-khoa-cua-thong-minh/features.jpg',
            '/templates/website-khoa-cua-thong-minh/mobile.jpg',
            '/templates/website-khoa-cua-thong-minh/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thiết kế công nghệ cao',
        ],
        details: [
            { label: 'Thiết kế', value: 'Modern, Tech' },
            { label: 'Tính năng', value: 'Product showcase, Contact form' },
            { label: 'SEO', value: 'Tối ưu SEO' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Smart Home', 'Modern', 'SEO'],
        rating: 4.7,
        likes: 134,
    },
    {
        slug: 'website-thoi-trang-nu',
        title: 'Website Thời Trang Nữ',
        category: 'selling',
        categoryId: 'thoi-trang',
        categoryLabel: 'Thời trang',
        subcategories: ['Thời trang', 'Nữ', 'E-commerce'],
        price: 'Liên hệ',
        time: '5-7 ngày',
        description: 'Mẫu website thời trang nữ cao cấp với thiết kế thanh lịch, tông màu hồng pastel sang trọng. Bộ sưu tập Xuân-Hè 2024, tích hợp Flash Sale, giỏ hàng và thanh toán online.',
        demoUrl: '/mau-website/website-thoi-trang-nu',
        image: '/templates/website-thoi-trang-nu/hero.jpg',
        mainImages: [
            '/templates/website-thoi-trang-nu/hero.jpg',
            '/templates/website-thoi-trang-nu/features.jpg',
            '/templates/website-thoi-trang-nu/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thiết kế thanh lịch, nữ tính',
        ],
        details: [
            { label: 'Thiết kế', value: 'Elegant, Fashion' },
            { label: 'Tính năng', value: 'E-commerce, Bộ lọc sản phẩm, Wishlist' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Fashion', 'Elegant', 'E-commerce'],
        rating: 4.8,
        likes: 245,
    },
    {
        slug: 'website-sim-so-dep',
        title: 'Website Cho Thuê - Mua Bán Sim Số Đẹp',
        category: 'selling',
        categoryId: 'ban-hang',
        categoryLabel: 'Bán hàng',
        subcategories: ['Bán hàng', 'Viễn thông'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website mua bán sim số đẹp phong thủy cao cấp với thiết kế đẳng cấp doanh nhân. Tích hợp bộ lọc sim thông minh, tìm kiếm đầu số, phong thủy hợp mệnh và hỗ trợ trả góp 0%.',
        demoUrl: '/mau-website/website-sim-so-dep',
        image: '/templates/website-sim-so-dep/hero.jpg',
        mainImages: [
            '/templates/website-sim-so-dep/hero.jpg',
            '/templates/website-sim-so-dep/features.jpg',
            '/templates/website-sim-so-dep/mobile.jpg',
            '/templates/website-sim-so-dep/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Tích hợp bộ lọc sim thông minh',
        ],
        details: [
            { label: 'Thiết kế', value: 'Luxury, Obsidian & Gold, Responsive' },
            { label: 'Tính năng', value: 'Bộ lọc sim, Tìm kiếm phong thủy, Trả góp 0%, Đăng ký chính chủ' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Telecom', 'Luxury', 'E-commerce', 'Search'],
        rating: 4.9,
        likes: 185,
    },
    {
        slug: 'website-thiet-bi-thang-may',
        title: 'Website Thiết Bị Thang Máy',
        category: 'intro',
        categoryId: 'gioi-thieu',
        categoryLabel: 'Giới thiệu',
        subcategories: ['Công nghiệp', 'Thiết bị'],
        price: 'Liên hệ',
        time: '5-7 ngày',
        description: 'Mẫu website thiết bị thang máy chuyên nghiệp với thiết kế corporate. Tích hợp catalog sản phẩm, chứng nhận ISO, CE, EN 81. Phù hợp cho các công ty kinh doanh thiết bị công nghiệp.',
        demoUrl: '/mau-website/website-thiet-bi-thang-may',
        image: '/templates/website-thiet-bi-thang-may/hero.jpg',
        mainImages: [
            '/templates/website-thiet-bi-thang-may/hero.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thiết kế chuyên nghiệp, uy tín',
        ],
        details: [
            { label: 'Thiết kế', value: 'Professional, Corporate' },
            { label: 'Tính năng', value: 'Catalog sản phẩm, Báo giá online' },
            { label: 'SEO', value: 'Tối ưu SEO' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Corporate', 'Professional', 'Responsive'],
        rating: 4.6,
        likes: 78,
    },
    {
        slug: 'website-khoa-hoc-taro',
        title: 'Website Khóa Học Tarot',
        category: 'education',
        categoryId: 'giao-duc',
        categoryLabel: 'Giáo dục',
        subcategories: ['Giáo dục', 'Khóa học', 'Tarot'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website khóa học Tarot MasterClass chuyên sâu với thiết kế huyền bí, tông màu tím hoàng gia và vàng gold sang trọng. Tích hợp trải bài tương tác, lộ trình 78 lá bài, quản lý học viên và thanh toán online.',
        demoUrl: '/mau-website/website-khoa-hoc-taro',
        image: '/templates/website-khoa-hoc-taro/hero.jpg',
        mainImages: [
            '/templates/website-khoa-hoc-taro/hero.jpg',
            '/templates/website-khoa-hoc-taro/features.jpg',
            '/templates/website-khoa-hoc-taro/mobile.jpg',
            '/templates/website-khoa-hoc-taro/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thiết kế chuyên biệt cho giáo dục & đào tạo',
        ],
        details: [
            { label: 'Thiết kế', value: 'Mystic, MasterClass, Modern' },
            { label: 'Tính năng', value: 'Trải bài tương tác, Quản lý khóa học, Đăng ký online, Thanh toán' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Education', 'Course', 'Tarot', 'MasterClass'],
        rating: 4.9,
        likes: 198,
    },
    {
        slug: 'website-tieng-anh-ielts',
        title: 'Website Luyện Thi IELTS & Tiếng Anh',
        category: 'education',
        categoryId: 'giao-duc',
        categoryLabel: 'Giáo dục',
        subcategories: ['Giáo dục', 'Tiếng Anh', 'IELTS', 'Khóa học'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website học viện tiếng Anh & luyện thi IELTS chuẩn Cambridge phong cách EdTech US hiện đại. Tích hợp phòng luyện thi ảo AI Speaking & Writing, tính điểm tự động, lịch khai giảng và quản lý học viên bài bản.',
        demoUrl: '/mau-website/website-tieng-anh-ielts',
        image: '/templates/website-tieng-anh-ielts/hero.jpg',
        mainImages: [
            '/templates/website-tieng-anh-ielts/hero.jpg',
            '/templates/website-tieng-anh-ielts/features.jpg',
            '/templates/website-tieng-anh-ielts/mobile.jpg',
            '/templates/website-tieng-anh-ielts/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Hệ thống thi thử AI & đăng ký học online',
        ],
        details: [
            { label: 'Thiết kế', value: 'EdTech, Modern US Style, Clean' },
            { label: 'Tính năng', value: 'Phòng thi ảo AI, Đăng ký khóa học, Quản lý học viên, Chấm điểm trực tuyến' },
            { label: 'SEO', value: 'Tối ưu SEO On-page top Google' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Education', 'IELTS', 'English', 'EdTech', 'AI'],
        rating: 5.0,
        likes: 245,
    },
    {
        slug: 'website-tieng-trung-hsk',
        title: 'Website Học Tiếng Trung HSK & Thương Mại',
        category: 'education',
        categoryId: 'giao-duc',
        categoryLabel: 'Giáo dục',
        subcategories: ['Giáo dục', 'Tiếng Trung', 'HSK', 'Thương Mại'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website trung tâm Hoa ngữ chuyên luyện thi HSK 1-6 và tiếng Trung thương mại, nhập hàng Taobao/1688 chuẩn EdTech quốc tế. Tích hợp thư viện bộ thủ, video bài giảng, đàm phán xưởng và đăng ký học thử.',
        demoUrl: '/mau-website/website-tieng-trung-hsk',
        image: '/templates/website-tieng-trung-hsk/hero.jpg',
        mainImages: [
            '/templates/website-tieng-trung-hsk/hero.jpg',
            '/templates/website-tieng-trung-hsk/features.jpg',
            '/templates/website-tieng-trung-hsk/mobile.jpg',
            '/templates/website-tieng-trung-hsk/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thư viện 214 bộ thủ & mẫu câu đàm phán 1688',
        ],
        details: [
            { label: 'Thiết kế', value: 'Modern EdTech, Asian Modern Touch' },
            { label: 'Tính năng', value: 'Luyện thi HSK 3.0, Khóa học 1688, Đăng ký học trực tuyến, Ebook' },
            { label: 'SEO', value: 'Tối ưu SEO On-page chuẩn SEO' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Education', 'Chinese', 'HSK', '1688 Trade'],
        rating: 4.9,
        likes: 210,
    },
    {
        slug: 'website-tieng-han-topik',
        title: 'Website Học Tiếng Hàn TOPIK & Du Học',
        category: 'education',
        categoryId: 'giao-duc',
        categoryLabel: 'Giáo dục',
        subcategories: ['Giáo dục', 'Tiếng Hàn', 'TOPIK', 'Du học'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website trung tâm tiếng Hàn & du học Hàn Quốc chuẩn giáo trình SNU. Giao diện K-Wave trẻ trung, tích hợp hệ thống test trình độ Hangeul/TOPIK, tư vấn học bổng du học và lịch khai giảng.',
        demoUrl: '/mau-website/website-tieng-han-topik',
        image: '/templates/website-tieng-han-topik/hero.jpg',
        mainImages: [
            '/templates/website-tieng-han-topik/hero.jpg',
            '/templates/website-tieng-han-topik/features.jpg',
            '/templates/website-tieng-han-topik/mobile.jpg',
            '/templates/website-tieng-han-topik/full.jpg',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Hệ thống test trình độ & tư vấn du học 1-1',
        ],
        details: [
            { label: 'Thiết kế', value: 'K-Wave, Youthful, Modern' },
            { label: 'Tính năng', value: 'Test trình độ, Đăng ký khóa học, Tư vấn du học' },
            { label: 'SEO', value: 'Tối ưu SEO On-page hoàn hảo' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Education', 'Korean', 'TOPIK', 'Study Abroad'],
        rating: 4.8,
        likes: 135,
    },
]

// Build database lookup by slug for detail pages
export const websiteDatabase: Record<string, WebsiteTemplate> = Object.fromEntries(
    websiteTemplates.map(t => [t.slug, t])
)

// Default template for any slug not found in database
export const defaultTemplate: Omit<WebsiteTemplate, 'slug'> = {
    title: 'Mẫu Website',
    category: 'selling',
    categoryId: 'ban-hang',
    categoryLabel: 'Bán hàng',
    subcategories: ['Bán hàng'],
    price: 'Liên hệ',
    time: '3-5 ngày',
    description: 'Mẫu website chuyên nghiệp với thiết kế hiện đại, tối ưu SEO và responsive.',
    demoUrl: '/mau-website',
    image: '/projects/fashion-full.png',
    mainImages: [
        '/projects/fashion-full.png',
        '/projects/fashion-hero.png',
    ],
    features: [
        'Tặng tên miền quốc tế .com',
        'Tặng Hosting 4 GB',
        'Hỗ trợ kỹ thuật trọn đời',
    ],
    details: [
        { label: 'Thiết kế', value: 'Responsive, Mobile First' },
        { label: 'Tính năng', value: 'Đầy đủ tính năng cơ bản' },
        { label: 'SEO', value: 'Tối ưu SEO On-page' },
        { label: 'Bảo hành', value: 'Trọn đời' },
    ],
    tags: ['Responsive', 'SEO', 'Modern'],
    rating: 4.5,
    likes: 50,
}

// Listing page categories with correct counts
export const listingCategories = [
    { id: 'all', name: 'Tất cả', count: websiteTemplates.length },
    { id: 'gaming', name: 'Shop Game & Cày Thuê', count: websiteTemplates.filter(w => w.categoryId === 'gaming').length },
    { id: 'ban-hang', name: 'Bán hàng', count: websiteTemplates.filter(w => w.categoryId === 'ban-hang').length },
    { id: 'thoi-trang', name: 'Thời trang', count: websiteTemplates.filter(w => w.categoryId === 'thoi-trang').length },
    { id: 'my-pham', name: 'Mỹ phẩm', count: websiteTemplates.filter(w => w.categoryId === 'my-pham').length },
    { id: 'giao-duc', name: 'Giáo dục', count: websiteTemplates.filter(w => w.categoryId === 'giao-duc').length },
    { id: 'gioi-thieu', name: 'Giới thiệu', count: websiteTemplates.filter(w => w.categoryId === 'gioi-thieu').length },
]
