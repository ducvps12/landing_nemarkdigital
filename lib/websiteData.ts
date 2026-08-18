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

// All 9 website templates with correct, unique images
export const websiteTemplates: WebsiteTemplate[] = [
    {
        slug: 'website-my-pham-cao-cap',
        title: 'Website Mỹ Phẩm Cao Cấp',
        category: 'selling',
        categoryId: 'my-pham',
        categoryLabel: 'Mỹ phẩm',
        subcategories: ['Thời trang', 'Bán hàng', 'Mỹ phẩm'],
        price: 'Liên hệ',
        time: '3-5 ngày (Tùy thuộc)',
        description: 'Mẫu website bán mỹ phẩm cao cấp với thiết kế sang trọng, hiện đại. Tích hợp đầy đủ tính năng thương mại điện tử, giỏ hàng, thanh toán online. Giao diện tối giản, tông màu kem nhẹ nhàng phù hợp cho thương hiệu mỹ phẩm cao cấp.',
        demoUrl: 'https://sonatural.k-tech.net.vn',
        image: 'https://k-tech.net.vn/wp-content/uploads/2024/12/sonatural.png',
        mainImages: [
            '/projects/mockup-my-pham.png',
            'https://k-tech.net.vn/wp-content/uploads/2024/12/sonatural.png',
        ],
        features: [
            'Tặng tên miền quốc tế .com (trị giá 340.000 đ)',
            'Tặng Hosting 4 GB (trị giá 2.980.000 đ)',
            'Tặng gói tin nhắn viết (trị giá 500.000 đ)',
        ],
        details: [
            { label: 'Thiết kế', value: 'Responsive, Mobile First' },
            { label: 'Tính năng', value: 'Giỏ hàng, Thanh toán online, Quản lý đơn hàng' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Responsive', 'E-commerce', 'SEO'],
        rating: 4.8,
        likes: 156,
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
        demoUrl: 'https://k-tech.net.vn',
        image: 'https://k-tech.net.vn/wp-content/uploads/2025/02/website-trang-suc-517x2048.png',
        mainImages: [
            '/projects/mockup-trang-suc.png',
            'https://k-tech.net.vn/wp-content/uploads/2025/02/website-trang-suc-517x2048.png',
            '/projects/jewelry.png',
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
        demoUrl: 'https://k-tech.net.vn',
        image: 'https://k-tech.net.vn/wp-content/uploads/2025/11/website-ban-bong-the-thao-scaled.png',
        mainImages: [
            'https://k-tech.net.vn/wp-content/uploads/2025/11/website-ban-bong-the-thao-scaled.png',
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
        demoUrl: 'https://k-tech.net.vn',
        image: '/projects/website-ban-may-pha-ca-phe.png',
        mainImages: [
            '/projects/website-ban-may-pha-ca-phe.png',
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
        demoUrl: 'https://k-tech.net.vn',
        image: 'https://k-tech.net.vn/wp-content/uploads/2025/12/website-khoa-cua-thong-minh-scaled.png',
        mainImages: [
            'https://k-tech.net.vn/wp-content/uploads/2025/12/website-khoa-cua-thong-minh-scaled.png',
            '/projects/smartlock.png',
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
        demoUrl: 'https://k-tech.net.vn',
        image: '/projects/fashion-hero.png',
        mainImages: [
            '/projects/fashion-hero.png',
            '/projects/fashion-detail.png',
            '/projects/fashion-full.png',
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
        description: 'Mẫu website mua bán sim số đẹp với thiết kế chuyên nghiệp, dễ tìm kiếm. Tích hợp bộ lọc sim thông minh.',
        demoUrl: 'https://k-tech.net.vn',
        image: '/projects/sim-so-dep.png',
        mainImages: [
            '/projects/sim-so-dep.png',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Tích hợp bộ lọc sim thông minh',
        ],
        details: [
            { label: 'Thiết kế', value: 'Modern, Clean' },
            { label: 'Tính năng', value: 'Bộ lọc sim, Tìm kiếm nâng cao, Thanh toán online' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Telecom', 'E-commerce', 'Search'],
        rating: 4.4,
        likes: 67,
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
        demoUrl: 'https://k-tech.net.vn',
        image: '/projects/thiet-bi-thang-may.png',
        mainImages: [
            '/projects/thiet-bi-thang-may.png',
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
        title: 'Website Khóa Học Taro',
        category: 'education',
        categoryId: 'giao-duc',
        categoryLabel: 'Giáo dục',
        subcategories: ['Giáo dục', 'Khóa học'],
        price: 'Liên hệ',
        time: '3-5 ngày',
        description: 'Mẫu website khóa học Taro với thiết kế huyền bí, tông màu tím đậm sang trọng. Tích hợp hệ thống đăng ký khóa học online, thanh toán, và đánh giá học viên.',
        demoUrl: 'https://k-tech.net.vn',
        image: '/projects/mockup-taro.png',
        mainImages: [
            '/projects/khoa-hoc-taro.png',
            '/projects/tarot.png',
        ],
        features: [
            'Tặng tên miền quốc tế .com',
            'Tặng Hosting 4 GB',
            'Thiết kế chuyên biệt cho giáo dục',
        ],
        details: [
            { label: 'Thiết kế', value: 'Education, Modern' },
            { label: 'Tính năng', value: 'Quản lý khóa học, Đăng ký online, Thanh toán' },
            { label: 'SEO', value: 'Tối ưu SEO On-page' },
            { label: 'Bảo hành', value: 'Trọn đời' },
        ],
        tags: ['Education', 'Course', 'Modern'],
        rating: 4.5,
        likes: 92,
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
    demoUrl: 'https://k-tech.net.vn',
    image: 'https://k-tech.net.vn/wp-content/uploads/2024/12/sonatural.png',
    mainImages: [
        'https://k-tech.net.vn/wp-content/uploads/2024/12/sonatural.png',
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
    { id: 'ban-hang', name: 'Bán hàng', count: websiteTemplates.filter(w => w.categoryId === 'ban-hang').length },
    { id: 'thoi-trang', name: 'Thời trang', count: websiteTemplates.filter(w => w.categoryId === 'thoi-trang').length },
    { id: 'my-pham', name: 'Mỹ phẩm', count: websiteTemplates.filter(w => w.categoryId === 'my-pham').length },
    { id: 'giao-duc', name: 'Giáo dục', count: websiteTemplates.filter(w => w.categoryId === 'giao-duc').length },
    { id: 'gioi-thieu', name: 'Giới thiệu', count: websiteTemplates.filter(w => w.categoryId === 'gioi-thieu').length },
]
