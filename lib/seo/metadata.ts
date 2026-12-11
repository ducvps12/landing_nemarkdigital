import type { Metadata } from 'next'

export const SITE_URL = 'https://nemarkdigital.com'

/**
 * Only emit /en in hreflang & sitemap index for routes whose entire body copy
 * is genuinely localized into English so Google never flags language mismatch.
 */
export const TRANSLATED_EN_PATHS = new Set<string>([
    '',
    '/about',
    '/projects',
    '/mau-website',
    '/dich-vu/thiet-ke-website',
    '/services/seo',
    '/services/proxy',
])

export interface SeoEntry {
    path: string
    viTitle: string
    enTitle: string
    viDescription: string
    enDescription: string
    keywords: string[]
    enKeywords?: string[]
    image?: string
}

export const ROUTE_SEO: Record<string, SeoEntry> = {
    home: {
        path: '',
        viTitle: 'Nemark - Thiết Kế Website Chuẩn SEO, App Mobile & Giải Pháp Số',
        enTitle: 'Nemark Digital Solutions - Custom Web Design, Apps & Full Source Systems',
        viDescription:
            'Nemark thiết kế website chuẩn UX/UI, tốc độ cao, ứng dụng di động, hệ thống CRM, kho giao diện đa ngành và dịch vụ SEO tổng thể cho doanh nghiệp.',
        enDescription:
            'Nemark builds high-converting UX/UI websites, mobile apps, CRM portals, ready-to-launch templates, and full-stack SEO growth systems for global businesses.',
        keywords: ['thiết kế website', 'làm web chuẩn seo', 'thiết kế app mobile', 'mẫu website đẹp', 'nemark'],
        enKeywords: ['custom web design agency', 'next.js web development', 'mobile app development', 'website templates', 'nemark digital solutions'],
    },
    about: {
        path: '/about',
        viTitle: 'Về Nemark Digital Solutions - Đội Ngũ & Năng Lực Triển Khai',
        enTitle: 'About Nemark Digital Solutions - Engineering & Digital Agency',
        viDescription:
            'Tìm hiểu hành trình 6+ năm của Nemark đồng hành cùng 16,868+ khách hàng và 860+ hệ thống website, ứng dụng di động & giải pháp chuyển đổi số.',
        enDescription:
            'Discover Nemark Digital Solutions: 6+ years helping 16,868+ global clients deploy 860+ high-converting websites, apps, and digital platforms.',
        keywords: ['về nemark', 'công ty thiết kế website', 'agency công nghệ', 'nemark digital solutions'],
        enKeywords: ['about nemark digital', 'software development agency vietnam', 'offshore web development team', 'digital agency'],
    },
    careers: {
        path: '/careers',
        viTitle: 'Tuyển Dụng IT, UI/UX Designer & Digital Marketing',
        enTitle: 'Careers - Join Nemark Engineering & Design Team',
        viDescription:
            'Cơ hội nghề nghiệp tại Nemark dành cho Lập trình viên Next.js, Laravel, UI/UX Designer và Chuyên viên SEO. Môi trường trẻ trung, đãi ngộ hấp dẫn.',
        enDescription:
            'Explore open positions for Full-stack Developers, UI/UX Designers, and SEO Specialists at Nemark Digital Solutions.',
        keywords: ['tuyển dụng it', 'tuyển dụng nextjs', 'tuyển dụng ui ux', 'việc làm nemark'],
    },
    projects: {
        path: '/projects',
        viTitle: 'Dự Án Tiêu Biểu & Case Study Thực Tế Đã Triển Khai',
        enTitle: 'Featured Client Projects & Production Case Studies',
        viDescription:
            'Khám phá các dự án website thương mại điện tử, cổng thanh toán VietQR tự động, bot Discord và hệ thống CRM mà Nemark đã bàn giao thành công.',
        enDescription:
            'Browse real-world web platforms, automated VietQR e-commerce systems, bots, and enterprise CRM applications delivered by Nemark.',
        keywords: ['dự án website', 'case study thiết kế web', 'hệ thống vietqr tự động', 'dự án nemark'],
        enKeywords: ['web development portfolio', 'ecommerce case studies', 'crm software projects', 'nemark portfolio'],
    },
    news: {
        path: '/news',
        viTitle: 'Tin Tức Công Nghệ, Kiến Thức Thiết Kế Web & Chiến Lược SEO 2026',
        enTitle: 'Tech Insights, Web Engineering & SEO Growth Strategies 2026',
        viDescription:
            'Tổng hợp bài viết chuyên sâu về thiết kế website chuẩn UX/UI, tối ưu SEO Google, chuyển đổi số SME và xu hướng AI Automation.',
        enDescription:
            'Actionable guides on high-converting UX/UI web design, Google technical SEO, SME digital transformation, and AI automation.',
        keywords: ['tin tức công nghệ', 'kiến thức seo', 'xu hướng thiết kế web', 'blog nemark'],
    },
    mauWebsite: {
        path: '/mau-website',
        viTitle: 'Kho 100+ Mẫu Website Đẹp Đa Ngành Chuẩn SEO & Demo Thực Tế',
        enTitle: 'Curated Website Templates & Ready-to-Deploy Source Store',
        viDescription:
            'Chọn ngay mẫu website bán hàng, mỹ phẩm, giáo dục, doanh nghiệp hoặc mã nguồn chuyên sâu có xem trước PC/Mobile và đặt cọc triển khai nhanh.',
        enDescription:
            'Explore live PC/Tablet/Mobile previews across curated e-commerce, corporate, education, and commercial full-source templates.',
        keywords: ['kho mẫu website', 'mẫu web bán hàng', 'template website chuẩn seo', 'source code web'],
        enKeywords: ['website templates store', 'next.js website templates', 'ready to deploy source code', 'ecommerce web templates'],
    },
    webDesign: {
        path: '/dich-vu/thiet-ke-website',
        viTitle: 'Dịch Vụ Thiết Kế Website Chuẩn SEO, Tốc Độ Cao & Dự Toán Nhanh',
        enTitle: 'Custom UX/UI Web Design Services & Instant Cost Estimator',
        viDescription:
            'Thiết kế website trọn gói chuẩn SEO Google, tối ưu Mobile-First, tích hợp thanh toán tự động và công cụ dự toán chi phí minh bạch trong 30 giây.',
        enDescription:
            'End-to-end SEO-ready custom web design with Mobile-First UX, Stripe/PayPal/crypto payment integration, and instant project pricing.',
        keywords: ['dịch vụ thiết kế website', 'thiết kế web chuẩn seo', 'báo giá làm website', 'làm web trọn gói'],
        enKeywords: ['custom website design services', 'b2b web design agency', 'seo friendly web development', 'web design pricing usd'],
    },
    websiteMaintenance: {
        path: '/services/website-maintenance',
        viTitle: 'Dịch Vụ Bảo Trì Website 24/7, Sao Lưu & Vá Lỗi Bảo Mật',
        enTitle: '24/7 Website Maintenance, Backups & Security Patching',
        viDescription:
            'Chăm sóc và bảo trì website định kỳ: backup dữ liệu tự động hàng ngày, quét mã độc, giám sát uptime 99.9% và xử lý sự cố khẩn cấp trong 15 phút.',
        enDescription:
            'Managed website maintenance with automated daily backups, malware scanning, 99.9% uptime monitoring, and rapid incident response.',
        keywords: ['bảo trì website', 'chăm sóc website', 'sửa lỗi website', 'backup website'],
    },
    websiteOperation: {
        path: '/services/website-operation',
        viTitle: 'Dịch Vụ Vận Hành Website, Tối Ưu Tốc Độ & Nội Dung Chuẩn SEO',
        enTitle: 'Website Operations, Core Web Vitals & Content Management',
        viDescription:
            'Giải pháp vận hành website toàn diện giúp doanh nghiệp tiết kiệm nhân sự IT, tối ưu Core Web Vitals, cập nhật sản phẩm và theo dõi chuyển đổi.',
        enDescription:
            'Dedicated website operations covering Core Web Vitals tuning, content updates, and conversion tracking.',
        keywords: ['vận hành website', 'quản trị web', 'tối ưu tốc độ web', 'core web vitals'],
    },
    appDesign: {
        path: '/services/app-design',
        viTitle: 'Dịch Vụ Thiết Kế App Mobile iOS & Android Độc Quyền Doanh Nghiệp',
        enTitle: 'Custom iOS & Android Mobile App Development Services',
        viDescription:
            'Phát triển ứng dụng di động iOS/Android đa nền tảng (React Native, Flutter, Native) kết nối đồng bộ CRM, ví điện tử và thông báo đẩy tự động.',
        enDescription:
            'Cross-platform and native iOS/Android mobile app development integrated seamlessly with CRM backends and push notifications.',
        keywords: ['thiết kế app mobile', 'làm app ios android', 'viết ứng dụng di động', 'mobile app enterprise'],
    },
    apiIntegration: {
        path: '/services/api-integration',
        viTitle: 'Tích Hợp Thanh Toán VietQR, PayPal, Cổng API & CRM Doanh Nghiệp',
        enTitle: 'Payment Gateway, VietQR, Webhook & CRM API Integration',
        viDescription:
            'Kết nối tự động cổng thanh toán MBBank/VietQR, VNPay, Stripe, USDT, Telegram Bot, Zalo OA và đồng bộ dữ liệu ERP/CRM theo thời gian thực.',
        enDescription:
            'Real-time payment webhook, VietQR banking automation, Telegram Bot, and ERP/CRM REST & GraphQL API integrations.',
        keywords: ['tích hợp api', 'thanh toán vietqr tự động', 'tích hợp crm', 'webhook ngân hàng'],
    },
    seoService: {
        path: '/services/seo',
        viTitle: 'Dịch Vụ SEO Tổng Thể Lên Top Google Bền Vững & Tăng Trưởng Traffic',
        enTitle: 'Full-Funnel Technical SEO & AI Overview (GEO) Agency Services',
        viDescription:
            'Triển khai SEO Technical, Schema Markup, tối ưu Entity, Content Pillar và chiến lược từ khóa chuyển đổi cao giúp website lên top đề xuất Google.',
        enDescription:
            'Comprehensive Technical SEO, Schema Markup, E-E-A-T content clusters, and Google AI Overview (GEO) optimization for global organic growth.',
        keywords: ['dịch vụ seo tổng thể', 'seo website lên top', 'tối ưu seo technical', 'seo google'],
        enKeywords: ['technical seo agency', 'ai overview geo optimization', 'b2b seo services', 'google top ranking services'],
    },
    updateOptimization: {
        path: '/services/update-optimization',
        viTitle: 'Nâng Cấp, Tối Ưu Giao Diện & Tăng Tốc Độ Website Cũ',
        enTitle: 'Website Modernization, UX Redesign & Speed Optimization',
        viDescription:
            'Cải tạo website cũ chậm chạp hoặc lỗi giao diện mobile thành nền tảng Next.js/hiện đại đạt PageSpeed 90+ mà không làm mất thứ hạng SEO sẵn có.',
        enDescription:
            'Modernize legacy websites with responsive UX/UI redesign and sub-second Core Web Vitals while preserving existing SEO equity.',
        keywords: ['nâng cấp website', 'tối ưu tốc độ website', 'làm lại giao diện web', 'pagespeed 90'],
    },
    businessEmail: {
        path: '/services/business-email',
        viTitle: 'Email Doanh Nghiệp Theo Tên Miền Riêng Google Workspace & Zoho',
        enTitle: 'Custom Domain Business Email - Google Workspace & Enterprise Mail',
        viDescription:
            'Cung cấp và cấu hình Email tên miền riêng (@tencongty.com) chuẩn SPF/DKIM/DMARC chống vào Spam, bảo mật cao và đồng bộ trên mọi thiết bị.',
        enDescription:
            'Branded business email setup with SPF, DKIM, and DMARC deliverability authentication across Google Workspace and enterprise mail servers.',
        keywords: ['email doanh nghiệp', 'email tên miền riêng', 'google workspace', 'email công ty'],
    },
    domainHosting: {
        path: '/services/domain-hosting',
        viTitle: 'Đăng Ký Tên Miền (.COM, .VN) & Cloud Hosting NVMe Tốc Độ Cao',
        enTitle: 'Domain Registration & High-Speed NVMe Cloud Hosting',
        viDescription:
            'Đăng ký tên miền chính chủ và Cloud Hosting ổ cứng NVMe Enterprise, tặng chứng chỉ SSL miễn phí, LiteSpeed/Nginx tối ưu và hỗ trợ kỹ thuật 24/7.',
        enDescription:
            'Official .COM/.VN domain registration and NVMe Cloud Hosting with free SSL certificates and 24/7 technical management.',
        keywords: ['mua tên miền', 'cloud hosting nvme', 'hosting giá rẻ tốc độ cao', 'domain hosting'],
    },
    vps: {
        path: '/services/vps',
        viTitle: 'Thuê Cloud VPS NVMe Việt Nam & Quốc Tế Hiệu Năng Cao, Chống DDoS',
        enTitle: 'High-Performance NVMe Cloud VPS with Anti-DDoS Protection',
        viDescription:
            'Cho thuê Cloud VPS CPU Xeon/EPYC mạnh mẽ, ổ cứng NVMe U.2, uptime 99.99%, toàn quyền Root và hạ tầng chống tấn công DDoS 24/7.',
        enDescription:
            'Enterprise Cloud VPS powered by NVMe SSD storage, full root access, 99.99% uptime SLA, and DDoS mitigation.',
        keywords: ['thuê vps', 'cloud vps việt nam', 'vps nvme giá rẻ', 'vps chống ddos'],
    },
    proxy: {
        path: '/services/proxy',
        viTitle: 'Dịch Vụ Proxy IP Sạch Tĩnh & Xoay (IPv4 / Residential) Tốc Độ Cao',
        enTitle: 'Dedicated Private IPv4 & Rotating Residential Proxy Infrastructure',
        viDescription:
            'Cung cấp Proxy IPv4 Private, Proxy Dân Cư sạch tốc độ cao cho Automation, Marketing, E-commerce và vận hành đa tài khoản an toàn.',
        enDescription:
            'Clean dedicated IPv4 and rotating proxies engineered for automation pipelines, e-commerce operations, and low-latency workloads.',
        keywords: ['mua proxy ipv4', 'proxy sạch', 'proxy dân cư', 'proxy tốc độ cao'],
        enKeywords: ['dedicated ipv4 proxy', 'residential proxy vietnam', 'rotating ipv4 proxy api', 'clean socks5 http proxy'],
    },
    infraManagement: {
        path: '/services/infra-management',
        viTitle: 'Quản Trị & Vận Hành Hạ Tầng Server, Cloud, Docker & CI/CD',
        enTitle: 'Managed Server Infrastructure, Docker & Cloud DevOps',
        viDescription:
            'Dịch vụ quản trị server chuyên nghiệp: thiết lập Docker, Nginx reverse proxy, load balancing, giám sát tài nguyên và tối ưu chi phí Cloud.',
        enDescription:
            'Managed DevOps infrastructure: Nginx reverse proxy, container orchestration, continuous monitoring, and cloud cost optimization.',
        keywords: ['quản trị server', 'vận hành hạ tầng cloud', 'dịch vụ devops', 'cấu hình máy chủ'],
    },
    systemSecurity: {
        path: '/services/system-security',
        viTitle: 'Cấu Hình Bảo Mật Hệ Thống, Firewall WAF, Anti-DDoS & Kiểm Toán Code',
        enTitle: 'System Security Hardening, WAF Firewall & Vulnerability Audit',
        viDescription:
            'Bảo vệ toàn diện website & máy chủ trước SQL Injection, XSS, Brute-force và DDoS bằng Cloudflare WAF, hardening Linux/Windows và giám sát log.',
        enDescription:
            'Full-stack security hardening, Cloudflare WAF setup, anti-DDoS protection, and vulnerability remediation.',
        keywords: ['bảo mật website', 'cấu hình firewall waf', 'chống ddos server', 'bảo mật hệ thống'],
    },
    startup: {
        path: '/solutions/startup',
        viTitle: 'Giải Pháp Công Nghệ Cho Startup - Xây MVP Nhanh & Tiết Kiệm 50%',
        enTitle: 'Startup Tech Solutions - Rapid MVP Launch & Scalable Architecture',
        viDescription:
            'Đồng hành cùng Founder xây dựng MVP Web/App trong 2–4 tuần, kiến trúc sẵn sàng mở rộng, chi phí tinh gọn và hỗ trợ gọi vốn kỹ thuật.',
        enDescription:
            'Launch your Startup MVP in 2–4 weeks with scalable full-stack architecture and founder-friendly fixed milestones.',
        keywords: ['giải pháp startup', 'xây dựng mvp', 'làm web app startup', 'công nghệ khởi nghiệp'],
    },
    sme: {
        path: '/solutions/sme',
        viTitle: 'Giải Pháp Chuyển Đổi Số Cho Doanh Nghiệp Vừa & Nhỏ (SME)',
        enTitle: 'Digital Transformation Solutions for SMEs',
        viDescription:
            'Số hóa quy trình bán hàng, CRM quản lý khách hàng, báo cáo doanh thu realtime và hệ sinh thái website tự động dành riêng cho doanh nghiệp SME.',
        enDescription:
            'Digitize sales pipelines, CRM lead tracking, financial dashboards, and automated web portals tailored for SMEs.',
        keywords: ['chuyển đổi số sme', 'giải pháp doanh nghiệp vừa và nhỏ', 'hệ thống crm doanh nghiệp'],
    },
    digitalBranding: {
        path: '/solutions/digital-branding',
        viTitle: 'Giải Pháp Xây Dựng Thương Hiệu Số & Website Nhận Diện Độc Bản',
        enTitle: 'Digital Branding & Signature Brand Website Solutions',
        viDescription:
            'Chuẩn hóa bộ nhận diện thương hiệu trên không gian số: Landing Page kể chuyện thương hiệu, UI/UX độc quyền và trải nghiệm đa điểm chạm.',
        enDescription:
            'Elevate digital brand authority with bespoke UI/UX storytelling, consistent visual identity, and multi-device touchpoints.',
        keywords: ['thương hiệu số', 'digital branding', 'thiết kế web thương hiệu', 'nhận diện thương hiệu số'],
    },
    digitalConversion: {
        path: '/solutions/digital-conversion',
        viTitle: 'Giải Pháp Tối Ưu Tỷ Lệ Chuyển Đổi (CRO) & Phễu Thu Lead Tự Động',
        enTitle: 'Conversion Rate Optimization (CRO) & Automated Lead Funnels',
        viDescription:
            'Biến traffic quảng cáo thành đơn hàng thực tế với phễu Landing Page tốc độ cao, form báo giá thông minh, thanh toán QR 5 giây và alert Telegram.',
        enDescription:
            'Turn ad traffic into measurable revenue with high-speed landing funnels, instant quote calculators, and automated checkout.',
        keywords: ['tối ưu chuyển đổi cro', 'phễu bán hàng', 'landing page chạy ads', 'chuyển đổi số'],
    },
    onlineSales: {
        path: '/solutions/online-sales',
        viTitle: 'Giải Pháp Bán Hàng Online Đa Kênh, Shop Tự Động & Thanh Toán 24/7',
        enTitle: 'Omnichannel E-Commerce & Automated 24/7 Online Sales Systems',
        viDescription:
            'Hệ thống bán hàng online tự động hoàn toàn từ giỏ hàng, kiểm tra chuyển khoản ngân hàng 24/7 đến quản lý tồn kho và đối soát đơn hàng.',
        enDescription:
            'Automated e-commerce storefronts with instant bank payment reconciliation, inventory workflows, and omnichannel order tracking.',
        keywords: ['bán hàng online tự động', 'web shop bán hàng', 'tự động thanh toán vietqr', 'thương mại điện tử'],
    },
    landingNemark: {
        path: '/landing/nemark-digital-crm',
        viTitle: 'Mã Nguồn Website Agency & Admin CRM 4.0 Next.js + MySQL Full Source',
        enTitle: 'Nemark Core Next.js Agency & Admin CRM 4.0 Full Source Code',
        viDescription:
            'Sở hữu trọn bộ mã nguồn Next.js + MySQL + Admin CRM quản trị kho mẫu, blog, tài chính, pháp lý và thanh toán tự động VietQR/USDT.',
        enDescription:
            'Acquire the complete Next.js + MySQL Agency Portal & Admin CRM 4.0 codebase with clean database setup and deployment guide.',
        keywords: ['source code agency', 'mã nguồn nextjs crm', 'nemark digital crm', 'mua source code web'],
    },
    landingHachiware: {
        path: '/landing/shop-cay-thue-blox-fruit',
        viTitle: 'Mã Nguồn Web Shop Cày Thuê & Bán Acc Blox Fruit Chuẩn 2026',
        enTitle: 'Blox Fruit Boosting & Auto Account Store Source Code',
        viDescription:
            'Trọn bộ source code Laravel 11 + MySQL sạch data khách, sẵn 10 mục & 98 gói cày thuê, tự động check bank VietQR và bàn giao 30 phút.',
        enDescription:
            'Production-ready Laravel 11 + MySQL boosting & digital store platform with clean SQL, VietQR automation, and 30-minute handover.',
        keywords: ['source code shop cày thuê', 'web shop blox fruit', 'mã nguồn shop game laravel', 'hachiware shop'],
    },
    landingCheatstore: {
        path: '/landing/cheatstore-ipa',
        viTitle: 'Mã Nguồn Web Shop Bán Key & Cài Đặt File iPA iOS Tự Động',
        enTitle: 'CheatStore iOS iPA & Automated License Key Store Platform',
        viDescription:
            'Hệ thống phân phối chứng chỉ iPA & License Key tự động tích hợp MBBank API, gạch thẻ cào, IP Guard và tài liệu cài đặt đầy đủ.',
        enDescription:
            'Automated iOS iPA distribution and license key store featuring MBBank webhook verification and clean installation package.',
        keywords: ['source code cheatstore', 'web bán key ios', 'shop ipa tự động', 'mã nguồn shop key'],
    },
    landingHoanvi: {
        path: '/landing/hoanvi-discord-bot-v2',
        viTitle: 'Hệ Thống Bot Discord V2 Commercial & Web Dashboard Quản Trị Đa Server',
        enTitle: 'HoanVi Discord Bot V2 Commercial & Multi-Server Web Dashboard',
        viDescription:
            'Bộ đôi Bot Discord V2 + Web Portal Admin hiện đại với Anti-Nuke, Prison/Mute, Backup Server, quản lý License Key và 21 màn hình UI chuẩn.',
        enDescription:
            'Commercial Discord Bot V2 with modern Web Admin Dashboard, anti-nuke protection, server backups, and license management.',
        keywords: ['bot discord v2', 'web dashboard discord bot', 'source bot discord', 'hoanvi discord bot'],
    },
    privacy: {
        path: '/ho-tro/chinh-sach-bao-mat',
        viTitle: 'Chính Sách Bảo Mật Thông Tin Khách Hàng | Nemark',
        enTitle: 'Privacy Policy & Data Protection | Nemark',
        viDescription: 'Cam kết bảo mật dữ liệu cá nhân, thông tin thanh toán và mã nguồn khách hàng tại Nemark Digital Solutions.',
        enDescription: 'Learn how Nemark protects customer personal information, payment data, and proprietary project assets.',
        keywords: ['chính sách bảo mật', 'bảo vệ dữ liệu', 'nemark'],
    },
    paymentPolicy: {
        path: '/ho-tro/chinh-sach-thanh-toan',
        viTitle: 'Chính Sách Thanh Toán VietQR, USDT & PayPal | Nemark',
        enTitle: 'Payment Policy - VietQR, USDT & PayPal | Nemark',
        viDescription: 'Hướng dẫn các phương thức thanh toán chính thức, đặt cọc giữ mẫu hoàn lại 100% và thông tin tài khoản thụ hưởng Nemark.',
        enDescription: 'Official payment methods (VietQR, Binance USDT, PayPal), deposit refund guarantee, and verified billing details.',
        keywords: ['chính sách thanh toán', 'tài khoản ngân hàng nemark', 'hoàn cọc 100%'],
    },
    warranty: {
        path: '/ho-tro/chinh-sach-bao-hanh',
        viTitle: 'Chính Sách Bảo Hành & Bảo Trì Phần Mềm | Nemark',
        enTitle: 'Warranty & Technical Maintenance Policy | Nemark',
        viDescription: 'Quy định bảo hành lỗi kỹ thuật trọn đời sản phẩm và cam kết SLA xử lý sự cố 24/7 của Nemark.',
        enDescription: 'Product bug warranty coverage, SLA response times, and ongoing maintenance terms at Nemark.',
        keywords: ['chính sách bảo hành website', 'bảo trì phần mềm', 'nemark'],
    },
    handover: {
        path: '/ho-tro/quy-trinh-ban-giao',
        viTitle: 'Quy Trình Bàn Giao Source Code & Tài Khoản Quản Trị | Nemark',
        enTitle: 'Project Handover & Source Code Delivery Process | Nemark',
        viDescription: 'Chi tiết 5 bước kiểm thử, bàn giao mã nguồn sạch, tài liệu hướng dẫn và đào tạo sử dụng Admin Panel cho khách hàng.',
        enDescription: '5-step QA checklist, full source code delivery, clean database setup, and admin training process.',
        keywords: ['quy trình bàn giao website', 'bàn giao source code', 'nemark'],
    },
    complaints: {
        path: '/ho-tro/khieu-nai-su-co',
        viTitle: 'Quy Định Tiếp Nhận Khiếu Nại & Xử Lý Sự Cố | Nemark',
        enTitle: 'Support Escalation & Incident Resolution Policy | Nemark',
        viDescription: 'Kênh tiếp nhận phản hồi, khiếu nại dịch vụ và cam kết thời gian khắc phục sự cố nhanh chóng tại Nemark.',
        enDescription: 'Dedicated escalation channels and rapid SLA resolution policy for technical or service issues.',
        keywords: ['khiếu nại sự cố', 'hỗ trợ kỹ thuật nemark'],
    },
    vatInvoice: {
        path: '/ho-tro/hoa-don-vat',
        viTitle: 'Hướng Dẫn Xuất Hóa Đơn Điện Tử VAT Doanh Nghiệp | Nemark',
        enTitle: 'Corporate VAT E-Invoice Guidelines | Nemark',
        viDescription: 'Thông tin thủ tục cung cấp mã số thuế và xuất hóa đơn GTGT điện tử hợp lệ cho mọi hợp đồng dịch vụ công nghệ tại Nemark.',
        enDescription: 'How to request official electronic VAT invoices for enterprise software and web development contracts.',
        keywords: ['xuất hóa đơn vat', 'hóa đơn điện tử', 'nemark'],
    },
    feedback: {
        path: '/ho-tro/gop-y-dich-vu',
        viTitle: 'Góp Ý Nâng Cao Chất Lượng Dịch Vụ | Nemark',
        enTitle: 'Service Feedback & Continuous Improvement | Nemark',
        viDescription: 'Gửi đóng góp ý kiến trực tiếp tới Ban Điều Hành Nemark nhằm cải thiện chất lượng sản phẩm và hỗ trợ khách hàng.',
        enDescription: 'Share direct feedback with Nemark leadership to help us improve service quality and engineering delivery.',
        keywords: ['góp ý dịch vụ', 'đánh giá nemark'],
    },
    terms: {
        path: '/ho-tro/dieu-khoan-su-dung',
        viTitle: 'Điều Khoản Sử Dụng Dịch Vụ, Đặt Cọc & Bản Quyền | Nemark',
        enTitle: 'Terms of Service, Deposit & Licensing | Nemark',
        viDescription: 'Quy định quyền sở hữu mã nguồn, chính sách hoàn cọc 100%, nghĩa vụ bảo mật và điều khoản sử dụng dịch vụ tại Nemark.',
        enDescription: 'Terms governing source code ownership, 100% refundable deposits, confidentiality, and service usage at Nemark.',
        keywords: ['điều khoản sử dụng', 'bản quyền source code', 'nemark'],
    },
    faq: {
        path: '/ho-tro/cau-hoi-thuong-gap',
        viTitle: 'Câu Hỏi Thường Gặp (FAQ) Về Thiết Kế Web, Đặt Cọc & Bàn Giao | Nemark',
        enTitle: 'Frequently Asked Questions (FAQ) | Nemark',
        viDescription: 'Giải đáp mọi thắc mắc về chính sách hoàn cọc 100k, thời gian bàn giao website, thanh toán VietQR/USDT, SEO Google và bảo hành 24/7.',
        enDescription: 'Answers to common questions about deposits, delivery timelines, VietQR/crypto billing, SEO, and 24/7 maintenance.',
        keywords: ['câu hỏi thường gặp', 'faq thiết kế web', 'hỏi đáp nemark'],
    },
    courses: {
        path: '/courses',
        viTitle: 'Khóa Học Thực Chiến Vibe Coding & Xây Dựng Hệ Thống AI | Nemark',
        enTitle: 'Hands-on Vibe Coding & Full-Stack AI Academy | Nemark',
        viDescription: 'Đăng ký lộ trình học thực chiến xây dựng Website Next.js, Hệ thống quản trị Admin và tích hợp AI/Automation cùng kỹ sư Nemark.',
        enDescription: 'Join the waitlist for practical Next.js, full-stack web engineering, and AI automation training at Nemark.',
        keywords: ['khóa học vibe coding', 'học lập trình web ai', 'nemark academy'],
    },
}

