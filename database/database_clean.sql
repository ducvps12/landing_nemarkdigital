-- =====================================================================
-- NEMARK DIGITAL - CLEAN DATABASE DUMP CHO BÀN GIAO & PHÂN PHỐI
-- Thời gian tạo: 2026-10-03T10:39:58.484Z
-- Lưu ý: Toàn bộ dữ liệu khách hàng & token cá nhân đã được làm sạch.
-- Mật khẩu tài khoản admin mặc định: admin / admin123
-- =====================================================================

SET FOREIGN_KEY_CHECKS = 0;
SET NAMES utf8mb4;

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `API_Keys`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `API_Keys`;
CREATE TABLE `API_Keys` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) NOT NULL,
  `customer_id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `key_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `api_key` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `secret_key_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `key_prefix` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `last_used` datetime(3) DEFAULT NULL,
  `usage_count` int(11) NOT NULL DEFAULT '0',
  `permissions` json DEFAULT NULL,
  `ip_whitelist` json DEFAULT NULL,
  `rate_limit` int(11) NOT NULL DEFAULT '100',
  `expires_at` datetime(3) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `API_Keys_api_key_key` (`api_key`),
  KEY `API_Keys_customer_id_idx` (`customer_id`),
  KEY `API_Keys_api_key_idx` (`api_key`),
  KEY `API_Keys_key_prefix_idx` (`key_prefix`),
  CONSTRAINT `API_Keys_customer_id_fkey` FOREIGN KEY (`customer_id`) REFERENCES `Customers` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `API_Keys` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Admins`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Admins`;
CREATE TABLE `Admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `login_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `login_name` (`login_name`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dữ liệu khởi tạo cho bảng: `Admins` (1 bản ghi)
INSERT INTO `Admins` (`id`, `login_name`, `password`, `email`) VALUES (1, 'admin', '$2a$10$Lm43paBcRsYAsCykTkJHV.w/j6iiuKAbPNjfLrU.uHlQMaQHKyWiG', 'mtienduc@gmail.com');

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Affiliate_Commissions`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Affiliate_Commissions`;
CREATE TABLE `Affiliate_Commissions` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) NOT NULL,
  `affiliate_id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `referred_customer_id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `transaction_id` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `transaction_amount` decimal(15,2) NOT NULL,
  `commission_rate` decimal(5,4) NOT NULL,
  `commission_amount` decimal(15,2) NOT NULL,
  `status` enum('pending','approved','paid','cancelled') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `paid_at` datetime(3) DEFAULT NULL,
  `payout_reference` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payout_batch_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Affiliate_Commissions_affiliate_id_idx` (`affiliate_id`),
  KEY `Affiliate_Commissions_referred_customer_id_idx` (`referred_customer_id`),
  KEY `Affiliate_Commissions_transaction_id_idx` (`transaction_id`),
  KEY `Affiliate_Commissions_status_idx` (`status`),
  CONSTRAINT `Affiliate_Commissions_affiliate_id_fkey` FOREIGN KEY (`affiliate_id`) REFERENCES `Customers` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `Affiliate_Commissions_referred_customer_id_fkey` FOREIGN KEY (`referred_customer_id`) REFERENCES `Customers` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `Affiliate_Commissions_transaction_id_fkey` FOREIGN KEY (`transaction_id`) REFERENCES `Transactions` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Affiliate_Commissions` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Affiliate_Tiers`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Affiliate_Tiers`;
CREATE TABLE `Affiliate_Tiers` (
  `code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `commission_rate` decimal(5,4) NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `min_monthly_volume` decimal(15,2) NOT NULL DEFAULT '0.00',
  `features` json DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) NOT NULL,
  PRIMARY KEY (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Affiliate_Tiers` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Bank_Logo`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Bank_Logo`;
CREATE TABLE `Bank_Logo` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `bank_logo_url` text COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Bank_Logo` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Blogs`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Blogs`;
CREATE TABLE `Blogs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `meta_des` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `main_content` longtext COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `created_by` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `image_url` varchar(1000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dữ liệu khởi tạo cho bảng: `Blogs` (16 bản ghi)
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (1, 'Xu hướng thiết kế website 2026: Những điều doanh nghiệp cần biết', 'Khám phá những xu hướng thiết kế website hàng đầu năm 2026 bao gồm AI-driven design, micro-interactions, dark mode, và thiết kế bền vững. Cập nhật ngay để website doanh nghiệp bạn luôn dẫn đầu.', '<h2>Xu hướng thiết kế website năm 2026</h2>
<p>Năm 2026 đánh dấu sự phát triển vượt bậc trong lĩnh vực thiết kế website. Các công nghệ mới không chỉ thay đổi cách chúng ta xây dựng website mà còn định nghĩa lại trải nghiệm người dùng.</p>

<h3>1. AI-Driven Design - Thiết kế dựa trên trí tuệ nhân tạo</h3>
<p>AI đang cách mạng hóa quy trình thiết kế website. Từ việc tự động tạo layout đến tối ưu hóa trải nghiệm người dùng theo thời gian thực, AI giúp các doanh nghiệp tiết kiệm thời gian và nâng cao chất lượng website.</p>
<ul>
<li>Tự động tối ưu bố cục dựa trên hành vi người dùng</li>
<li>Chatbot thông minh tích hợp sẵn</li>
<li>Cá nhân hóa nội dung theo từng khách truy cập</li>
</ul>

<h3>2. Micro-Interactions và Motion Design</h3>
<p>Các hiệu ứng chuyển động nhỏ giúp website trở nên sống động và thu hút hơn. Hover effects, scroll animations, và loading transitions tạo nên trải nghiệm mượt mà cho người dùng.</p>

<h3>3. Dark Mode và Thiết kế thích ứng</h3>
<p>Dark mode không còn là xu hướng nhất thời mà đã trở thành tiêu chuẩn. Website cần hỗ trợ cả hai chế độ sáng và tối để đáp ứng sở thích đa dạng của người dùng.</p>

<h3>4. Thiết kế bền vững (Sustainable Web Design)</h3>
<p>Với nhận thức ngày càng cao về môi trường, thiết kế website tối ưu hiệu suất, giảm tiêu thụ năng lượng máy chủ đang được ưu tiên. Điều này cũng đồng nghĩa với tốc độ tải trang nhanh hơn.</p>

<h3>5. Glassmorphism và 3D Elements</h3>
<p>Hiệu ứng kính trong suốt (glassmorphism) kết hợp với các yếu tố 3D tiếp tục là xu hướng nổi bật, mang lại giao diện hiện đại và chuyên nghiệp.</p>

<h3>Kết luận</h3>
<p>Tại <strong>Nemark Digital</strong>, chúng tôi luôn cập nhật và áp dụng những xu hướng thiết kế mới nhất để đảm bảo website của khách hàng luôn đẹp mắt, hiện đại và hiệu quả. Liên hệ ngay để được tư vấn miễn phí!</p>', '2026-02-20 06:47:08', 'Nemark Digital', '/news/web-design-trends.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (2, 'SEO 2026: Chiến lược tối ưu hóa website để tăng thứ hạng Google', 'Hướng dẫn chi tiết các chiến lược SEO hiệu quả nhất năm 2026. Từ Core Web Vitals đến AI Search, cập nhật ngay những kỹ thuật giúp website bạn vươn lên top Google.', '<h2>Chiến lược SEO toàn diện năm 2026</h2>
<p>SEO tiếp tục là kênh marketing digital quan trọng nhất cho doanh nghiệp. Tuy nhiên, thuật toán Google ngày càng thông minh, đòi hỏi doanh nghiệp phải thay đổi chiến lược liên tục.</p>

<h3>1. Core Web Vitals - Yếu tố xếp hạng hàng đầu</h3>
<p>Google tiếp tục đánh giá cao trải nghiệm người dùng. Ba chỉ số Core Web Vitals vẫn là tiêu chí quan trọng:</p>
<ul>
<li><strong>LCP (Largest Contentful Paint)</strong>: Thời gian tải nội dung chính < 2.5 giây</li>
<li><strong>FID (First Input Delay)</strong>: Thời gian phản hồi tương tác < 100ms</li>
<li><strong>CLS (Cumulative Layout Shift)</strong>: Độ ổn định bố cục < 0.1</li>
</ul>

<h3>2. AI Search Optimization</h3>
<p>Với sự phát triển của AI Search (Google SGE), content cần được tối ưu để AI có thể hiểu và trích xuất thông tin chính xác. Structured data và semantic markup trở nên quan trọng hơn bao giờ hết.</p>

<h3>3. E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness)</h3>
<p>Google đánh giá cao nội dung có chiều sâu, được viết bởi chuyên gia trong lĩnh vực. Xây dựng uy tín thương hiệu online là yếu tố then chốt.</p>

<h3>4. Local SEO cho doanh nghiệp Việt</h3>
<p>Đối với doanh nghiệp tại Việt Nam, Local SEO giúp tiếp cận khách hàng trong khu vực hiệu quả. Google Business Profile, review management, và local citations là ba trụ cột chính.</p>

<h3>5. Video SEO và Visual Search</h3>
<p>Video content tiếp tục tăng trưởng mạnh. Tối ưu hóa video cho tìm kiếm giúp tăng khả năng hiển thị trên Google và YouTube.</p>

<h3>Nemark Digital - Đối tác SEO đáng tin cậy</h3>
<p>Với đội ngũ chuyên gia SEO giàu kinh nghiệm, Nemark Digital cam kết đưa website doanh nghiệp bạn lên top Google một cách bền vững và hiệu quả.</p>', '2026-02-20 06:47:08', 'Nemark Digital', '/news/seo-strategy.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (3, 'Chuyển đổi số cho doanh nghiệp nhỏ: Bắt đầu từ đâu?', 'Hướng dẫn chi tiết lộ trình chuyển đổi số cho doanh nghiệp nhỏ và vừa tại Việt Nam. Từ website chuyên nghiệp đến hệ thống quản lý tự động, tiết kiệm chi phí và tăng hiệu quả kinh doanh.', '<h2>Chuyển đổi số - Không còn là lựa chọn mà là bắt buộc</h2>
<p>Trong bối cảnh kinh tế số phát triển mạnh mẽ, chuyển đổi số không còn là đặc quyền của doanh nghiệp lớn. Doanh nghiệp nhỏ và vừa (SMEs) cũng cần nhanh chóng thích ứng để tồn tại và phát triển.</p>

<h3>Bước 1: Xây dựng website chuyên nghiệp</h3>
<p>Website là "mặt tiền" số của doanh nghiệp. Một website chuyên nghiệp, tối ưu SEO và mobile-friendly là bước đầu tiên không thể thiếu.</p>
<ul>
<li>Thiết kế responsive, tương thích mọi thiết bị</li>
<li>Tốc độ tải trang nhanh (< 3 giây)</li>
<li>Tích hợp form liên hệ và chat trực tuyến</li>
<li>SSL certificate đảm bảo an toàn</li>
</ul>

<h3>Bước 2: Số hóa quy trình kinh doanh</h3>
<p>Từ quản lý đơn hàng, kho hàng đến chăm sóc khách hàng, mọi quy trình đều có thể được tự động hóa với chi phí hợp lý.</p>

<h3>Bước 3: Marketing digital</h3>
<p>Chuyển từ marketing truyền thống sang online giúp tiết kiệm chi phí và đo lường hiệu quả chính xác hơn. SEO, Google Ads, và Social Media là ba kênh cơ bản nhất.</p>

<h3>Bước 4: Phân tích dữ liệu</h3>
<p>Thu thập và phân tích dữ liệu khách hàng giúp đưa ra quyết định kinh doanh chính xác. Google Analytics, CRM, và các công cụ BI là lựa chọn phổ biến.</p>

<h3>Chi phí chuyển đổi số</h3>
<p>Nhiều doanh nghiệp lo ngại về chi phí, nhưng thực tế việc chuyển đổi số có thể bắt đầu với ngân sách rất nhỏ. Nemark Digital cung cấp các gói giải pháp phù hợp cho mọi quy mô doanh nghiệp.</p>

<h3>Kết luận</h3>
<p>Đừng chờ đợi - hãy bắt đầu chuyển đổi số ngay hôm nay. Liên hệ Nemark Digital để được tư vấn lộ trình chuyển đổi số phù hợp nhất cho doanh nghiệp bạn.</p>', '2026-02-20 06:47:08', 'Nemark Digital', '/news/digital-transformation.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (4, 'Giải pháp công nghệ cho Startup: Tiết kiệm chi phí, tối đa hiệu quả', 'Khám phá các giải pháp công nghệ tối ưu cho startup Việt Nam. Từ MVP development đến cloud hosting, hướng dẫn lựa chọn tech stack phù hợp giúp startup tiết kiệm chi phí và phát triển nhanh.', '<h2>Công nghệ - Nền tảng của mọi Startup thành công</h2>
<p>Trong thời đại công nghệ, lựa chọn đúng giải pháp kỹ thuật có thể quyết định sự thành bại của một startup. Dưới đây là những chiến lược giúp startup tận dụng tối đa nguồn lực có hạn.</p>

<h3>1. MVP (Minimum Viable Product) - Bắt đầu từ tinh gọn</h3>
<p>Không cần xây dựng sản phẩm hoàn hảo ngay từ đầu. MVP giúp startup nhanh chóng ra mắt thị trường, thu thập phản hồi và liên tục cải tiến.</p>
<ul>
<li>Xác định core features - tính năng cốt lõi</li>
<li>Phát triển nhanh trong 4-6 tuần</li>
<li>Thu thập feedback từ người dùng thực</li>
<li>Iterate và cải tiến liên tục</li>
</ul>

<h3>2. Lựa chọn Tech Stack phù hợp</h3>
<p>Đối với startup, việc chọn đúng công nghệ từ đầu rất quan trọng:</p>
<ul>
<li><strong>Frontend</strong>: Next.js, React - hiệu suất cao, SEO-friendly</li>
<li><strong>Backend</strong>: Node.js, Python - linh hoạt, dễ mở rộng</li>
<li><strong>Database</strong>: MySQL, PostgreSQL - ổn định, miễn phí</li>
<li><strong>Hosting</strong>: VPS, Cloud - kiểm soát chi phí</li>
</ul>

<h3>3. Cloud Hosting vs VPS</h3>
<p>Với startup giai đoạn đầu, VPS là lựa chọn tiết kiệm hơn so với cloud services. Khi quy mô tăng, có thể dễ dàng migrate sang cloud.</p>

<h3>4. Tự động hóa DevOps</h3>
<p>CI/CD pipeline giúp tự động hóa quy trình deploy, giảm rủi ro và tăng tốc độ phát triển sản phẩm.</p>

<h3>Nemark Digital - Đồng hành cùng Startup</h3>
<p>Với kinh nghiệm hỗ trợ hàng trăm startup, Nemark Digital cung cấp gói Startup Solutions toàn diện từ tư vấn, thiết kế đến phát triển sản phẩm với chi phí tối ưu nhất.</p>', '2026-02-20 06:47:08', 'Nemark Digital', '/news/startup-tech.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (5, 'Tại sao doanh nghiệp cần website riêng thay vì chỉ dùng mạng xã hội?', 'Phân tích chi tiết lý do doanh nghiệp cần có website chuyên nghiệp bên cạnh các kênh mạng xã hội. So sánh ưu nhược điểm và chiến lược kết hợp hiệu quả nhất.', '<h2>Website vs Mạng xã hội: Đâu là lựa chọn đúng?</h2>
<p>Nhiều doanh nghiệp Việt Nam hiện nay chỉ kinh doanh trên Facebook, Zalo mà bỏ qua việc xây dựng website. Đây là một sai lầm chiến lược có thể ảnh hưởng lớn đến sự phát triển lâu dài.</p>

<h3>1. Quyền sở hữu và kiểm soát</h3>
<p>Khi dùng mạng xã hội, bạn đang "thuê" nền tảng của người khác. Bất kỳ lúc nào, thuật toán thay đổi, tài khoản bị khóa, hoặc nền tảng ngừng hoạt động - doanh nghiệp sẽ mất tất cả.</p>
<ul>
<li>Website là tài sản số thuộc sở hữu 100% của doanh nghiệp</li>
<li>Toàn quyền kiểm soát nội dung và giao diện</li>
<li>Không phụ thuộc vào thuật toán của bên thứ ba</li>
</ul>

<h3>2. Uy tín và chuyên nghiệp</h3>
<p>Khách hàng tin tưởng doanh nghiệp có website hơn so với chỉ có fanpage. Website chuyên nghiệp thể hiện sự nghiêm túc và cam kết lâu dài của doanh nghiệp.</p>

<h3>3. SEO - Được khách hàng tìm thấy trên Google</h3>
<p>Website cho phép tối ưu SEO, giúp doanh nghiệp xuất hiện khi khách hàng tìm kiếm trên Google. Đây là nguồn traffic miễn phí và bền vững nhất.</p>

<h3>4. Phân tích dữ liệu chi tiết</h3>
<p>Website cung cấp dữ liệu chi tiết về hành vi khách hàng: từ đâu đến, xem gì, ở bao lâu, mua gì. Facebook chỉ cung cấp dữ liệu hạn chế.</p>

<h3>5. Chi phí quảng cáo ngày càng tăng</h3>
<p>Chi phí quảng cáo trên Facebook, Google Ads ngày càng đắt. Trong khi đó, SEO cho website giúp thu hút khách hàng miễn phí trong dài hạn.</p>

<h3>Chiến lược kết hợp tối ưu</h3>
<p>Lời khuyên tốt nhất: dùng mạng xã hội làm kênh tiếp cận, nhưng luôn hướng khách hàng về website để chuyển đổi. Website + Social Media = Chiến lược marketing hoàn hảo.</p>

<h3>Bắt đầu ngay với Nemark Digital</h3>
<p>Liên hệ ngay để sở hữu website chuyên nghiệp với chi phí hợp lý. Nemark Digital cam kết mang đến giải pháp tối ưu cho doanh nghiệp của bạn.</p>', '2026-02-20 06:47:08', 'Nemark Digital', '/news/website-vs-social.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (6, 'Bảo mật website: 10 bước bảo vệ doanh nghiệp khỏi tấn công mạng', 'Hướng dẫn toàn diện về bảo mật website cho doanh nghiệp. 10 bước thiết yếu từ SSL, WAF đến backup tự động giúp bảo vệ website và dữ liệu khách hàng an toàn tuyệt đối.', '<h2>Bảo mật website - Ưu tiên hàng đầu của doanh nghiệp</h2>
<p>Theo thống kê, mỗi ngày có hàng nghìn website bị tấn công tại Việt Nam. Chi phí khắc phục hậu quả gấp nhiều lần chi phí phòng ngừa. Đầu tư vào bảo mật ngay hôm nay là quyết định sáng suốt nhất.</p>

<h3>1. Cài đặt SSL Certificate</h3>
<p>SSL mã hóa dữ liệu truyền tải giữa server và trình duyệt. Google cũng ưu tiên xếp hạng website có HTTPS. Đây là bước đầu tiên và quan trọng nhất.</p>

<h3>2. Cập nhật thường xuyên</h3>
<p>Luôn cập nhật CMS, plugins, và framework lên phiên bản mới nhất. Các bản cập nhật thường vá lỗi bảo mật quan trọng.</p>

<h3>3. Sử dụng WAF (Web Application Firewall)</h3>
<p>WAF bảo vệ website khỏi các cuộc tấn công phổ biến như SQL injection, XSS, và DDoS. Cloudflare là giải pháp WAF miễn phí phổ biến nhất.</p>

<h3>4. Mật khẩu mạnh và 2FA</h3>
<p>Sử dụng mật khẩu phức tạp và bật xác thực hai yếu tố (2FA) cho tất cả tài khoản admin. Không bao giờ dùng mật khẩu mặc định.</p>

<h3>5. Backup tự động</h3>
<p>Thiết lập backup tự động hàng ngày. Lưu backup ở nơi khác server chính. Kiểm tra khả năng restore định kỳ.</p>

<h3>6. Giới hạn quyền truy cập</h3>
<p>Chỉ cấp quyền truy cập tối thiểu cần thiết cho từng người dùng. Xóa tài khoản không còn sử dụng ngay lập tức.</p>

<h3>7. Monitoring và Alert</h3>
<p>Thiết lập hệ thống giám sát 24/7. Nhận thông báo ngay khi có hoạt động bất thường trên website.</p>

<h3>8. Bảo vệ form và input</h3>
<p>Validate tất cả form input, sử dụng CAPTCHA, và sanitize dữ liệu để ngăn chặn tấn công injection.</p>

<h3>9. CDN và DDoS Protection</h3>
<p>Content Delivery Network không chỉ tăng tốc website mà còn bảo vệ khỏi tấn công DDoS hiệu quả.</p>

<h3>10. Đào tạo nhân viên</h3>
<p>Con người là mắt xích yếu nhất trong chuỗi bảo mật. Đào tạo nhân viên nhận biết phishing, social engineering là vô cùng quan trọng.</p>

<h3>Nemark Digital - Đảm bảo an toàn cho website</h3>
<p>Tại Nemark Digital, bảo mật được tích hợp trong mọi dự án ngay từ giai đoạn thiết kế. Chúng tôi cung cấp dịch vụ bảo trì và giám sát website 24/7, đảm bảo an toàn tuyệt đối cho doanh nghiệp.</p>', '2026-02-20 06:47:08', 'Nemark Digital', '/news/web-security.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (7, 'Xu hướng thiết kế website 2026: AI, Motion Design và trải nghiệm cá nhân hóa', 'Khám phá 7 xu hướng thiết kế website hàng đầu năm 2026: AI-driven design, micro-interactions, dark mode, glassmorphism và thiết kế bền vững. Cập nhật ngay để website doanh nghiệp luôn dẫn đầu thị trường.', '<h2>Xu hướng thiết kế website năm 2026 – Đón đầu để bứt phá</h2>
<p>Năm 2026 đánh dấu bước ngoặt trong ngành thiết kế website khi công nghệ AI, thực tế tăng cường (AR) và trải nghiệm cá nhân hóa trở thành tiêu chuẩn mới. Doanh nghiệp nào cập nhật sớm sẽ có lợi thế cạnh tranh vượt trội trên thị trường số.</p>

<h3>1. AI-Driven Design – Thiết kế website thông minh bằng trí tuệ nhân tạo</h3>
<p>AI không chỉ hỗ trợ mà đang dẫn dắt quy trình thiết kế. Công cụ AI như Figma AI, Adobe Firefly 3.0 giúp tạo layout tự động, tối ưu UX dựa trên dữ liệu hành vi người dùng thời gian thực. Theo Gartner, đến 2026, 60% website doanh nghiệp sẽ tích hợp ít nhất một tính năng AI.</p>
<ul>
<li>Tự động tối ưu bố cục dựa trên heatmap và click tracking</li>
<li>Chatbot AI thông minh tích hợp sẵn tăng tỷ lệ chuyển đổi 35%</li>
<li>Cá nhân hóa nội dung theo phân khúc khách truy cập</li>
<li>A/B testing tự động bằng machine learning</li>
</ul>

<h3>2. Micro-Interactions và Motion Design nâng cao</h3>
<p>Các hiệu ứng chuyển động tinh tế (micro-interactions) giúp website trở nên sống động, tăng thời gian ở lại trang trung bình 40%. Scroll-triggered animations, hover effects, và page transitions mượt mà tạo nên trải nghiệm premium cho người dùng.</p>

<h3>3. Dark Mode chuẩn mực và Thiết kế thích ứng đa nền tảng</h3>
<p>Dark mode đã trở thành tiêu chuẩn bắt buộc. Website cần hỗ trợ tự động chuyển đổi giữa chế độ sáng/tối theo cài đặt hệ thống, đồng thời đảm bảo khả năng truy cập (accessibility) trên mọi thiết bị.</p>

<h3>4. Thiết kế bền vững – Sustainable Web Design</h3>
<p>Green web design đang là xu hướng toàn cầu: tối ưu hiệu suất rendering, giảm carbon footprint của website, sử dụng green hosting. Điều này cũng giúp cải thiện Core Web Vitals và SEO.</p>

<h3>5. Glassmorphism, 3D và Immersive Experience</h3>
<p>Hiệu ứng kính mờ (glassmorphism) kết hợp yếu tố 3D interactive và WebGL tạo giao diện hiện đại, chuyên nghiệp. Công nghệ Three.js và Spline giúp triển khai 3D trên web dễ dàng hơn bao giờ hết.</p>

<h3>6. Variable Fonts và Typography hiện đại</h3>
<p>Variable fonts giảm thời gian tải trang đáng kể trong khi mang lại sự linh hoạt tối đa trong typography. Google Fonts đã hỗ trợ hơn 200 variable fonts miễn phí.</p>

<h3>7. Voice UI và Conversational Design</h3>
<p>Giao diện thoại (Voice UI) đang được tích hợp vào website, phục vụ tìm kiếm bằng giọng nói và điều hướng hands-free.</p>

<h3>Kết luận</h3>
<p>Tại <strong>Nemark Digital</strong>, chúng tôi luôn cập nhật và áp dụng những xu hướng thiết kế mới nhất để đảm bảo website của khách hàng luôn đẹp mắt, hiện đại và hiệu quả. <a href="https://nemarkdigital.com">Liên hệ ngay</a> để được tư vấn miễn phí!</p>', '2026-03-21 11:58:18', 'Nemark Digital', '/news/web-design-trends.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (8, 'SEO 2026: 10 chiến lược tối ưu hóa website giúp tăng thứ hạng Google bền vững', 'Hướng dẫn chi tiết 10 chiến lược SEO hiệu quả nhất năm 2026. Từ Core Web Vitals, AI Search Optimization đến E-E-A-T – cập nhật kỹ thuật giúp website vươn lên top Google bền vững.', '<h2>Chiến lược SEO toàn diện năm 2026 – Từ cơ bản đến nâng cao</h2>
<p>SEO vẫn là kênh marketing digital mang lại ROI cao nhất cho doanh nghiệp, với chi phí thu hút khách hàng thấp hơn 61% so với quảng cáo trả phí. Tuy nhiên, thuật toán Google 2026 ngày càng tinh vi, đòi hỏi chiến lược toàn diện và bài bản.</p>

<h3>1. Core Web Vitals – Nền tảng xếp hạng bắt buộc</h3>
<p>Google xác nhận Core Web Vitals tiếp tục là yếu tố xếp hạng quan trọng nhất năm 2026:</p>
<ul>
<li><strong>LCP (Largest Contentful Paint)</strong>: Thời gian tải nội dung chính < 2.5 giây – tối ưu bằng lazy loading, CDN, image optimization</li>
<li><strong>INP (Interaction to Next Paint)</strong>: Thay thế FID, đo lường responsiveness toàn diện < 200ms</li>
<li><strong>CLS (Cumulative Layout Shift)</strong>: Độ ổn định bố cục < 0.1 – set kích thước cho media, sử dụng font-display swap</li>
</ul>

<h3>2. AI Search Optimization (AIO) – Tối ưu cho AI Overview</h3>
<p>Google AI Overview đã xuất hiện trên 40% kết quả tìm kiếm. Content cần được cấu trúc rõ ràng với schema markup, FAQ schema, và câu trả lời trực tiếp để AI có thể trích xuất.</p>

<h3>3. E-E-A-T: Experience, Expertise, Authoritativeness, Trustworthiness</h3>
<p>Google ưu tiên nội dung từ chuyên gia thực sự. Xây dựng author profiles, case studies, và social proof giúp tăng E-E-A-T score đáng kể.</p>

<h3>4. Local SEO – Chiến lược tiếp cận khách hàng địa phương</h3>
<p>Đối với doanh nghiệp Việt Nam, tối ưu Google Business Profile, thu thập Google Reviews, và xây dựng local citations (Yelp, Foursquare, các danh bạ doanh nghiệp VN) giúp tăng visibility trên kết quả tìm kiếm địa phương.</p>

<h3>5. Video SEO và Visual Search</h3>
<p>Video content tăng trưởng 80% trên Google Search Results. Tối ưu video schema, YouTube SEO, và image alt text cho visual search mang lại traffic đáng kể.</p>

<h3>6. Technical SEO nâng cao</h3>
<p>Crawl budget optimization, internal linking strategy, và XML sitemap động là các yếu tố technical SEO quan trọng cho website lớn.</p>

<h3>Nemark Digital – Đối tác SEO chuyên nghiệp</h3>
<p>Với đội ngũ chuyên gia SEO giàu kinh nghiệm và phương pháp SEO white-hat, Nemark Digital cam kết đưa website doanh nghiệp bạn lên top Google một cách bền vững, an toàn.</p>', '2026-03-21 11:58:18', 'Nemark Digital', '/news/seo-strategy.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (9, 'Chuyển đổi số cho doanh nghiệp SME Việt Nam: Lộ trình 4 bước từ A đến Z', 'Hướng dẫn lộ trình chuyển đổi số cho doanh nghiệp nhỏ và vừa tại Việt Nam năm 2026. Từ website chuyên nghiệp đến automation – tiết kiệm 40% chi phí vận hành và tăng doanh thu 60%.', '<h2>Chuyển đổi số – Cơ hội vàng cho SME Việt Nam năm 2026</h2>
<p>Theo Bộ Thông tin và Truyền thông, hơn 70% doanh nghiệp SME Việt Nam đã bắt đầu chuyển đổi số. Tuy nhiên, chỉ 15% thành công do thiếu lộ trình rõ ràng. Bài viết này cung cấp hướng dẫn chi tiết giúp doanh nghiệp bạn chuyển đổi số hiệu quả.</p>

<h3>Bước 1: Xây dựng website chuyên nghiệp – Nền tảng số đầu tiên</h3>
<p>Website là "trụ sở" số của doanh nghiệp. Một website chuẩn SEO, mobile-responsive và tốc độ cao là bước đầu tiên không thể bỏ qua:</p>
<ul>
<li>Thiết kế responsive hoàn hảo trên mọi thiết bị – mobile, tablet, desktop</li>
<li>Tốc độ tải trang < 3 giây (Google khuyến nghị < 2.5s)</li>
<li>Tích hợp form liên hệ, live chat, và CTA tối ưu chuyển đổi</li>
<li>SSL certificate, HTTPS đảm bảo an toàn bảo mật</li>
<li>CMS dễ sử dụng để doanh nghiệp tự quản lý nội dung</li>
</ul>

<h3>Bước 2: Số hóa quy trình vận hành</h3>
<p>Tự động hóa quản lý đơn hàng, kho hàng, nhân sự, và chăm sóc khách hàng giúp giảm 40% chi phí vận hành và 60% thời gian xử lý.</p>

<h3>Bước 3: Marketing digital đa kênh</h3>
<p>Kết hợp SEO, Google Ads, Social Media Marketing, và Email Marketing tạo hệ thống marketing tự động thu hút khách hàng 24/7.</p>

<h3>Bước 4: Data-driven decision – Ra quyết định dựa trên dữ liệu</h3>
<p>Triển khai Google Analytics 4, CRM system, và dashboard BI giúp đưa ra quyết định kinh doanh chính xác dựa trên dữ liệu thực.</p>

<h3>Chi phí chuyển đổi số – Không đắt như bạn nghĩ</h3>
<p>Nemark Digital cung cấp gói giải pháp chuyển đổi số toàn diện phù hợp cho mọi quy mô, từ startup đến doanh nghiệp vừa, với chi phí tối ưu và hỗ trợ trọn đời.</p>', '2026-03-21 11:58:18', 'Nemark Digital', '/news/digital-transformation.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (10, 'Giải pháp công nghệ cho Startup 2026: Từ MVP đến Product-Market Fit', 'Hướng dẫn lựa chọn giải pháp công nghệ tối ưu cho startup Việt Nam năm 2026. Từ MVP development, tech stack phù hợp đến cloud hosting – tiết kiệm 50% chi phí phát triển sản phẩm.', '<h2>Công nghệ – Yếu tố sống còn của Startup 2026</h2>
<p>Trong hệ sinh thái startup Việt Nam đang bùng nổ với hơn 4,000 startup hoạt động, lựa chọn đúng giải pháp công nghệ có thể quyết định sự thành bại. Bài viết phân tích chi tiết chiến lược tech cho startup ở từng giai đoạn phát triển.</p>

<h3>1. MVP – Minimum Viable Product: Ra mắt thị trường trong 4-6 tuần</h3>
<p>Không cần sản phẩm hoàn hảo. MVP giúp startup validate idea nhanh chóng với chi phí tối thiểu:</p>
<ul>
<li>Xác định 3-5 core features cốt lõi giải quyết pain point chính</li>
<li>Phát triển nhanh với no-code/low-code hoặc framework modern</li>
<li>Thu thập feedback từ 100 early adopters đầu tiên</li>
<li>Iterate nhanh – release cycle 2 tuần/lần</li>
</ul>

<h3>2. Tech Stack 2026 cho Startup Việt Nam</h3>
<ul>
<li><strong>Frontend</strong>: Next.js 15 / Nuxt 4 – SEO-friendly, server-side rendering</li>
<li><strong>Backend</strong>: Node.js / Python FastAPI – linh hoạt, dễ tuyển developer</li>
<li><strong>Database</strong>: MySQL / PostgreSQL + Redis cache</li>
<li><strong>Hosting</strong>: VPS Vietnam (giai đoạn đầu) → Cloud migration khi scale</li>
</ul>

<h3>3. VPS vs Cloud – Lựa chọn tối ưu chi phí</h3>
<p>Startup giai đoạn early-stage nên dùng VPS (tiết kiệm 70% so với AWS/GCP). Migrate lên cloud khi đạt 10,000+ monthly active users.</p>

<h3>4. CI/CD và DevOps tự động</h3>
<p>GitHub Actions + Docker giúp tự động hóa deploy, giảm downtime và tăng tốc iteration speed.</p>

<h3>Nemark Digital – Đồng hành cùng Startup từ ý tưởng đến sản phẩm</h3>
<p>Gói Startup Solutions của Nemark Digital bao gồm: tư vấn tech strategy, thiết kế UI/UX, phát triển MVP, và bảo trì dài hạn – tất cả với chi phí tối ưu cho startup.</p>', '2026-03-21 11:58:18', 'Nemark Digital', '/news/startup-tech.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (11, 'Website vs Mạng xã hội: Tại sao doanh nghiệp cần cả hai để thành công?', 'Phân tích chuyên sâu tại sao doanh nghiệp cần website riêng bên cạnh mạng xã hội. So sánh chi tiết ưu nhược điểm, ROI, và chiến lược kết hợp tối ưu giúp tăng doanh thu 200%.', '<h2>Website vs Mạng xã hội – Bài toán chiến lược cho doanh nghiệp Việt</h2>
<p>Theo khảo sát 2026, 78% doanh nghiệp nhỏ Việt Nam chỉ kinh doanh trên Facebook/Zalo mà không có website. Đây là rủi ro chiến lược lớn khi 85% người tiêu dùng kiểm tra website trước khi quyết định mua hàng.</p>

<h3>1. Quyền sở hữu – Asset số thuộc về bạn</h3>
<ul>
<li>Website là tài sản số 100% thuộc sở hữu doanh nghiệp</li>
<li>Toàn quyền kiểm soát nội dung, giao diện, dữ liệu khách hàng</li>
<li>Không lo thuật toán thay đổi, tài khoản bị khóa, nền tảng ngừng hoạt động</li>
<li>Domain name tạo uy tín thương hiệu: tencongtybạn.com</li>
</ul>

<h3>2. SEO – Nguồn khách hàng miễn phí và bền vững</h3>
<p>Website cho phép tối ưu SEO, xuất hiện khi khách hàng tìm kiếm trên Google. Organic traffic miễn phí, bền vững, và có intent mua hàng cao gấp 5 lần so với social media.</p>

<h3>3. Chuyên nghiệp và uy tín</h3>
<p>92% người tiêu dùng cho rằng doanh nghiệp có website chuyên nghiệp đáng tin cậy hơn. Website thể hiện sự nghiêm túc và cam kết dài hạn.</p>

<h3>4. Data Analytics – Hiểu khách hàng sâu hơn</h3>
<p>Google Analytics 4 cung cấp insights chi tiết: nguồn traffic, hành vi browsing, conversion funnel, customer journey – dữ liệu mà social media không thể cung cấp đầy đủ.</p>

<h3>5. Chiến lược kết hợp tối ưu: Social → Website → Conversion</h3>
<p>Công thức thành công: dùng social media thu hút attention → hướng traffic về website → optimize conversion. Doanh nghiệp áp dụng mô hình này tăng doanh thu trung bình 200%.</p>

<h3>Bắt đầu với Nemark Digital</h3>
<p>Nemark Digital thiết kế website chuyên nghiệp tối ưu SEO và tích hợp social media, giúp doanh nghiệp tận dụng tối đa cả hai kênh. Liên hệ ngay để được tư vấn miễn phí!</p>', '2026-03-21 11:58:18', 'Nemark Digital', '/news/website-vs-social.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (12, 'Bảo mật website 2026: 10 bước bảo vệ doanh nghiệp khỏi tấn công mạng', 'Hướng dẫn toàn diện 10 bước bảo mật website cho doanh nghiệp năm 2026. Từ SSL, WAF đến Zero Trust – bảo vệ website và dữ liệu khách hàng khỏi các mối đe dọa an ninh mạng.', '<h2>Bảo mật website – Đầu tư bảo vệ tài sản số của doanh nghiệp</h2>
<p>Theo VNCERT, năm 2025 Việt Nam ghi nhận hơn 12,000 vụ tấn công website doanh nghiệp, gây thiệt hại trung bình 1.2 tỷ đồng/vụ. Chi phí phòng ngừa chỉ bằng 1/10 chi phí khắc phục – đầu tư bảo mật ngay là quyết định sáng suốt nhất.</p>

<h3>1. SSL/TLS Certificate – Bước đầu tiên bắt buộc</h3>
<p>HTTPS mã hóa dữ liệu truyền tải, được Google ưu tiên xếp hạng. Let\'s Encrypt cung cấp SSL miễn phí cho mọi website.</p>

<h3>2. WAF – Web Application Firewall</h3>
<p>WAF bảo vệ khỏi SQL injection, XSS, DDoS. Cloudflare Free Plan đã bao gồm WAF cơ bản cho website.</p>

<h3>3. Cập nhật thường xuyên CMS, plugins, dependencies</h3>
<p>80% lỗ hổng bảo mật đến từ phần mềm lỗi thời. Thiết lập auto-update và monitoring vulnerability alerts.</p>

<h3>4. Xác thực mạnh: 2FA + Password Policy</h3>
<p>Bắt buộc 2FA cho tất cả admin accounts. Password tối thiểu 12 ký tự kết hợp chữ, số, ký tự đặc biệt.</p>

<h3>5. Backup tự động 3-2-1</h3>
<p>3 bản backup, 2 loại storage khác nhau, 1 bản off-site. Kiểm tra restore định kỳ hàng tháng.</p>

<h3>6. Principle of Least Privilege</h3>
<p>Cấp quyền tối thiểu cần thiết. Xóa tài khoản không sử dụng ngay lập tức.</p>

<h3>7. Security Monitoring 24/7</h3>
<p>Thiết lập uptime monitoring, intrusion detection, và real-time alerts cho hoạt động bất thường.</p>

<h3>8-10. Input Validation, CDN Protection, và Security Training</h3>
<p>Validate mọi form input, sử dụng CDN chống DDoS, và đào tạo nhân viên nhận biết phishing – con người là mắt xích yếu nhất.</p>

<h3>Nemark Digital – Bảo mật tích hợp trong mọi dự án</h3>
<p>Tại Nemark Digital, bảo mật được thiết kế từ đầu (Security by Design). Chúng tôi cung cấp dịch vụ bảo trì và giám sát website 24/7.</p>', '2026-03-21 11:58:18', 'Nemark Digital', '/news/web-security.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (13, 'Thiết kế website thương mại điện tử 2026: Tối ưu UX để tăng tỷ lệ chuyển đổi 300%', 'Hướng dẫn thiết kế website thương mại điện tử chuẩn UX năm 2026. 8 nguyên tắc tối ưu trải nghiệm mua sắm online giúp tăng conversion rate lên 300% và giảm tỷ lệ bỏ giỏ hàng.', '<h2>Website thương mại điện tử – Chìa khóa tăng trưởng doanh thu online</h2>
<p>Thị trường e-commerce Việt Nam 2026 đạt 25 tỷ USD, tăng trưởng 20% so với năm trước. Tuy nhiên, tỷ lệ bỏ giỏ hàng trung bình lên tới 70%. Thiết kế UX tốt có thể giảm con số này xuống dưới 30%.</p>

<h3>1. Tốc độ tải trang – Yếu tố sống còn</h3>
<p>Mỗi giây chậm = giảm 7% conversion. Website e-commerce cần tải < 2 giây trên mobile. Sử dụng CDN, lazy loading, image optimization (WebP/AVIF).</p>

<h3>2. Mobile-First Checkout</h3>
<p>75% giao dịch online tại Việt Nam thực hiện qua mobile. Thiết kế checkout flow tối giản: 1-page checkout, autofill, nhiều phương thức thanh toán (VNPay, MoMo, ZaloPay).</p>

<h3>3. Product Page tối ưu chuyển đổi</h3>
<ul>
<li>Ảnh sản phẩm chất lượng cao, zoom 360°, video review</li>
<li>Social proof: đánh giá khách hàng, số lượng đã bán</li>
<li>CTA button nổi bật, urgency (còn X sản phẩm)</li>
<li>Size guide, comparison table, FAQ section</li>
</ul>

<h3>4. Smart Search và Product Discovery</h3>
<p>AI-powered search với autocomplete, visual search, và personalized recommendations tăng average order value 25%.</p>

<h3>5. Trust Signals xuyên suốt</h3>
<p>Chính sách đổi trả, chứng chỉ bảo mật, hotline hỗ trợ, và testimonials xây dựng niềm tin – yếu tố quyết định mua hàng.</p>

<h3>6. Remarketing và Cart Recovery</h3>
<p>Email/SMS nhắc giỏ hàng bị bỏ, push notification sale, và retargeting ads thu hồi 15-25% doanh thu bị mất.</p>

<h3>Nemark Digital – Chuyên gia thiết kế website e-commerce</h3>
<p>Chúng tôi đã thiết kế hơn 200 website thương mại điện tử thành công, tăng trung bình 300% conversion rate cho khách hàng. Liên hệ ngay để biến website của bạn thành cỗ máy bán hàng!</p>', '2026-03-21 11:58:19', 'Nemark Digital', '/news/ecommerce-trends.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (14, 'Thiết kế website Mobile-First: Tại sao 85% doanh nghiệp cần ưu tiên di động?', 'Hướng dẫn thiết kế website Mobile-First chuẩn Google năm 2026. Tại sao mobile-first indexing quan trọng, 6 nguyên tắc thiết kế responsive và cách tối ưu trải nghiệm mobile.', '<h2>Mobile-First Design – Tiêu chuẩn bắt buộc năm 2026</h2>
<p>Theo Statcounter, 72% traffic internet tại Việt Nam đến từ mobile. Google đã chuyển hoàn toàn sang Mobile-First Indexing, nghĩa là phiên bản mobile quyết định thứ hạng SEO của website. Doanh nghiệp không có website mobile-friendly đang mất 72% khách hàng tiềm năng.</p>

<h3>1. Mobile-First Indexing – Google đánh giá mobile trước</h3>
<p>Từ 2024, Google hoàn toàn crawl và index phiên bản mobile của website. Nếu website mobile kém, thứ hạng desktop cũng bị ảnh hưởng nghiêm trọng.</p>

<h3>2. 6 nguyên tắc thiết kế Mobile-First</h3>
<ul>
<li><strong>Content Priority</strong>: Ưu tiên nội dung quan trọng nhất lên đầu màn hình mobile</li>
<li><strong>Touch-Friendly</strong>: Button tối thiểu 44x44px, khoảng cách giữa các link</li>
<li><strong>Fast Loading</strong>: AMP, lazy loading, critical CSS inline</li>
<li><strong>Readable Typography</strong>: Font size tối thiểu 16px, line height 1.5</li>
<li><strong>Simplified Navigation</strong>: Hamburger menu, sticky header, bottom nav</li>
<li><strong>Thumb Zone Design</strong>: CTA và navigation trong vùng ngón cái dễ chạm</li>
</ul>

<h3>3. Progressive Web App (PWA) – App experience trên web</h3>
<p>PWA mang trải nghiệm native app lên mobile web: offline mode, push notification, home screen install. Chi phí phát triển PWA chỉ bằng 1/5 native app.</p>

<h3>4. Responsive Images và Adaptive Loading</h3>
<p>Sử dụng srcset, picture element, và adaptive loading để phục vụ ảnh đúng kích thước cho từng thiết bị, tiết kiệm 60% bandwidth.</p>

<h3>5. Mobile UX Metrics cần theo dõi</h3>
<p>Bounce rate mobile, time on page, scroll depth, và CTA click-through rate – các KPI quan trọng đo lường hiệu quả UX mobile.</p>

<h3>Nemark Digital – Expert trong thiết kế Mobile-First</h3>
<p>100% website do Nemark Digital thiết kế đều đạt chuẩn Mobile-First, PageSpeed Score 90+. Kiểm tra miễn phí website của bạn tại nemarkdigital.com.</p>', '2026-03-21 11:58:19', 'Nemark Digital', '/news/mobile-first-design.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (15, 'Hướng dẫn chọn tên miền và hosting cho doanh nghiệp: Từ A đến Z năm 2026', 'Hướng dẫn đầy đủ cách chọn tên miền (domain) và hosting phù hợp cho doanh nghiệp Việt Nam 2026. So sánh chi tiết shared hosting, VPS, cloud hosting và tiêu chí chọn domain chuẩn SEO.', '<h2>Tên miền và Hosting – Nền tảng kỹ thuật cho website doanh nghiệp</h2>
<p>Tên miền và hosting là hai yếu tố kỹ thuật nền tảng quyết định sự thành công của website. Lựa chọn sai có thể ảnh hưởng nghiêm trọng đến tốc độ, bảo mật, SEO và trải nghiệm người dùng.</p>

<h3>Phần 1: Chọn tên miền (Domain) chuẩn</h3>
<h4>Tiêu chí chọn domain hiệu quả:</h4>
<ul>
<li><strong>Ngắn gọn, dễ nhớ</strong>: Tối đa 15 ký tự, không gạch ngang</li>
<li><strong>Chứa keyword</strong>: thietkeweb-[tenconty].com giúp SEO tốt hơn</li>
<li><strong>Đuôi phù hợp</strong>: .com (quốc tế), .vn (Việt Nam), .com.vn (doanh nghiệp VN)</li>
<li><strong>Brandable</strong>: Dễ phát âm, không trùng thương hiệu khác</li>
</ul>

<h4>Bảng giá tên miền phổ biến 2026:</h4>
<p>.com: từ 280.000đ/năm | .vn: từ 450.000đ/năm | .com.vn: từ 350.000đ/năm | .net: từ 320.000đ/năm</p>

<h3>Phần 2: Chọn Hosting phù hợp</h3>
<h4>So sánh các loại hosting:</h4>
<ul>
<li><strong>Shared Hosting</strong> (200-500k/năm): Phù hợp website nhỏ, < 1,000 visitors/ngày</li>
<li><strong>VPS</strong> (500k-2tr/tháng): Phù hợp website vừa, kiểm soát tốt, scalable</li>
<li><strong>Cloud Hosting</strong> (1-10tr/tháng): Cho website lớn, auto-scaling, high availability</li>
<li><strong>Dedicated Server</strong> (5-20tr/tháng): Website enterprise, toàn quyền kiểm soát</li>
</ul>

<h3>Phần 3: Tiêu chí chọn nhà cung cấp Hosting VN</h3>
<p>Uptime 99.9%+, datacenter tại Việt Nam, support 24/7, backup tự động, và SSL miễn phí là các tiêu chí bắt buộc.</p>

<h3>Nemark Digital – Tặng domain + hosting khi thiết kế website</h3>
<p>Tất cả gói thiết kế website của Nemark Digital đều bao gồm tên miền .com và hosting 4GB miễn phí năm đầu. Liên hệ ngay để được tư vấn!</p>', '2026-03-21 11:58:19', 'Nemark Digital', '/news/domain-hosting-guide.png');
INSERT INTO `Blogs` (`id`, `title`, `meta_des`, `main_content`, `created_at`, `created_by`, `image_url`) VALUES (16, 'AI và Automation trong Digital Marketing 2026: Cách doanh nghiệp Việt tận dụng', 'Phân tích xu hướng AI và tự động hóa trong digital marketing 2026. Từ chatbot AI, content automation đến predictive analytics – hướng dẫn ứng dụng thực tế cho doanh nghiệp Việt Nam.', '<h2>AI Marketing 2026 – Cuộc cách mạng tiếp thị số tại Việt Nam</h2>
<p>AI đang thay đổi hoàn toàn cục diện digital marketing. Theo McKinsey, doanh nghiệp áp dụng AI marketing tăng doanh thu 20-30% và giảm chi phí marketing 15%. Tại Việt Nam, xu hướng này đang tăng tốc mạnh mẽ trong năm 2026.</p>

<h3>1. AI Chatbot – Bán hàng và CSKH 24/7</h3>
<p>Chatbot AI thế hệ mới (GPT-5, Gemini 3.1) có khả năng hiểu ngữ cảnh tiếng Việt chính xác, tư vấn sản phẩm, xử lý đơn hàng, và giải quyết khiếu nại tự động:</p>
<ul>
<li>Giảm 70% thời gian phản hồi khách hàng</li>
<li>Tăng 40% tỷ lệ chuyển đổi từ visitor thành lead</li>
<li>Hoạt động 24/7 không cần nhân sự trực ca đêm</li>
</ul>

<h3>2. Content Automation – Tạo nội dung quy mô lớn</h3>
<p>AI giúp tạo content marketing (blog, social posts, email) nhanh gấp 10 lần. Tuy nhiên, cần human review để đảm bảo chất lượng và tính chính xác – AI là trợ lý, không thay thế content creator.</p>

<h3>3. Predictive Analytics – Dự đoán hành vi khách hàng</h3>
<p>Machine learning phân tích dữ liệu lịch sử để dự đoán thời điểm mua hàng, sản phẩm phù hợp, và nguy cơ churn. Giúp tối ưu hóa chiến dịch marketing chính xác đến từng cá nhân.</p>

<h3>4. Marketing Automation Platform</h3>
<p>Tự động hóa email workflow, lead scoring, social posting, và reporting. HubSpot, ActiveCampaign, và các giải pháp Việt Nam như LadiPage đang được ưa chuộng.</p>

<h3>5. AI trong SEO và Google Ads</h3>
<p>Smart bidding, automated ad copy, và AI-powered keyword research giúp tối ưu ROI quảng cáo tự động. Performance Max campaigns của Google sử dụng AI toàn diện.</p>

<h3>6. Personalization at Scale</h3>
<p>AI cho phép cá nhân hóa trải nghiệm cho từng khách truy cập: homepage dynamic, recommended products, email content – tăng engagement 60%.</p>

<h3>Nemark Digital – Tích hợp AI vào website và marketing</h3>
<p>Nemark Digital cung cấp giải pháp tích hợp AI chatbot, marketing automation, và analytics dashboard vào website doanh nghiệp. Liên hệ ngay để demo miễn phí!</p>', '2026-03-21 11:58:19', 'Nemark Digital', '/news/ai-digital-marketing.png');

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Contents`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Contents`;
CREATE TABLE `Contents` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `content_code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `content_value` text COLLATE utf8mb4_unicode_ci,
  `description` text COLLATE utf8mb4_unicode_ci,
  `type` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `env_public` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`),
  KEY `Contents_content_code_idx` (`content_code`),
  KEY `Contents_type_idx` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Contents` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Contracts`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Contracts`;
CREATE TABLE `Contracts` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `employee_id` int(11) NOT NULL,
  `contract_type` enum('indefinite','definite','seasonal','probation') COLLATE utf8mb4_unicode_ci DEFAULT 'definite',
  `contract_number` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `start_date` date NOT NULL,
  `end_date` date DEFAULT NULL,
  `salary` decimal(15,0) DEFAULT '0',
  `status` enum('active','expired','terminated','pending') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
  `file_url` varchar(1000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `employee_id` (`employee_id`),
  CONSTRAINT `Contracts_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `Employees` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Contracts` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Conversations`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Conversations`;
CREATE TABLE `Conversations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Conversations` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `CustomerInfomations`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `CustomerInfomations`;
CREATE TABLE `CustomerInfomations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `fullname` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone_number` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_message` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `product` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `CustomerInfomations` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Customer_Sessions`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Customer_Sessions`;
CREATE TABLE `Customer_Sessions` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `customer_id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `session_token` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `expires_at` datetime(3) NOT NULL,
  `ip_address` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `is_valid` tinyint(1) NOT NULL DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `Customer_Sessions_session_token_key` (`session_token`),
  KEY `Customer_Sessions_customer_id_idx` (`customer_id`),
  KEY `Customer_Sessions_session_token_idx` (`session_token`),
  KEY `Customer_Sessions_expires_at_idx` (`expires_at`),
  CONSTRAINT `Customer_Sessions_customer_id_fkey` FOREIGN KEY (`customer_id`) REFERENCES `Customers` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Customer_Sessions` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Customers`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Customers`;
CREATE TABLE `Customers` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password_hash` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `company_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `avatar_url` text COLLATE utf8mb4_unicode_ci,
  `is_verified` tinyint(1) NOT NULL DEFAULT '0',
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `verified_at` datetime(3) DEFAULT NULL,
  `affiliate_code` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `referred_by` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `referral_code` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `balance` decimal(15,2) NOT NULL DEFAULT '0.00',
  `total_deposits` decimal(15,2) NOT NULL DEFAULT '0.00',
  `total_withdrawals` decimal(15,2) NOT NULL DEFAULT '0.00',
  `last_login` datetime(3) DEFAULT NULL,
  `login_count` int(11) NOT NULL DEFAULT '0',
  `metadata` json DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Customers_email_key` (`email`),
  UNIQUE KEY `Customers_referral_code_key` (`referral_code`),
  KEY `Customers_email_idx` (`email`),
  KEY `Customers_affiliate_code_idx` (`affiliate_code`),
  KEY `Customers_referred_by_idx` (`referred_by`),
  KEY `Customers_referral_code_idx` (`referral_code`),
  CONSTRAINT `Customers_affiliate_code_fkey` FOREIGN KEY (`affiliate_code`) REFERENCES `Affiliate_Tiers` (`code`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Customers_referred_by_fkey` FOREIGN KEY (`referred_by`) REFERENCES `Customers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Customers` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Employees`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Employees`;
CREATE TABLE `Employees` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `full_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `position` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `department` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `employment_type` enum('fulltime','parttime') COLLATE utf8mb4_unicode_ci DEFAULT 'fulltime',
  `id_card_number` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `date_of_birth` date DEFAULT NULL,
  `address` text COLLATE utf8mb4_unicode_ci,
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `salary` decimal(15,0) DEFAULT '0',
  `bank_account` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `bank_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payment_method` enum('company_bank','personal_transfer','cash') COLLATE utf8mb4_unicode_ci DEFAULT 'company_bank',
  `profile_image_url` varchar(1000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `status` enum('active','inactive','probation','on_leave') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Employees` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `FAQs`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `FAQs`;
CREATE TABLE `FAQs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `Question` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `Answer` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `page` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FAQs_page_idx` (`page`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `FAQs` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `FinancialRecords`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `FinancialRecords`;
CREATE TABLE `FinancialRecords` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `category` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `record_type` enum('income','expense') COLLATE utf8mb4_unicode_ci NOT NULL,
  `amount` decimal(15,0) NOT NULL DEFAULT '0',
  `description` text COLLATE utf8mb4_unicode_ci,
  `record_date` date NOT NULL,
  `website_source` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payment_method` enum('company_bank','personal_bank','cash','online') COLLATE utf8mb4_unicode_ci DEFAULT 'company_bank',
  `receipt_url` varchar(1000) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `FinancialRecords` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Forms`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Forms`;
CREATE TABLE `Forms` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `full_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `phone_number` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `product_id` int(11) DEFAULT NULL,
  `contact_content` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`),
  KEY `Forms_product_id_idx` (`product_id`),
  KEY `Forms_email_idx` (`email`),
  CONSTRAINT `Forms_product_id_fkey` FOREIGN KEY (`product_id`) REFERENCES `Products` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Forms` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Images`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Images`;
CREATE TABLE `Images` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `image_code` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image_url` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `env_public` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`),
  KEY `Images_image_code_idx` (`image_code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Images` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `InsuranceRecords`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `InsuranceRecords`;
CREATE TABLE `InsuranceRecords` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `employee_id` int(11) NOT NULL,
  `insurance_code` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `insurance_type` enum('bhxh','bhyt','bhtn','all') COLLATE utf8mb4_unicode_ci DEFAULT 'all',
  `monthly_employee` decimal(15,0) DEFAULT '0',
  `monthly_employer` decimal(15,0) DEFAULT '0',
  `start_date` date DEFAULT NULL,
  `end_date` date DEFAULT NULL,
  `status` enum('active','inactive','pending','overdue') COLLATE utf8mb4_unicode_ci DEFAULT 'pending',
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `employee_id` (`employee_id`),
  CONSTRAINT `InsuranceRecords_ibfk_1` FOREIGN KEY (`employee_id`) REFERENCES `Employees` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `InsuranceRecords` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `LegalChecklistItems`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `LegalChecklistItems`;
CREATE TABLE `LegalChecklistItems` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `category` enum('nhan_su','thue','bhxh','giay_phep','tuan_thu','khac') COLLATE utf8mb4_unicode_ci DEFAULT 'khac',
  `deadline` date DEFAULT NULL,
  `recurring` enum('none','monthly','quarterly','yearly') COLLATE utf8mb4_unicode_ci DEFAULT 'none',
  `status` enum('pending','in_progress','completed','overdue') COLLATE utf8mb4_unicode_ci DEFAULT 'pending',
  `priority` enum('critical','high','medium','low') COLLATE utf8mb4_unicode_ci DEFAULT 'medium',
  `assigned_to` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `notes` text COLLATE utf8mb4_unicode_ci,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=37 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dữ liệu khởi tạo cho bảng: `LegalChecklistItems` (26 bản ghi)
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (11, 'Lập HĐLĐ cho toàn bộ nhân sự chính thức', 'Tất cả 5-6 nhân sự full-time cần có HĐLĐ hợp lệ theo Bộ luật Lao động', 'nhan_su', '2026-03-30 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (12, 'Lập HĐLĐ cho 10 nhân sự part-time', 'Từ 01/01/2026, HĐ từ 1 tháng trở lên phải tham gia BHTN. Cần HĐLĐ cho tất cả part-time', 'nhan_su', '2026-03-30 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (13, 'Thu thập hồ sơ nhân sự đầy đủ', 'CCCD, sơ yếu lý lịch, giấy khám sức khỏe, ảnh thẻ cho toàn bộ nhân sự', 'nhan_su', '2026-03-30 17:00:00', 'none', 'pending', 'high', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (14, 'Đăng ký BHXH cho nhân sự part-time', 'Từ 01/07/2025, part-time/thời vụ BẮT BUỘC đóng BHXH (NLĐ 8%, NSDLĐ 17.5%)', 'bhxh', '2026-03-30 17:00:00', 'monthly', 'pending', 'critical', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (15, 'Nộp BHXH giám đốc hàng tháng', 'Giám đốc dù không hưởng lương vẫn BẮT BUỘC đóng BHXH ~1.850.000đ/tháng', 'bhxh', '2026-03-19 17:00:00', 'monthly', 'pending', 'high', 'Kế toán', NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (16, 'Chuyển giao dịch sang STK công ty', 'Từ 01/03/2026, Thông tư 25/2025 CẤM dùng STK cá nhân cho kinh doanh', 'tuan_thu', '2026-03-14 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (17, 'Kê khai thuế hàng quý Q1/2026', 'Nộp tờ khai thuế GTGT, TNCN quý 1 năm 2026', 'thue', '2026-04-29 17:00:00', 'quarterly', 'pending', 'high', 'Kế toán', NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (18, 'Đăng ký Bộ Công Thương cho website TMĐT', 'Tất cả website bán hàng cần đăng ký với Bộ Công Thương', 'giay_phep', '2026-04-29 17:00:00', 'none', 'pending', 'high', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (19, 'Giải quyết vấn đề MST chủ nhà', 'Chủ nhà không có MST → 2026 có thể không được khấu trừ chi phí thuê 10tr/tháng', 'thue', '2026-06-29 17:00:00', 'none', 'pending', 'medium', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (20, 'Gỡ bỏ mã nguồn game vi phạm bản quyền', 'NRO, NSO, clone game trên huymetv.com vi phạm SHTT, rủi ro hình sự', 'tuan_thu', '2026-03-09 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (21, 'Tách branding Nemark khỏi hoạt động rủi ro', 'Không gắn thương hiệu Nemark lên website bán tài khoản/game clone', 'tuan_thu', '2026-03-14 17:00:00', 'none', 'pending', 'critical', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (22, 'Cập nhật HĐLĐ điện tử theo quy định mới', 'Từ 01/01/2026, HĐLĐ điện tử có giá trị pháp lý như văn bản giấy', 'nhan_su', '2026-06-29 17:00:00', 'none', 'pending', 'medium', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (23, 'Luật Bảo vệ Dữ liệu Cá nhân 2025', 'Có hiệu lực 01/01/2026 - cần review chính sách bảo mật dữ liệu NLĐ', 'tuan_thu', '2026-06-29 17:00:00', 'none', 'pending', 'medium', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (24, 'Lập HĐLĐ cho toàn bộ nhân sự chính thức', 'Tất cả 5-6 nhân sự full-time cần có HĐLĐ hợp lệ theo Bộ luật Lao động', 'nhan_su', '2026-03-30 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (25, 'Lập HĐLĐ cho 10 nhân sự part-time', 'Từ 01/01/2026, HĐ từ 1 tháng trở lên phải tham gia BHTN. Cần HĐLĐ cho tất cả part-time', 'nhan_su', '2026-03-30 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (26, 'Thu thập hồ sơ nhân sự đầy đủ', 'CCCD, sơ yếu lý lịch, giấy khám sức khỏe, ảnh thẻ cho toàn bộ nhân sự', 'nhan_su', '2026-03-30 17:00:00', 'none', 'pending', 'high', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (27, 'Đăng ký BHXH cho nhân sự part-time', 'Từ 01/07/2025, part-time/thời vụ BẮT BUỘC đóng BHXH (NLĐ 8%, NSDLĐ 17.5%)', 'bhxh', '2026-03-30 17:00:00', 'monthly', 'pending', 'critical', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (28, 'Nộp BHXH giám đốc hàng tháng', 'Giám đốc dù không hưởng lương vẫn BẮT BUỘC đóng BHXH ~1.850.000đ/tháng', 'bhxh', '2026-03-19 17:00:00', 'monthly', 'pending', 'high', 'Kế toán', NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (29, 'Chuyển giao dịch sang STK công ty', 'Từ 01/03/2026, Thông tư 25/2025 CẤM dùng STK cá nhân cho kinh doanh', 'tuan_thu', '2026-03-14 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (30, 'Kê khai thuế hàng quý Q1/2026', 'Nộp tờ khai thuế GTGT, TNCN quý 1 năm 2026', 'thue', '2026-04-29 17:00:00', 'quarterly', 'pending', 'high', 'Kế toán', NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (31, 'Đăng ký Bộ Công Thương cho website TMĐT', 'Tất cả website bán hàng cần đăng ký với Bộ Công Thương', 'giay_phep', '2026-04-29 17:00:00', 'none', 'pending', 'high', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (32, 'Giải quyết vấn đề MST chủ nhà', 'Chủ nhà không có MST → 2026 có thể không được khấu trừ chi phí thuê 10tr/tháng', 'thue', '2026-06-29 17:00:00', 'none', 'pending', 'medium', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (33, 'Gỡ bỏ mã nguồn game vi phạm bản quyền', 'NRO, NSO, clone game trên huymetv.com vi phạm SHTT, rủi ro hình sự', 'tuan_thu', '2026-03-09 17:00:00', 'none', 'pending', 'critical', 'Mai Tiến Đức', NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (34, 'Tách branding Nemark khỏi hoạt động rủi ro', 'Không gắn thương hiệu Nemark lên website bán tài khoản/game clone', 'tuan_thu', '2026-03-14 17:00:00', 'none', 'pending', 'critical', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (35, 'Cập nhật HĐLĐ điện tử theo quy định mới', 'Từ 01/01/2026, HĐLĐ điện tử có giá trị pháp lý như văn bản giấy', 'nhan_su', '2026-06-29 17:00:00', 'none', 'pending', 'medium', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `LegalChecklistItems` (`id`, `title`, `description`, `category`, `deadline`, `recurring`, `status`, `priority`, `assigned_to`, `notes`, `created_at`, `updated_at`) VALUES (36, 'Luật Bảo vệ Dữ liệu Cá nhân 2025', 'Có hiệu lực 01/01/2026 - cần review chính sách bảo mật dữ liệu NLĐ', 'tuan_thu', '2026-06-29 17:00:00', 'none', 'pending', 'medium', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `MessageImages`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `MessageImages`;
CREATE TABLE `MessageImages` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `message_id` int(11) NOT NULL,
  `img_url` varchar(1000) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  KEY `message_id` (`message_id`),
  CONSTRAINT `MessageImages_ibfk_1` FOREIGN KEY (`message_id`) REFERENCES `Messages` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `MessageImages` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Messages`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Messages`;
CREATE TABLE `Messages` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `conversation_id` int(11) NOT NULL,
  `send_by` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `send_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `is_read` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`id`),
  KEY `conversation_id` (`conversation_id`),
  CONSTRAINT `Messages_ibfk_1` FOREIGN KEY (`conversation_id`) REFERENCES `Conversations` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Messages` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Options`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Options`;
CREATE TABLE `Options` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `option_code` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `option_value` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `option_code` (`option_code`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dữ liệu khởi tạo cho bảng: `Options` (19 bản ghi)
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (1, 'BANK_ID', 'MB', 'Mã ngân hàng (MB, VCB, TCB...)');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (2, 'BANK_NAME', 'MBBank (Ngân Hàng Quân Đội)', 'Tên hiển thị của ngân hàng');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (3, 'BANK_ACCOUNT_NO', '070028386', 'Số tài khoản thụ hưởng chính thức');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (4, 'BANK_ACCOUNT_NAME', 'PHAM TRONG DUONG', 'Tên chủ tài khoản ngân hàng');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (5, 'BANK_API_TOKEN', '6ae3dfd7d46966bf99a733fb2af34ac2', 'Token API SieuthiCode kiểm tra biến động số dư');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (6, 'BANK_API_URL', 'https://api.sieuthicode.net/historyapimbbank/6ae3dfd7d46966bf99a733fb2af34ac2', 'URL API SieuthiCode');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (7, 'VND_EXCHANGE_RATE', '25400', 'Tỷ giá quy đổi USD sang VND');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (8, 'BINANCE_USDT_ADDRESS', 'TYyTFMozHeEbHoj1uHUh5NYUC95nhFLnp8', 'Địa chỉ ví USDT nạp tiền');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (9, 'BINANCE_NETWORK', 'TRX Tron (TRC20)', 'Mạng lưới chuyển USDT');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (10, 'PAYPAL_RECEIVER_EMAIL', 'mtienduc@gmail.com', 'Email tài khoản PayPal nhận thanh toán quốc tế');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (11, 'COMPANY_NAME', 'Nemark Digital Solutions', 'Tên công ty / thương hiệu');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (12, 'HOTLINE', '0566 229 321', 'Hotline tư vấn hỗ trợ 24/7');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (13, 'ZALO_PHONE', '0566 229 321', 'Số điện thoại Zalo tư vấn');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (14, 'SUPPORT_EMAIL', 'support@nemarkdigital.com', 'Email tiếp nhận liên hệ');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (15, 'TELEGRAM_BOT_USERNAME', '@cloudfy07', 'Username Telegram tiếp nhận lead');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (16, 'TELEGRAM_BOT_TOKEN', '8929035292:AAGWiwOjJTPyghOus6INw5xtqQ-VLdodCDw', 'Token bot Telegram gửi thông báo');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (17, 'ADMIN_TELEGRAM_ID', '8285750955', 'Chat ID Telegram của Admin nhận alert');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (18, 'SITE_TITLE', 'Nemark - Thiết Kế Website & Giải Pháp Công Nghệ Số', 'Tiêu đề website SEO mặc định');
INSERT INTO `Options` (`id`, `option_code`, `option_value`, `description`) VALUES (19, 'SITE_DESCRIPTION', 'Thiết kế Website chuẩn UX/UI, tối ưu chuyển đổi, nâng tầm thương hiệu doanh nghiệp', 'Mô tả meta SEO website');

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `PasswordResetTokens`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `PasswordResetTokens`;
CREATE TABLE `PasswordResetTokens` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `admin_id` int(11) NOT NULL,
  `token` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `expires_at` datetime NOT NULL,
  `used` tinyint(1) DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `token` (`token`),
  KEY `admin_id` (`admin_id`),
  CONSTRAINT `PasswordResetTokens_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `Admins` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `PasswordResetTokens` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Pricing_Plans`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Pricing_Plans`;
CREATE TABLE `Pricing_Plans` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) NOT NULL,
  `code` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `monthly_price` decimal(15,2) NOT NULL,
  `yearly_price` decimal(15,2) DEFAULT NULL,
  `transaction_limit` int(11) DEFAULT NULL,
  `api_rate_limit` int(11) NOT NULL DEFAULT '100',
  `max_api_keys` int(11) NOT NULL DEFAULT '3',
  `features` json DEFAULT NULL,
  `supported_banks` json DEFAULT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT '1',
  `is_popular` tinyint(1) NOT NULL DEFAULT '0',
  `display_order` int(11) NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `Pricing_Plans_code_key` (`code`),
  KEY `Pricing_Plans_code_idx` (`code`),
  KEY `Pricing_Plans_is_active_idx` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Pricing_Plans` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Products`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Products`;
CREATE TABLE `Products` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `product_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `slug` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `display` tinyint(1) DEFAULT '1',
  `is_deleted` tinyint(1) DEFAULT '0',
  `short_description` text COLLATE utf8mb4_unicode_ci,
  `image_url` text COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Products_slug_key` (`slug`),
  KEY `Products_slug_idx` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Products` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `RiskItems`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `RiskItems`;
CREATE TABLE `RiskItems` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `title` varchar(500) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `category` enum('phap_ly','tai_chinh','nhan_su','van_hanh','uy_tin','khac') COLLATE utf8mb4_unicode_ci DEFAULT 'khac',
  `severity` enum('critical','high','medium','low') COLLATE utf8mb4_unicode_ci DEFAULT 'medium',
  `likelihood` enum('very_likely','likely','possible','unlikely') COLLATE utf8mb4_unicode_ci DEFAULT 'possible',
  `impact` enum('catastrophic','major','moderate','minor') COLLATE utf8mb4_unicode_ci DEFAULT 'moderate',
  `mitigation_plan` text COLLATE utf8mb4_unicode_ci,
  `status` enum('active','mitigated','accepted','resolved') COLLATE utf8mb4_unicode_ci DEFAULT 'active',
  `owner` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deadline` date DEFAULT NULL,
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dữ liệu khởi tạo cho bảng: `RiskItems` (16 bản ghi)
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (1, 'Bán mã nguồn game private server (NRO/NSO)', 'Vi phạm bản quyền SHTT game TeamObi. Luật SHTT sửa đổi 2025 (hiệu lực 04/2026) xử lý như trộm cắp', 'phap_ly', 'critical', 'very_likely', 'catastrophic', 'Gỡ bỏ ngay toàn bộ mã nguồn game clone khỏi huymetv.com', 'active', 'Mai Tiến Đức', '2026-03-09 17:00:00', '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (2, 'Sử dụng STK cá nhân cho kinh doanh', 'Thông tư 25/2025 cấm từ 01/03/2026. Cơ quan thuế liên kết ngân hàng → phát hiện nhanh', 'tai_chinh', 'critical', 'very_likely', 'major', 'Chuyển toàn bộ giao dịch sang STK công ty Nemark', 'active', 'Mai Tiến Đức', '2026-03-14 17:00:00', '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (3, 'Không có HĐLĐ cho nhân sự', '5-6 nhân sự chính thức + 10 part-time không có HĐLĐ. Tai nạn LĐ → GĐ chịu trách nhiệm cá nhân', 'nhan_su', 'critical', 'likely', 'catastrophic', 'Lập HĐLĐ ngay cho toàn bộ nhân sự', 'active', 'Mai Tiến Đức', '2026-03-30 17:00:00', '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (4, 'Không đóng BHXH cho part-time', 'Từ 07/2025 bắt buộc. Truy đóng + lãi 0.03%/ngày + phạt 12-15% tổng số chưa đóng', 'tai_chinh', 'high', 'likely', 'major', 'Đăng ký BHXH cho toàn bộ part-time, truy đóng từ thời điểm bắt buộc', 'active', NULL, '2026-03-30 17:00:00', '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (5, 'Branding Nemark trên website rủi ro', 'Gắn thương hiệu Nemark lên 5+ website bán sản phẩm rủi ro → liên đới trách nhiệm pháp lý', 'uy_tin', 'high', 'likely', 'major', 'Tách branding, tạo thương hiệu riêng cho hoạt động rủi ro', 'active', NULL, '2026-03-14 17:00:00', '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (6, 'Bán tài khoản YT Premium/ChatGPT Plus', 'Vi phạm ToS Google/OpenAI. Pháp luật VN chưa công nhận tài khoản online là tài sản', 'phap_ly', 'medium', 'possible', 'moderate', 'Chuyển sang mô hình đại lý/reseller chính thức hoặc affiliate', 'active', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (7, 'Mặt bằng chủ nhà không có MST', 'Chi phí 10tr/tháng = 120tr/năm có thể không được khấu trừ thuế TNDN từ 2026', 'tai_chinh', 'medium', 'possible', 'moderate', 'Thuyết phục chủ nhà đăng ký MST hoặc tìm phương án thay thế', 'active', NULL, '2026-06-29 17:00:00', '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (8, 'Kế toán thuê ngoài — thiếu kiểm soát', 'Chỉ có 1 bạn nội bộ hỗ trợ giấy tờ, kế toán thuê ngoài → khó kiểm soát', 'van_hanh', 'medium', 'possible', 'moderate', 'Thuê kế toán nội bộ hoặc tăng cường giám sát kế toán ngoài', 'active', NULL, NULL, '2026-03-02 13:50:21', '2026-03-02 13:50:21');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (9, 'Bán mã nguồn game private server (NRO/NSO)', 'Vi phạm bản quyền SHTT game TeamObi. Luật SHTT sửa đổi 2025 (hiệu lực 04/2026) xử lý như trộm cắp', 'phap_ly', 'critical', 'very_likely', 'catastrophic', 'Gỡ bỏ ngay toàn bộ mã nguồn game clone khỏi huymetv.com', 'active', 'Mai Tiến Đức', '2026-03-09 17:00:00', '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (10, 'Sử dụng STK cá nhân cho kinh doanh', 'Thông tư 25/2025 cấm từ 01/03/2026. Cơ quan thuế liên kết ngân hàng → phát hiện nhanh', 'tai_chinh', 'critical', 'very_likely', 'major', 'Chuyển toàn bộ giao dịch sang STK công ty Nemark', 'active', 'Mai Tiến Đức', '2026-03-14 17:00:00', '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (11, 'Không có HĐLĐ cho nhân sự', '5-6 nhân sự chính thức + 10 part-time không có HĐLĐ. Tai nạn LĐ → GĐ chịu trách nhiệm cá nhân', 'nhan_su', 'critical', 'likely', 'catastrophic', 'Lập HĐLĐ ngay cho toàn bộ nhân sự', 'active', 'Mai Tiến Đức', '2026-03-30 17:00:00', '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (12, 'Không đóng BHXH cho part-time', 'Từ 07/2025 bắt buộc. Truy đóng + lãi 0.03%/ngày + phạt 12-15% tổng số chưa đóng', 'tai_chinh', 'high', 'likely', 'major', 'Đăng ký BHXH cho toàn bộ part-time, truy đóng từ thời điểm bắt buộc', 'active', NULL, '2026-03-30 17:00:00', '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (13, 'Branding Nemark trên website rủi ro', 'Gắn thương hiệu Nemark lên 5+ website bán sản phẩm rủi ro → liên đới trách nhiệm pháp lý', 'uy_tin', 'high', 'likely', 'major', 'Tách branding, tạo thương hiệu riêng cho hoạt động rủi ro', 'active', NULL, '2026-03-14 17:00:00', '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (14, 'Bán tài khoản YT Premium/ChatGPT Plus', 'Vi phạm ToS Google/OpenAI. Pháp luật VN chưa công nhận tài khoản online là tài sản', 'phap_ly', 'medium', 'possible', 'moderate', 'Chuyển sang mô hình đại lý/reseller chính thức hoặc affiliate', 'active', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (15, 'Mặt bằng chủ nhà không có MST', 'Chi phí 10tr/tháng = 120tr/năm có thể không được khấu trừ thuế TNDN từ 2026', 'tai_chinh', 'medium', 'possible', 'moderate', 'Thuyết phục chủ nhà đăng ký MST hoặc tìm phương án thay thế', 'active', NULL, '2026-06-29 17:00:00', '2026-07-03 22:44:16', '2026-07-03 22:44:16');
INSERT INTO `RiskItems` (`id`, `title`, `description`, `category`, `severity`, `likelihood`, `impact`, `mitigation_plan`, `status`, `owner`, `deadline`, `created_at`, `updated_at`) VALUES (16, 'Kế toán thuê ngoài — thiếu kiểm soát', 'Chỉ có 1 bạn nội bộ hỗ trợ giấy tờ, kế toán thuê ngoài → khó kiểm soát', 'van_hanh', 'medium', 'possible', 'moderate', 'Thuê kế toán nội bộ hoặc tăng cường giám sát kế toán ngoài', 'active', NULL, NULL, '2026-07-03 22:44:16', '2026-07-03 22:44:16');

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `System_Configs`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `System_Configs`;
CREATE TABLE `System_Configs` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `code` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `value` text COLLATE utf8mb4_unicode_ci,
  `description` text COLLATE utf8mb4_unicode_ci,
  `env_public` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `System_Configs_code_key` (`code`),
  KEY `System_Configs_code_idx` (`code`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `System_Configs` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Transactions`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Transactions`;
CREATE TABLE `Transactions` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) NOT NULL,
  `customer_id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `trans_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `reference_id` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `type` enum('deposit','withdraw') COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` enum('pending','processing','success','failed','cancelled') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'pending',
  `amount` decimal(15,2) NOT NULL,
  `fee` decimal(15,2) NOT NULL DEFAULT '0.00',
  `net_amount` decimal(15,2) NOT NULL DEFAULT '0.00',
  `balance_before` decimal(15,2) DEFAULT NULL,
  `balance_after` decimal(15,2) DEFAULT NULL,
  `from_bank` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `from_bank_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `from_account` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `from_account_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `to_bank` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `to_bank_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `to_account` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `to_account_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `comment` text COLLATE utf8mb4_unicode_ci,
  `error_code` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `error_message` text COLLATE utf8mb4_unicode_ci,
  `processed_at` datetime(3) DEFAULT NULL,
  `completed_at` datetime(3) DEFAULT NULL,
  `metadata` json DEFAULT NULL,
  `ip_address` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `user_agent` text COLLATE utf8mb4_unicode_ci,
  `api_key_id` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Transactions_trans_id_key` (`trans_id`),
  KEY `Transactions_customer_id_idx` (`customer_id`),
  KEY `Transactions_trans_id_idx` (`trans_id`),
  KEY `Transactions_status_idx` (`status`),
  KEY `Transactions_type_idx` (`type`),
  KEY `Transactions_created_at_idx` (`created_at`),
  KEY `Transactions_api_key_id_fkey` (`api_key_id`),
  CONSTRAINT `Transactions_api_key_id_fkey` FOREIGN KEY (`api_key_id`) REFERENCES `API_Keys` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Transactions_customer_id_fkey` FOREIGN KEY (`customer_id`) REFERENCES `Customers` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Transactions` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Users`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Users`;
CREATE TABLE `Users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `username` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `full_name` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Users_username_key` (`username`),
  KEY `Users_username_idx` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Users` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `Webhook_Logs`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `Webhook_Logs`;
CREATE TABLE `Webhook_Logs` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `endpoint` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `method` varchar(10) COLLATE utf8mb4_unicode_ci NOT NULL,
  `headers` json DEFAULT NULL,
  `payload` json DEFAULT NULL,
  `response_status` int(11) DEFAULT NULL,
  `response_body` json DEFAULT NULL,
  `processing_time_ms` int(11) DEFAULT NULL,
  `is_successful` tinyint(1) DEFAULT NULL,
  `error_message` text COLLATE utf8mb4_unicode_ci,
  `retry_count` int(11) NOT NULL DEFAULT '0',
  `transaction_id` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `customer_id` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Webhook_Logs_transaction_id_idx` (`transaction_id`),
  KEY `Webhook_Logs_customer_id_idx` (`customer_id`),
  KEY `Webhook_Logs_created_at_idx` (`created_at`),
  CONSTRAINT `Webhook_Logs_customer_id_fkey` FOREIGN KEY (`customer_id`) REFERENCES `Customers` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `Webhook_Logs_transaction_id_fkey` FOREIGN KEY (`transaction_id`) REFERENCES `Transactions` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- [AN TOÀN BẢO MẬT] Bảng `Webhook_Logs` được để trống (Zero Customer Data)

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `WebsiteCategories`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `WebsiteCategories`;
CREATE TABLE `WebsiteCategories` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `key_name` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `icon` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `show_on_home` tinyint(1) DEFAULT '1',
  `display_order` int(11) DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `key_name` (`key_name`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dữ liệu khởi tạo cho bảng: `WebsiteCategories` (7 bản ghi)
INSERT INTO `WebsiteCategories` (`id`, `key_name`, `name`, `description`, `icon`, `is_active`, `show_on_home`, `display_order`, `created_at`, `updated_at`) VALUES (1, 'selling', 'Bán hàng', 'Các mẫu website thương mại điện tử, bán lẻ và đặt hàng online', NULL, 1, 1, 1, '2026-10-03 01:34:24', '2026-10-03 01:34:24');
INSERT INTO `WebsiteCategories` (`id`, `key_name`, `name`, `description`, `icon`, `is_active`, `show_on_home`, `display_order`, `created_at`, `updated_at`) VALUES (2, 'interior', 'Nội thất', 'Mẫu website kiến trúc, thiết kế nội ngoại thất và đồ gia dụng', NULL, 1, 1, 2, '2026-10-03 01:34:24', '2026-10-03 01:34:39');
INSERT INTO `WebsiteCategories` (`id`, `key_name`, `name`, `description`, `icon`, `is_active`, `show_on_home`, `display_order`, `created_at`, `updated_at`) VALUES (3, 'realEstate', 'Bất động sản', 'Mẫu website dự án nhà đất, môi giới và quản lý bất động sản', NULL, 1, 1, 3, '2026-10-03 01:34:24', '2026-10-03 01:34:24');
INSERT INTO `WebsiteCategories` (`id`, `key_name`, `name`, `description`, `icon`, `is_active`, `show_on_home`, `display_order`, `created_at`, `updated_at`) VALUES (4, 'intro', 'Giới thiệu', 'Mẫu website doanh nghiệp, công ty, dịch vụ và profile thương hiệu', NULL, 1, 1, 4, '2026-10-03 01:34:24', '2026-10-03 01:34:24');
INSERT INTO `WebsiteCategories` (`id`, `key_name`, `name`, `description`, `icon`, `is_active`, `show_on_home`, `display_order`, `created_at`, `updated_at`) VALUES (5, 'education', 'Giáo dục', 'Mẫu website trường học, khóa học online, trung tâm ngoại ngữ và EdTech', NULL, 1, 1, 5, '2026-10-03 01:34:24', '2026-10-03 01:34:24');
INSERT INTO `WebsiteCategories` (`id`, `key_name`, `name`, `description`, `icon`, `is_active`, `show_on_home`, `display_order`, `created_at`, `updated_at`) VALUES (6, 'thoi-trang', 'Thời trang', 'Mẫu website quần áo, phụ kiện, trang sức và đồ xa xỉ', NULL, 1, 1, 6, '2026-10-03 01:34:24', '2026-10-03 01:34:24');
INSERT INTO `WebsiteCategories` (`id`, `key_name`, `name`, `description`, `icon`, `is_active`, `show_on_home`, `display_order`, `created_at`, `updated_at`) VALUES (7, 'my-pham', 'Mỹ phẩm', 'Mẫu website mỹ phẩm, spa, chăm sóc sắc đẹp và thẩm mỹ viện', NULL, 1, 1, 7, '2026-10-03 01:34:24', '2026-10-03 01:34:24');

-- ---------------------------------------------------------------------
-- Cấu trúc bảng: `WebsiteTemplates`
-- ---------------------------------------------------------------------
DROP TABLE IF EXISTS `WebsiteTemplates`;
CREATE TABLE `WebsiteTemplates` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `title` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `category` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'selling',
  `category_id` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ban-hang',
  `category_label` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Bán hàng',
  `subcategories` json DEFAULT NULL,
  `price` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT 'Liên hệ',
  `time` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT '3-5 ngày',
  `description` text COLLATE utf8mb4_unicode_ci,
  `demo_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT '',
  `image` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `main_images` json DEFAULT NULL,
  `features` json DEFAULT NULL,
  `details` json DEFAULT NULL,
  `tags` json DEFAULT NULL,
  `rating` decimal(2,1) DEFAULT '5.0',
  `likes` int(11) DEFAULT '100',
  `is_featured` tinyint(1) DEFAULT '1',
  `display_order` int(11) DEFAULT '0',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `is_active` tinyint(1) DEFAULT '1',
  PRIMARY KEY (`id`),
  UNIQUE KEY `slug` (`slug`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dữ liệu khởi tạo cho bảng: `WebsiteTemplates` (12 bản ghi)
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (1, 'website-my-pham-cao-cap', 'Website Mỹ Phẩm Hàn Quốc - GC Nature', 'selling', 'my-pham', 'Mỹ phẩm', '["Thời trang","Bán hàng","Mỹ phẩm","Hàn Quốc"]', 'Liên hệ', '3-5 ngày (Tùy thuộc)', 'Dự án website thương mại điện tử mỹ phẩm & chăm sóc sắc đẹp nhập khẩu Hàn Quốc chính hãng - GC Nature (gcnature.com.vn). Tích hợp chương trình Flashsale, săn voucher, đa danh mục, giỏ hàng chuẩn SEO và giao diện K-Beauty hiện đại.', '/mau-website/website-my-pham-cao-cap', '/projects/mockup-gcnature.png', '["/projects/mockup-gcnature.png","/projects/gcnature-full.png"]', '["Thiết kế E-commerce chuẩn K-Beauty nhập khẩu Hàn Quốc","Tích hợp Flashsale, săn voucher giảm 23% toàn shop","Danh mục sản phẩm đa tầng (Dưỡng da, Tóc, Body, Makeup, Set quà)","Tối ưu SEO On-page & tốc độ tải trang 99/100"]', '[{"label":"Khách hàng","value":"GC Nature Vietnam (gcnature.com.vn)"},{"label":"Ngành hàng","value":"Mỹ phẩm & Chăm sóc sắc đẹp nhập khẩu Hàn Quốc"},{"label":"Tính năng","value":"Flashsale, Đa danh mục, Giỏ hàng, Review KOLs, Đa ngôn ngữ"},{"label":"Bảo hành","value":"Bảo hành & Hỗ trợ vận hành trọn đời"}]', '["E-commerce","Cosmetics","Korean Beauty","Flashsale"]', '4.9', 248, 1, 0, '2026-10-03 01:24:43', '2026-10-03 01:34:44', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (2, 'website-trang-suc-cao-cap', 'Website Trang Sức Cao Cấp', 'selling', 'thoi-trang', 'Thời trang', '["Thời trang","Luxury"]', 'Liên hệ', '5-7 ngày', 'Mẫu website trang sức cao cấp với thiết kế sang trọng, tinh tế. Tông màu đen - vàng gold tạo cảm giác luxury. Phù hợp cho các thương hiệu trang sức, kim hoàn, đá quý.', '/mau-website/website-trang-suc-cao-cap', '/projects/mockup-trang-suc.png?v=5', '["/projects/mockup-trang-suc.png?v=5"]', '["Tặng tên miền quốc tế .com (trị giá 340.000 đ)","Tặng Hosting 4 GB (trị giá 2.980.000 đ)","Thiết kế Luxury cao cấp"]', '[{"label":"Thiết kế","value":"Luxury, Responsive"},{"label":"Tính năng","value":"Catalog sản phẩm, Đặt hàng online"},{"label":"SEO","value":"Tối ưu SEO hoàn toàn"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Luxury","Responsive","SEO"]', '4.9', 203, 1, 1, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (3, 'website-ban-bong-the-thao', 'Website Bán Bóng Thể Thao', 'selling', 'ban-hang', 'Bán hàng', '["Thể thao","Bán hàng"]', 'Liên hệ', '3-5 ngày', 'Mẫu website bán đồ thể thao với thiết kế năng động, trẻ trung. Tích hợp đầy đủ tính năng e-commerce, hiển thị sản phẩm theo danh mục thể thao.', '/mau-website/website-ban-bong-the-thao', '/projects/mockup-ban-bong.png?v=5', '["/projects/mockup-ban-bong.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Thiết kế thể thao, năng động"]', '[{"label":"Thiết kế","value":"Sport, Mobile First"},{"label":"Tính năng","value":"E-commerce, Giỏ hàng"},{"label":"SEO","value":"Tối ưu SEO On-page"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Sport","E-commerce","Mobile First"]', '4.5', 89, 1, 2, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (4, 'website-ban-may-pha-ca-phe', 'Website Bán Máy Pha Cà Phê', 'selling', 'ban-hang', 'Bán hàng', '["Bán hàng","Đồ gia dụng"]', 'Liên hệ', '3-5 ngày', 'Mẫu website bán máy pha cà phê với thiết kế hiện đại, ấm cúng. Tích hợp đầy đủ tính năng e-commerce, so sánh sản phẩm.', '/mau-website/website-ban-may-pha-ca-phe', '/projects/website-ban-may-pha-ca-phe.png?v=5', '["/projects/website-ban-may-pha-ca-phe.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Thiết kế ấm cúng, chuyên nghiệp"]', '[{"label":"Thiết kế","value":"Modern, Warm"},{"label":"Tính năng","value":"E-commerce, Giỏ hàng, So sánh sản phẩm"},{"label":"SEO","value":"Tối ưu SEO On-page"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Coffee","E-commerce","Responsive"]', '4.6', 78, 1, 3, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (5, 'website-khoa-cua-thong-minh', 'Website Khóa Cửa Thông Minh', 'selling', 'ban-hang', 'Bán hàng', '["Smart Home","Công nghệ"]', 'Liên hệ', '5-7 ngày', 'Mẫu website khóa cửa thông minh với thiết kế hiện đại, công nghệ cao. Phù hợp cho các sản phẩm smart home, IoT.', '/mau-website/website-khoa-cua-thong-minh', '/projects/smartlock.png?v=5', '["/projects/smartlock.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Thiết kế công nghệ cao"]', '[{"label":"Thiết kế","value":"Modern, Tech"},{"label":"Tính năng","value":"Product showcase, Contact form"},{"label":"SEO","value":"Tối ưu SEO"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Smart Home","Modern","SEO"]', '4.7', 134, 1, 4, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (6, 'website-thoi-trang-nu', 'Website Thời Trang Nữ', 'selling', 'thoi-trang', 'Thời trang', '["Thời trang","Nữ","E-commerce"]', 'Liên hệ', '5-7 ngày', 'Mẫu website thời trang nữ cao cấp với thiết kế thanh lịch, tông màu hồng pastel sang trọng. Bộ sưu tập Xuân-Hè 2024, tích hợp Flash Sale, giỏ hàng và thanh toán online.', '/mau-website/website-thoi-trang-nu', '/projects/fashion-full.png?v=5', '["/projects/fashion-full.png?v=5","/projects/fashion-hero.png","/projects/fashion-detail.png"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Thiết kế thanh lịch, nữ tính"]', '[{"label":"Thiết kế","value":"Elegant, Fashion"},{"label":"Tính năng","value":"E-commerce, Bộ lọc sản phẩm, Wishlist"},{"label":"SEO","value":"Tối ưu SEO On-page"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Fashion","Elegant","E-commerce"]', '4.8', 245, 1, 5, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (7, 'website-sim-so-dep', 'Website Cho Thuê - Mua Bán Sim Số Đẹp', 'selling', 'ban-hang', 'Bán hàng', '["Bán hàng","Viễn thông"]', 'Liên hệ', '3-5 ngày', 'Mẫu website mua bán sim số đẹp phong thủy cao cấp với thiết kế đẳng cấp doanh nhân. Tích hợp bộ lọc sim thông minh, tìm kiếm đầu số, phong thủy hợp mệnh và hỗ trợ trả góp 0%.', '/mau-website/website-sim-so-dep', '/projects/sim-so-dep.png?v=5', '["/projects/sim-so-dep.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Tích hợp bộ lọc sim thông minh"]', '[{"label":"Thiết kế","value":"Luxury, Obsidian & Gold, Responsive"},{"label":"Tính năng","value":"Bộ lọc sim, Tìm kiếm phong thủy, Trả góp 0%, Đăng ký chính chủ"},{"label":"SEO","value":"Tối ưu SEO On-page"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Telecom","Luxury","E-commerce","Search"]', '4.9', 185, 1, 6, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (8, 'website-thiet-bi-thang-may', 'Website Thiết Bị Thang Máy', 'intro', 'gioi-thieu', 'Giới thiệu', '["Công nghiệp","Thiết bị"]', 'Liên hệ', '5-7 ngày', 'Mẫu website thiết bị thang máy chuyên nghiệp với thiết kế corporate. Tích hợp catalog sản phẩm, chứng nhận ISO, CE, EN 81. Phù hợp cho các công ty kinh doanh thiết bị công nghiệp.', '/mau-website/website-thiet-bi-thang-may', '/projects/thiet-bi-thang-may.png?v=5', '["/projects/thiet-bi-thang-may.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Thiết kế chuyên nghiệp, uy tín"]', '[{"label":"Thiết kế","value":"Professional, Corporate"},{"label":"Tính năng","value":"Catalog sản phẩm, Báo giá online"},{"label":"SEO","value":"Tối ưu SEO"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Corporate","Professional","Responsive"]', '4.6', 78, 1, 7, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (9, 'website-khoa-hoc-taro', 'Website Khóa Học Tarot', 'education', 'giao-duc', 'Giáo dục', '["Giáo dục","Khóa học","Tarot"]', 'Liên hệ', '3-5 ngày', 'Mẫu website khóa học Tarot MasterClass chuyên sâu với thiết kế huyền bí, tông màu tím hoàng gia và vàng gold sang trọng. Tích hợp trải bài tương tác, lộ trình 78 lá bài, quản lý học viên và thanh toán online.', '/mau-website/website-khoa-hoc-taro', '/projects/mockup-taro.png?v=5', '["/projects/mockup-taro.png?v=5","/projects/khoa-hoc-taro.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Thiết kế chuyên biệt cho giáo dục & đào tạo"]', '[{"label":"Thiết kế","value":"Mystic, MasterClass, Modern"},{"label":"Tính năng","value":"Trải bài tương tác, Quản lý khóa học, Đăng ký online, Thanh toán"},{"label":"SEO","value":"Tối ưu SEO On-page"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Education","Course","Tarot","MasterClass"]', '4.9', 198, 1, 8, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (10, 'website-tieng-anh-ielts', 'Website Luyện Thi IELTS & Tiếng Anh', 'education', 'giao-duc', 'Giáo dục', '["Giáo dục","Tiếng Anh","IELTS","Khóa học"]', 'Liên hệ', '3-5 ngày', 'Mẫu website học viện tiếng Anh & luyện thi IELTS chuẩn Cambridge phong cách EdTech US hiện đại. Tích hợp phòng luyện thi ảo AI Speaking & Writing, tính điểm tự động, lịch khai giảng và quản lý học viên bài bản.', '/mau-website/website-tieng-anh-ielts', '/projects/tieng-anh-ielts.png?v=5', '["/projects/tieng-anh-ielts.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Hệ thống thi thử AI & đăng ký học online"]', '[{"label":"Thiết kế","value":"EdTech, Modern US Style, Clean"},{"label":"Tính năng","value":"Phòng thi ảo AI, Đăng ký khóa học, Quản lý học viên, Chấm điểm trực tuyến"},{"label":"SEO","value":"Tối ưu SEO On-page top Google"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Education","IELTS","English","EdTech","AI"]', '5.0', 245, 1, 9, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (11, 'website-tieng-trung-hsk', 'Website Học Tiếng Trung HSK & Thương Mại', 'education', 'giao-duc', 'Giáo dục', '["Giáo dục","Tiếng Trung","HSK","Thương Mại"]', 'Liên hệ', '3-5 ngày', 'Mẫu website trung tâm Hoa ngữ chuyên luyện thi HSK 1-6 và tiếng Trung thương mại, nhập hàng Taobao/1688 chuẩn EdTech quốc tế. Tích hợp thư viện bộ thủ, video bài giảng, đàm phán xưởng và đăng ký học thử.', '/mau-website/website-tieng-trung-hsk', '/projects/tieng-trung-hsk.png?v=5', '["/projects/tieng-trung-hsk.png?v=5"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Thư viện 214 bộ thủ & mẫu câu đàm phán 1688"]', '[{"label":"Thiết kế","value":"Modern EdTech, Asian Modern Touch"},{"label":"Tính năng","value":"Luyện thi HSK 3.0, Khóa học 1688, Đăng ký học trực tuyến, Ebook"},{"label":"SEO","value":"Tối ưu SEO On-page chuẩn SEO"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Education","Chinese","HSK","1688 Trade"]', '4.9', 210, 1, 10, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);
INSERT INTO `WebsiteTemplates` (`id`, `slug`, `title`, `category`, `category_id`, `category_label`, `subcategories`, `price`, `time`, `description`, `demo_url`, `image`, `main_images`, `features`, `details`, `tags`, `rating`, `likes`, `is_featured`, `display_order`, `created_at`, `updated_at`, `is_active`) VALUES (12, 'website-tieng-han-topik', 'Website Học Tiếng Hàn TOPIK & Du Học', 'education', 'giao-duc', 'Giáo dục', '["Giáo dục","Tiếng Hàn","TOPIK","Du học"]', 'Liên hệ', '3-5 ngày', 'Mẫu website trung tâm tiếng Hàn & du học Hàn Quốc chuẩn giáo trình SNU. Giao diện K-Wave trẻ trung, tích hợp hệ thống test trình độ Hangeul/TOPIK, tư vấn học bổng du học và lịch khai giảng.', '/mau-website/website-tieng-han-topik', '/projects/tieng-han-topik.png?v=6', '["/projects/tieng-han-topik.png?v=6"]', '["Tặng tên miền quốc tế .com","Tặng Hosting 4 GB","Hệ thống test trình độ & tư vấn du học 1-1"]', '[{"label":"Thiết kế","value":"K-Wave, Youthful, Modern"},{"label":"Tính năng","value":"Test trình độ, Đăng ký khóa học, Tư vấn du học"},{"label":"SEO","value":"Tối ưu SEO On-page hoàn hảo"},{"label":"Bảo hành","value":"Trọn đời"}]', '["Education","Korean","TOPIK","Study Abroad"]', '4.8', 135, 1, 11, '2026-10-03 01:24:43', '2026-10-03 01:24:43', 1);

SET FOREIGN_KEY_CHECKS = 1;
-- ======================= HOÀN TẤT DUMP =======================
