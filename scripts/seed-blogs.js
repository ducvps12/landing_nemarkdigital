/**
 * Seed script to populate blogs/news section
 * Run: node scripts/seed-blogs.js
 */

const API_URL = 'http://127.0.0.1:4001/api/admin/blogs'

const blogs = [
    {
        title: 'Xu hướng thiết kế website 2026: Những điều doanh nghiệp cần biết',
        meta_des: 'Khám phá những xu hướng thiết kế website hàng đầu năm 2026 bao gồm AI-driven design, micro-interactions, dark mode, và thiết kế bền vững. Cập nhật ngay để website doanh nghiệp bạn luôn dẫn đầu.',
        main_content: `<h2>Xu hướng thiết kế website năm 2026</h2>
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
<p>Tại <strong>Nemark Digital</strong>, chúng tôi luôn cập nhật và áp dụng những xu hướng thiết kế mới nhất để đảm bảo website của khách hàng luôn đẹp mắt, hiện đại và hiệu quả. Liên hệ ngay để được tư vấn miễn phí!</p>`,
        created_by: 'Nemark Digital',
        image_url: '/news/web-design-trends.png'
    },
    {
        title: 'SEO 2026: Chiến lược tối ưu hóa website để tăng thứ hạng Google',
        meta_des: 'Hướng dẫn chi tiết các chiến lược SEO hiệu quả nhất năm 2026. Từ Core Web Vitals đến AI Search, cập nhật ngay những kỹ thuật giúp website bạn vươn lên top Google.',
        main_content: `<h2>Chiến lược SEO toàn diện năm 2026</h2>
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
<p>Với đội ngũ chuyên gia SEO giàu kinh nghiệm, Nemark Digital cam kết đưa website doanh nghiệp bạn lên top Google một cách bền vững và hiệu quả.</p>`,
        created_by: 'Nemark Digital',
        image_url: '/news/seo-strategy.png'
    },
    {
        title: 'Chuyển đổi số cho doanh nghiệp nhỏ: Bắt đầu từ đâu?',
        meta_des: 'Hướng dẫn chi tiết lộ trình chuyển đổi số cho doanh nghiệp nhỏ và vừa tại Việt Nam. Từ website chuyên nghiệp đến hệ thống quản lý tự động, tiết kiệm chi phí và tăng hiệu quả kinh doanh.',
        main_content: `<h2>Chuyển đổi số - Không còn là lựa chọn mà là bắt buộc</h2>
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
<p>Đừng chờ đợi - hãy bắt đầu chuyển đổi số ngay hôm nay. Liên hệ Nemark Digital để được tư vấn lộ trình chuyển đổi số phù hợp nhất cho doanh nghiệp bạn.</p>`,
        created_by: 'Nemark Digital',
        image_url: '/news/digital-transformation.png'
    },
    {
        title: 'Giải pháp công nghệ cho Startup: Tiết kiệm chi phí, tối đa hiệu quả',
        meta_des: 'Khám phá các giải pháp công nghệ tối ưu cho startup Việt Nam. Từ MVP development đến cloud hosting, hướng dẫn lựa chọn tech stack phù hợp giúp startup tiết kiệm chi phí và phát triển nhanh.',
        main_content: `<h2>Công nghệ - Nền tảng của mọi Startup thành công</h2>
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
<p>Với kinh nghiệm hỗ trợ hàng trăm startup, Nemark Digital cung cấp gói Startup Solutions toàn diện từ tư vấn, thiết kế đến phát triển sản phẩm với chi phí tối ưu nhất.</p>`,
        created_by: 'Nemark Digital',
        image_url: '/news/startup-tech.png'
    },
    {
        title: 'Tại sao doanh nghiệp cần website riêng thay vì chỉ dùng mạng xã hội?',
        meta_des: 'Phân tích chi tiết lý do doanh nghiệp cần có website chuyên nghiệp bên cạnh các kênh mạng xã hội. So sánh ưu nhược điểm và chiến lược kết hợp hiệu quả nhất.',
        main_content: `<h2>Website vs Mạng xã hội: Đâu là lựa chọn đúng?</h2>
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
<p>Liên hệ ngay để sở hữu website chuyên nghiệp với chi phí hợp lý. Nemark Digital cam kết mang đến giải pháp tối ưu cho doanh nghiệp của bạn.</p>`,
        created_by: 'Nemark Digital',
        image_url: '/news/website-vs-social.png'
    },
    {
        title: 'Bảo mật website: 10 bước bảo vệ doanh nghiệp khỏi tấn công mạng',
        meta_des: 'Hướng dẫn toàn diện về bảo mật website cho doanh nghiệp. 10 bước thiết yếu từ SSL, WAF đến backup tự động giúp bảo vệ website và dữ liệu khách hàng an toàn tuyệt đối.',
        main_content: `<h2>Bảo mật website - Ưu tiên hàng đầu của doanh nghiệp</h2>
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
<p>Tại Nemark Digital, bảo mật được tích hợp trong mọi dự án ngay từ giai đoạn thiết kế. Chúng tôi cung cấp dịch vụ bảo trì và giám sát website 24/7, đảm bảo an toàn tuyệt đối cho doanh nghiệp.</p>`,
        created_by: 'Nemark Digital',
        image_url: '/news/web-security.svg'
    }
]

async function seedBlogs() {
    console.log('🚀 Starting blog seeding...\n')

    for (let i = 0; i < blogs.length; i++) {
        const blog = blogs[i]
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(blog)
            })

            if (response.ok) {
                const result = await response.json()
                console.log(`✅ [${i + 1}/${blogs.length}] Created: "${blog.title}"`)
            } else {
                const err = await response.text()
                console.error(`❌ [${i + 1}/${blogs.length}] Failed: "${blog.title}" - ${err}`)
            }
        } catch (error) {
            console.error(`❌ [${i + 1}/${blogs.length}] Error: "${blog.title}" - ${error.message}`)
        }
    }

    console.log('\n✨ Blog seeding complete!')
}

seedBlogs()