export function buildPageMetadata({
    locale = 'vi',
    path = '',
    title,
    description,
    keywords = [],
    image = '/logo.jpg',
    type = 'website',
    noindex = false,
    hasTranslation,
}: {
    locale?: string
    path?: string
    title: string
    description: string
    keywords?: string[]
    image?: string
    type?: 'website' | 'article'
    noindex?: boolean
    hasTranslation?: boolean
}): Metadata {
    const isEn = locale === 'en'
    const normalizedPath = !path || path === '/' ? '' : path.startsWith('/') ? path : `/${path}`
    const hasEnTranslation = hasTranslation ?? TRANSLATED_EN_PATHS.has(normalizedPath)

    const viUrl = `${SITE_URL}${normalizedPath || ''}`
    const enUrl = `${SITE_URL}/en${normalizedPath}`
    const canonicalUrl = isEn && hasEnTranslation ? enUrl : viUrl
    const fullImage = image.startsWith('http')
        ? image
        : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`

    return {
        title,
        description,
        keywords: keywords.length > 0 ? keywords : undefined,
        alternates: {
            canonical: canonicalUrl,
            ...(hasEnTranslation
                ? {
                      languages: {
                          'vi-VN': viUrl,
                          'en-US': enUrl,
                          'x-default': viUrl,
                      },
                  }
                : {}),
        },
        openGraph: {
            type,
            url: canonicalUrl,
            siteName: 'Nemark Digital Solutions',
            locale: isEn && hasEnTranslation ? 'en_US' : 'vi_VN',
            title,
            description,
            images: [
                {
                    url: fullImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [fullImage],
        },
        ...(noindex
            ? { robots: { index: false, follow: false } }
            : isEn && !hasEnTranslation
              ? { robots: { index: false, follow: true } }
              : {}),
    }
}

export async function generateRouteMetadata(
    routeKey: keyof typeof ROUTE_SEO,
    localePromise?: Promise<{ locale?: string }> | { locale?: string }
): Promise<Metadata> {
    const resolved = localePromise ? await localePromise : {}
    const locale = resolved?.locale === 'en' ? 'en' : 'vi'
    const entry = ROUTE_SEO[routeKey]
    if (!entry) {
        return buildPageMetadata({
            locale,
            path: '',
            title: 'Nemark Digital Solutions',
            description: 'Thiết kế Website chuẩn SEO & Giải pháp công nghệ số.',
        })
    }

    const activeKeywords =
        locale === 'en' && entry.enKeywords && entry.enKeywords.length > 0
            ? entry.enKeywords
            : entry.keywords

    return buildPageMetadata({
        locale,
        path: entry.path,
        title: locale === 'en' ? entry.enTitle : entry.viTitle,
        description: locale === 'en' ? entry.enDescription : entry.viDescription,
        keywords: activeKeywords,
        image: entry.image,
    })
}
