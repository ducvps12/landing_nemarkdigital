# Handoff Report: Requirement R3 — Simulator Fallbacks Upgrade

**Author**: `explorer_survey_3` (Industry Fallbacks Explorer)  
**Date**: 2026-09-06T18:05:00Z  
**Milestone**: Survey & Scope Specification (Phase 0 -> Milestone 3 / R3)  
**Target File for Implementation**: `components/common/modal/LiveWebsiteSimulator.tsx`

---

## 1. Observation

### 1.1 Direct Observations in Codebase

1. **Current Fallback Location**:
   - File: `components/common/modal/LiveWebsiteSimulator.tsx`
   - Lines 1826–1906:
     ```tsx
     // 8. FALLBACK CHUNG CHO CÁC MẪU CÒN LẠI (THỜI TRANG, TRANG SỨC, SIM, BÓNG)
     return (
         <div className="w-full min-h-full bg-slate-900 text-white flex flex-col relative font-sans">
             ...
             <section id="gen-catalog" className="py-10 px-4 max-w-5xl mx-auto w-full">
                 <div className={`grid ${isMobileView ? 'grid-cols-1 gap-4' : 'grid-cols-3 gap-6'}`}>
                     {[
                         { name: 'Gói Tiêu Chuẩn', price: '3.900.000 đ', desc: 'Giao diện chuẩn SEO, tốc độ cao, tương thích Mobile & Tablet.' },
                         { name: 'Gói Chuyên Nghiệp', price: '6.900.000 đ', desc: 'Tích hợp E-Commerce, thanh toán online, cổng VietQR tự động.' },
                         { name: 'Gói Doanh Nghiệp VIP', price: '12.900.000 đ', desc: 'Thiết kế độc quyền, kết nối CRM, hạ tầng chịu tải lớn, bảo hành trọn đời.' },
                     ].map((plan, i) => (
                         ...
                     ))}
                 </div>
             </section>
         </div>
     )
     ```
   - Any website template whose slug is not matched by sections 1–7 falls directly into this generic 3-tier pricing card table ("Gói Tiêu Chuẩn 3.900.000 đ", "Gói Chuyên Nghiệp 6.900.000 đ", "Gói Doanh Nghiệp VIP 12.900.000 đ").

2. **Templates Currently Implemented vs Falling Back**:
   From `lib/websiteData.ts` (12 templates in total):
   - `website-khoa-cua-thong-minh`: Implemented (Section 1: Kronos Smartlock, lines 224–507)
   - `website-thiet-bi-thang-may`: Implemented (Section 2: Aura Elevators, lines 512–742)
   - `website-khoa-hoc-taro`: Implemented (Section 3: Astralis Tarot, lines 747–948)
   - `website-tieng-anh-ielts`: Implemented (Section 4: Apex IELTS, lines 950–1100)
   - `website-tieng-trung-hsk`: Implemented (Section 5: Hoa Ngu Tan Van, lines 1105–1290)
   - `website-my-pham-cao-cap`: Implemented (Section 6: Lumière Paris, lines 1296–1727)
   - `website-ban-may-pha-ca-phe`: Implemented (Section 7: Zentrix Coffee, lines 1733–1823)
   - **`website-tieng-han-topik`**: Falling into fallback (Target of Requirement R2, KR Seoul K-Academy)
   - **`website-thoi-trang-nu`**: Falling into fallback (Target of Requirement R3 — Women's fashion)
   - **`website-trang-suc-cao-cap`**: Falling into fallback (Target of Requirement R3 — Luxury jewelry)
   - **`website-sim-so-dep`**: Falling into fallback (Target of Requirement R3 — Beautiful SIM cards)
   - **`website-ban-bong-the-thao`**: Falling into fallback (Target of Requirement R3 — Sports balls)

3. **Existing Mockup Asset Inspection**:
   - `public/projects/fashion-full.png`: Full design for **MAISON DE ROSE** (Women's fashion). Features topbar with promo banner, header with cart count (3), hero with Spring/Summer 2026 collection, 5 category cards (`Đầm Xòe Thiết Kế`, `Áo Khoác Blazer VIP`, `Áo Sơ Mi Lụa`, `Chân Váy Xếp Ly`, `Túi Xách & Phụ Kiện`), 4 best sellers (`Đầm Maxi Hoa Nhí Xuân Hè 2026`, `Áo Khoác Blazer Dạ Tweed Pháp`, `Áo Sơ Mi Lụa Satin Cổ V Phối Nơ`, `Chân Váy Xếp Ly Dáng Dài Midi`), and boutique addresses in HN & HCM.
   - `public/projects/mockup-trang-suc.png`: Full design for **AURUM HAUTE JOAILLERIE** (Luxury jewelry). Features dark obsidian & champagne gold theme, 4Cs/GIA certification badges, 6 category showcases (`Nhẫn Kim Cương`, `Dây Chuyền & Mặt`, `Bông Tai Đính Đá`, `Vòng Tay & Lắc`, `Nhẫn Cưới Couple`, `Đá Quý Phong Thủy`), 4 diamond flagship products, bridal collection section, and 4 trust pillars.
   - `public/projects/sim-so-dep.png`: Full design for **NEMARK SIM VIP** (Beautiful SIM cards). Features obsidian & radiant gold luxury theme, central `FUTURISTIC LIVE INTERACTIVE SEARCH & FILTER` bar, glowing showcase grid with `0988.888.888`, `091.888.9999`, `0968.68.68.68`, perks (0% installment, official registration, dedicated concierge), and billionaire client testimonials.
   - `public/projects/mockup-ban-bong.png`: Full design for **MOLTEN SPORT VN** (Sports balls). Features athletic azure blue & clean white theme, FIFA Quality Pro & FIBA World Cup badges, dual hero with Molten BG4500 da thật, product showcase with Molten Vantaggio 5000, Molten BG4500, Mikasa V200W, add to cart simulation.

4. **Integration Context**:
   - Invocation path: `DevicePreviewModal.tsx` line 410 -> renders `<LiveWebsiteSimulator product={product} device={device} onOpenContactModal={onOpenContactModal} />` when `previewMode === 'interactive'`.
   - `isMobileView`: Evaluated as `device === 'mobile' || device === 'tablet'`.
   - Mobile Drawer: Universal `renderMobileDrawer` function (lines 126–219) available for all simulators.

---

## 2. Logic Chain

1. **Problem**:
   When users browse templates in the homepage carousel (`Project.tsx`) or template listing/detail pages (`/mau-website/`), clicking "Xem Demo Trực Tiếp" opens `DevicePreviewModal`. If they select "Web Tương Tác" on Women's Fashion, Luxury Jewelry, Beautiful SIM Cards, or Sports Balls, they are shown a generic IT service pricing table ("Gói Tiêu Chuẩn 3.900.000 đ", "Gói Chuyên Nghiệp 6.900.000 đ", "Gói Doanh Nghiệp VIP 12.900.000 đ"). This contradicts the user's expectation of testing a genuine, live website in their industry.

2. **Cause**:
   In `LiveWebsiteSimulator.tsx`, specific `slug` match branches only exist for smartlock, elevator, tarot, ielts, hsk, cosmetics, and coffee. Slugs `website-thoi-trang-nu`, `website-trang-suc-cao-cap`, `website-sim-so-dep`, and `website-ban-bong-the-thao` are not handled and fall through to the default return at line 1826.

3. **Pattern Resolution**:
   Existing rich simulators in `LiveWebsiteSimulator.tsx` (such as Kronos Smartlock, Lumière Paris, Astralis Tarot) establish an architectural standard:
   - Sticky Header & Promo Topbar matching brand typography and color palette.
   - Mobile Sidebar Drawer using `renderMobileDrawer`.
   - Impactful Hero section with industry-authentic value proposition and key metrics.
   - Filterable product/item showcase grid with real items, pricing, tags, discounts, and interaction buttons.
   - Niche-specific interactive demo widget (e.g. 3D Face ID scanner, AI speaking score, 1688 negotiation chat, AI skin analysis).
   - Trust and guarantee badges relevant to the industry.
   - Footer with authentic boutique/showroom locations, hotline, and copyright.
   - Smooth viewport adaptation (`isMobileView`) across Desktop (100%), Tablet (768px), and Mobile (390px).

4. **Required Implementation**:
   Add 4 dedicated branches in `LiveWebsiteSimulator.tsx` matching each template's slug:
   - Branch 8: `slug.includes('thoi-trang') || slug.includes('fashion')` -> **MAISON DE ROSE**
   - Branch 9: `slug.includes('trang-suc') || slug.includes('jewelry')` -> **AURUM HAUTE JOAILLERIE**
   - Branch 10: `slug.includes('sim')` -> **NEMARK SIM VIP**
   - Branch 11: `slug.includes('bong') || slug.includes('the-thao') || slug.includes('sport')` -> **MOLTEN SPORT VN**

---

## 3. Detailed Design Specifications for the 4 Templates

### 3.1 Template 1: Women's Fashion (Maison De Rose)

- **Slug Detection**: `slug.includes('thoi-trang') || slug.includes('fashion')`
- **Theme & Styling**:
  - Font: Headings `font-serif`, Body `font-sans`
  - Colors:
    - Background: `#FAF7F2` (soft warm ivory) / `#FFFFFF`
    - Text: `#2C2220` (deep espresso)
    - Primary Accent / CTA: `#B85943` (terracotta rose, hover `#9E4532`)
    - Border: `#EADFD5` (delicate beige)
    - Top Announcement Bar & Footer: `#221C1F` (dark espresso)
- **Header & Navigation**:
  - Brand: `MAISON DE ROSE`
  - Announcement: `🌸 BST XUÂN HÈ 2026: GIẢM 20% TẤT CẢ ĐẦM THIẾT KẾ MỚI • FREESHIP ĐƠN TỪ 500K • HOTLINE: 1900 6868`
  - Nav links: `Trang Chủ`, `Đầm Thiết Kế`, `Áo Sơ Mi & Kiểu`, `Chân Váy & Quần`, `Áo Khoác Blazer`, `Lookbook 2026`, `Flash Sale -40%`
  - Interactive controls: Cart button with live counter badge `cartCount`, Wishlist hearts, Stylist Consultation CTA.
- **Hero Section**:
  - Badge: `SPRING / SUMMER COLLECTION 2026`
  - Heading: `Nàng Thơ Thanh Lịch / Vẻ Đẹp Vượt Thời Gian` (italic terracotta accent)
  - Subtitle: `Chất liệu tơ tằm thượng hạng kết hợp phom dáng may đo chuẩn tỉ lệ vàng, tôn vinh nét quyến rũ và khí chất sang trọng của quý cô hiện đại.`
  - CTAs: `KHÁM PHÁ BST MỚI` and `XEM LOOKBOOK VIDEO`
  - Key Metrics: `50.000+ Quý cô yêu thích` | `100% Lụa tự nhiên` | `Đổi size 7 ngày tận nhà`
- **Category Showcase**:
  - 5 category cards matching mockup:
    1. `Đầm Xòe Thiết Kế` (86 Mẫu)
    2. `Áo Khoác Blazer VIP` (42 Mẫu)
    3. `Áo Sơ Mi Lụa` (65 Mẫu)
    4. `Chân Váy Xếp Ly` (54 Mẫu)
    5. `Túi Xách & Phụ Kiện` (38 Mẫu)
- **Best Sellers Catalog (Filterable)**:
  - Filter tabs: `Tất Cả`, `Đầm Dạ Hội`, `Công Sở VIP`
  - 4 items with tags, original & discounted prices:
    1. `Đầm Maxi Hoa Nhí Xuân Hè 2026` (-25%) — 937.000 đ (gốc 1.250.000 đ)
    2. `Áo Khoác Blazer Dạ Tweed Pháp` (HOT) — 1.550.000 đ (gốc 1.890.000 đ)
    3. `Áo Sơ Mi Lụa Satin Cổ V Phối Nơ` (NEW) — 680.000 đ (gốc 850.000 đ)
    4. `Chân Váy Xếp Ly Dáng Dài Midi` (-30%) — 553.000 đ (gốc 790.000 đ)
  - Action: "Mua Ngay" button updates cart count and triggers toast `notify('Đã thêm sản phẩm vào giỏ hàng!')`.
- **Interactive Component — Smart Size & Silhouette Advisor**:
  - Interactive inputs: Height selector (150cm–175cm) and Weight selector (42kg–68kg).
  - Dynamic result: Calculates exact recommended size (S, M, L, XL) with tailored fit note ("Vừa vặn eo, tôn dáng ôm nhẹ chuẩn thanh lịch").
  - Action: "Chọn size này để mua sắm" button with instant feedback.
- **Trust Guarantees**:
  - 4 pillars: `100% Lụa & Sợi Tự Nhiên`, `Đổi Size Miễn Phí 7 Ngày`, `Bảo Hành Đường May Trọn Đời`, `Đồng Kiểm Khi Nhận Hàng`.
- **Footer**:
  - Boutique 1: 45 Lý Tự Trọng, Quận 1, TP.HCM
  - Boutique 2: 18 Phố Huế, Hoàn Kiếm, Hà Nội
  - VIP Member newsletter voucher (200.000đ).

---

### 3.2 Template 2: Luxury Jewelry (Aurum Haute Joaillerie)

- **Slug Detection**: `slug.includes('trang-suc') || slug.includes('jewelry')`
- **Theme & Styling**:
  - Font: Headings `font-serif`, Body `font-sans`
  - Colors:
    - Background: Deep Obsidian `#07080A` / `#0C0E13` / `#131720`
    - Text: Pure White `#FFFFFF` & Platinum `#E2E8F0`
    - Metallic Gold: Royal Champagne Gold `#D4AF37` / `#E5C06E` / `#C5A059` (hover `#F3D78A`)
    - Border: Dark gold `#2E2516` / `#47381F`
- **Header & Navigation**:
  - Monogram Logo: Stylized "A" in gold circle + `AURUM HAUTE JOAILLERIE`
  - Topbar: `✨ TẶNG BỘ GIÁM ĐỊNH GIA QUỐC TẾ & HỘP ĐỰNG NHUNG CAO CẤP • BẢO HIỂM VẬN CHUYỂN 100% • HOTLINE VIP: 1900 8899`
  - Nav links: `TRANG CHỦ`, `KIM CƯƠNG GIA`, `NHẪN CƯỚI & ĐÍNH HÔN`, `DÂY CHUYỀN VÀNG Ý`, `VÒNG TAY & LẮC`, `BỘ SƯU TẬP ROYAL`, `TRA CỨU GIA`
  - CTA button: `ĐẶT LỊCH VIP` (triggers `onOpenContactModal`).
- **Hero Section**:
  - Badge: `👑 BỘ SƯU TẬP HOÀNG GIA 2026`
  - Heading: `Vẻ Đẹp Vĩnh Cửu / Đẳng Cấp Thượng Lưu` (italic gold accent)
  - Subtitle: `Tuyệt tác trang sức kim cương tự nhiên chuẩn GIA quốc tế, chế tác thủ công tinh xảo bởi các nghệ nhân kim hoàn hàng đầu với hơn 25 năm kinh nghiệm.`
  - CTAs: `KHÁM PHÁ BỘ SƯU TẬP` (gold button) and `TƯ VẤN GIÁM ĐỊNH VIP` (gold outline button)
  - Stats: `100% Kim Cương GIA` | `25+ Năm Chế Tác` | `10.000+ Khách Hàng VIP`
- **Category Showcase**:
  - 6 dark gold cards matching mockup:
    1. `Nhẫn Kim Cương` (128 Mẫu)
    2. `Dây Chuyền & Mặt` (95 Mẫu)
    3. `Bông Tai Đính Đá` (84 Mẫu)
    4. `Vòng Tay & Lắc` (62 Mẫu)
    5. `Nhẫn Cưới Couple` (110 Mẫu)
    6. `Đá Quý Phong Thủy` (54 Mẫu)
- **Flagship Diamond Showcase**:
  - Filter tabs: `Tất Cả`, `Nhẫn Nữ`, `Dây Chuyền`, `Vòng Tay`
  - 4 cards:
    1. `Nhẫn Kim Cương Royal Solitaire` (GIA 1.0CT, Vàng Trắng 18K) — 36.800.000 đ (gốc 42.500.000 đ)
    2. `Dây Chuyền Eternal Halo Drop` (-15% HOT, Vàng Hồng 18K) — 24.650.000 đ (gốc 29.000.000 đ)
    3. `Lắc Tay Tennis Diamond Pure` (EXCLUSIVE, Bạch Kim Platinum 950) — 78.500.000 đ (gốc 85.000.000 đ)
    4. `Bông Tai Hoàng Gia Princess` (LIMITED, Vàng 18K • Sapphire) — 32.900.000 đ (gốc 38.000.000 đ)
  - Action: Gold "+" button to add to private consultation cart / reservation.
- **Bridal 2026 Section**:
  - `Nhẫn Cưới & Đính Hôn — Ghi Dấu Lời Thề Tình Yêu`
  - Swiss laser engraving feature highlight.
  - CTA button: `ĐẶT LỊCH ĐO SIZE NHẪN`.
- **Interactive Component — GIA Diamond Valuation & Laser Inscription Simulator**:
  - Interactive Carat Selector: `0.5 CT`, `1.0 CT`, `1.5 CT`, `2.0 CT`
  - Clarity Selector: `VVS1`, `VS1`, `SI1`
  - Color Selector: `D`, `E`, `F`
  - Cut: `3X Excellent (Hearts & Arrows)`
  - Live Certificate Box:
    - Displays dynamic estimated price (e.g. `98.500.000 đ`).
    - Generates GIA Certificate Code: `GIA #24891823`.
    - Button: "Xác Thực Mã GIA Cạnh Cạnh Kim Cương" -> runs a 1s laser simulation and outputs verified status.
- **Trust Guarantees**:
  - `Kiểm Định GIA Quốc Tế` | `Chế Tác Thủ Công 25 Năm` | `Bảo Hành & Siêu Âm Trọn Đời` | `Giao Hàng Bảo Hiểm 100%`.
- **Footer**:
  - Flagship Hà Nội: 68 Tràng Tiền, Hoàn Kiếm, Hà Nội
  - Flagship TP.HCM: 120 Đồng Khởi, Quận 1, TP.HCM
  - Hotline VIP: 1900 8899.

---

### 3.3 Template 3: Beautiful SIM Cards (Nemark SIM VIP)

- **Slug Detection**: `slug.includes('sim')`
- **Theme & Styling**:
  - Font: `font-sans` with gold accents
  - Colors:
    - Background: Pitch Obsidian `#07080B` / `#0C0E14` / `#131722`
    - Gold: `#E2C285` / `#C5A059` / `#D4AF37`
    - Card Borders: Gold glow `border border-[#C5A059]/40 hover:border-[#E2C285]`
    - Badges: Radiant Amber `#F59E0B`
- **Header & Navigation**:
  - Monogram: Diamond emblem with `NEMARK SIM VIP`
  - Concierge Bar: `GLOBAL CONCIERGE: 0988.888.888 • TƯ VẤN PHONG THỦY 24/7 • TRẢ GÓP 0% • HOTLINE: 1900 6868`
  - Nav links: `VIP NUMBERS`, `SIM LỤC QUÝ`, `SIM TỨ QUÝ`, `SIM PHONG THỦY`, `SIM NĂM SINH`, `ĐỊNH GIÁ SIM`
  - CTA button: `VIP LOGIN` / `GIỮ SỐ NGAY`.
- **Hero Section**:
  - Heading: `EXCLUSIVE VIP PHONE NUMBERS & DIGITAL STATUS ASSETS`
  - Subtitle: `Acquire the Ultimate Symbol of Prestige. Khẳng định đẳng cấp doanh nhân, tích tài vượng khí và kiến tạo vị thế độc tôn.`
  - CTAs: `EXPLORE PREMIER INVENTORY` (brushed gold button) and `TƯ VẤN MỆNH PHONG THỦY` (outline).
- **Interactive Component — Central Live Search & Multi-Filter Engine**:
  - Search Input: Real-time query matching (e.g. typing `8888`, `68`, `9999`).
  - Carrier Filter: `Tất Cả Nhà Mạng`, `Viettel`, `Vinaphone`, `Mobifone`.
  - Prefix Filter: `Tất cả đầu số`, `098`, `091`, `090`, `088`.
  - Feng Shui / Type Selector: `Tất cả`, `Lục Quý`, `Tứ Quý`, `Lộc Phát 6868`, `Thần Tài 7979`, `Mệnh Kim`, `Mệnh Thủy`, `Mệnh Thổ`.
  - Dynamic result counter: `Hiển thị X/Y sim VIP phù hợp`.
- **Luxury Showcase Grid (Glowing Gold Cards)**:
  - Cards matching mockup:
    1. `0988.888.888`
       - Badges: `ULTRA-RARE` | 💎 | `GOLDEN SUM 72`
       - Subtitle: `Viettel • Bát Quý 8 Đỉnh Cao Vượng Khí`
       - Price: `1.850.000.000 đ`
       - Status: `UNMATCHED / SẴN SÀNG`
       - Action: `BUY NOW (TRẢ GÓP 0%)` -> triggers toast & modal
    2. `091.888.9999`
       - Badges: `ULTRA-RARE` | 💎 | `GOLDEN SUM 68`
       - Subtitle: `Vinaphone • Tứ Quý 9 Phát Cửu Doanh Nhân`
       - Price: `450.000.000 đ`
       - Status: `PREMIER / GIAO NGAY`
       - Action: `BUY NOW (TRẢ GÓP 0%)`
    3. `0968.68.68.68`
       - Badges: `ULTRA-RARE` | 💎 | `GOLDEN SUM 64`
       - Subtitle: `Viettel • Tứ Phát Lộc Song Hành Đại Cát`
       - Price: `680.000.000 đ`
       - Status: `FORTUNE / ĐÃ KIỂM ĐỊNH`
       - Action: `BUY NOW (TRẢ GÓP 0%)`
    4. `0909.999.888`
       - Badges: `EXCLUSIVE` | 💎 | `GOLDEN SUM 60`
       - Subtitle: `Mobifone • Tam Hoa Kép Phú Quý Vinh Hoa`
       - Price: `280.000.000 đ`
       - Status: `VIP / CÓ SẴN`
       - Action: `BUY NOW (TRẢ GÓP 0%)`
- **Perks & Guarantees**:
  - `0% Installment Plans` (Thủ tục 15 phút, duyệt online)
  - `Verified Official Ownership` (Vào tên chính chủ định danh)
  - `Secure White-Glove Transfer` (Giao sim tận nơi toàn quốc)
  - `Dedicated Concierge` (Chuyên viên phong thủy hỗ trợ riêng 24/7).
- **Client Testimonials**:
  - Quotes from industry leaders on acquiring status phone numbers.
- **Footer**:
  - Monogram `NEMARK SIM VIP`, AML policy, Terms, VIP hotline.

---

### 3.4 Template 4: Sports Balls (Molten Sport VN)

- **Slug Detection**: `slug.includes('bong') || slug.includes('the-thao') || slug.includes('sport')`
- **Theme & Styling**:
  - Font: Athletic bold `font-sans`
  - Colors:
    - Background: Clean Bright `#FFFFFF` & Light Sport Blue `#F0F9FF` / `#F8FAFC`
    - Brand Blue: Athletic Azure `#0284C7` / `#0088CC` (buttons, badges)
    - Dark Navy: `#0C4A6E` / `#082F49`
    - Accent Red / Gold: FIFA Red `#EF4444`, FIBA Gold `#F59E0B`
    - Border: Clean `#E2E8F0` / `#BAE6FD`
- **Header & Navigation**:
  - Brand Logo: Soccer Ball icon + `MOLTEN SPORT VN`
  - Topbar: `⚽ PHÂN PHỐI BÓNG THỂ THAO CHÍNH HÃNG MOLTEN, MIKASA • CHUẨN FIFA QUALITY PRO • HOTLINE: 0938 111 222 • FREESHIP TOÀN QUỐC`
  - Nav links: `Trang Chủ`, `Bóng Đá Sân Cỏ`, `Bóng Rổ Da Thật`, `Bóng Chuyền Da`, `Phụ Kiện Thể Thao`
  - Cart button with dynamic badge: `GIỎ HÀNG (${cartCount})` in rounded pill.
- **Hero Section**:
  - Badge: `🏆 TIÊU CHUẨN THI ĐẤU QUỐC TẾ FIFA & FIBA`
  - Heading: `Bóng Thể Thao Cao Cấp / Chính Hãng 100%`
  - Subtitle: `Chuyên cung cấp bóng đá, bóng rổ, bóng chuyền tiêu chuẩn thi đấu Olympic và V-League. Độ nảy chuẩn xác, vật liệu da PU chống mài mòn vượt trội.`
  - Left CTA: `KHÁM PHÁ BỘ SƯU TẬP` (pill button)
  - Right Featured Card:
    - Basketball image/visual representation
    - Title: `Bóng Rổ Molten BG4500 Da Thật`
    - Subtitle: `Bóng thi đấu chính thức giải bóng rổ FIBA World Cup.`
    - Button: `MUA NGAY (1.450.000 đ)` -> increments cart count, triggers toast.
- **Featured Products Showcase (Filterable)**:
  - Filter tabs: `Tất Cả`, `Bóng Đá`, `Bóng Rổ`, `Bóng Chuyền`
  - Cards matching mockup:
    1. `Bóng Đá Molten Vantaggio 5000` (FIFA QUALITY PRO) — 1.890.000 đ (Bóng thi đấu chính thức AFC Champions League, công nghệ ACENTEC)
    2. `Bóng Rổ Molten BG4500 Da Thật` (FIBA APPROVED • HOT) — 1.450.000 đ (Da hạt nổi tăng độ bám tay, độ nảy đàn hồi chuẩn xác từng mm)
    3. `Bóng Chuyền Mikasa V200W` (OLYMPIC TOKYO) — 1.680.000 đ (18 múi khí động học cân bằng xoáy khí, da sợi nhỏ cao cấp)
    4. `Bóng Đá Molten F5V4800 Sân Cỏ Nhân Tạo` (FIFA BASIC) — 890.000 đ (Chống mài mòn gai cỏ 7 người, giữ hơi gấp 3 lần)
  - Action: "Thêm vào giỏ" pill button with instant cart counter update.
- **Interactive Component — Ball Pressure & Rebound Bounce Simulator**:
  - Ball selector: `Bóng Đá Số 5`, `Bóng Rổ Số 7`, `Bóng Chuyền Số 5`
  - Pressure slider: `0.5 bar` to `1.2 bar` (or `7 psi` to `17 psi`)
  - "Thử Độ Nảy & Áp Suất" button:
    - Ball bounce animation.
    - Live height calculation (e.g. `142 cm` - Rebound chuẩn FIFA: 135–155cm).
    - Status evaluation:
      - `< 0.65 bar`: `⚠️ Áp suất quá mềm (Độ nảy 115cm) — Cần bơm thêm hơi`
      - `0.70 – 0.90 bar`: `✅ ĐẠT CHUẨN FIFA QUALITY PRO (Độ nảy 142cm) — Thi đấu hoàn hảo`
      - `> 1.05 bar`: `⚠️ Quá căng (Độ nảy 170cm) — Nguy cơ tổn hại van và da bóng`
- **Trust Guarantees**:
  - `100% Chính Hãng Nhập Khẩu Nguyên Hộp`
  - `Đổi Mới 1-1 Trong 30 Ngày Nếu Lỗi Van Xì`
  - `Tặng Kèm Kim Bơm Inox & Túi Lưới Chuyên Dụng`
  - `Giao Hàng Hỏa Tốc 2H Nội Thành`.
- **Footer**:
  - `© 2026 Molten Sport Vietnam • Đại Lý Độc Quyền Bóng Thể Thao Cao Cấp. Thiết kế bởi Nemark Digital.`

---

## 4. State Management in `LiveWebsiteSimulator.tsx`

To support all 4 templates without performance regression or state leakage, the Worker should declare the following state hooks in `LiveWebsiteSimulator`:

```typescript
// Women's Fashion State
const [fashionTab, setFashionTab] = useState<'all' | 'dress' | 'office'>('all')
const [fashionHeight, setFashionHeight] = useState(162)
const [fashionWeight, setFashionWeight] = useState(50)

// Luxury Jewelry State
const [jewelryTab, setJewelryTab] = useState<'all' | 'rings' | 'necklaces' | 'bracelets'>('all')
const [jewelryCarat, setJewelryCarat] = useState('1.0')
const [jewelryClarity, setJewelryClarity] = useState('VVS1')
const [jewelryColor, setJewelryColor] = useState('D')
const [isGiaVerifying, setIsGiaVerifying] = useState(false)
const [giaVerified, setGiaVerified] = useState(false)

// Beautiful SIM Cards State
const [simSearch, setSimSearch] = useState('')
const [simCarrier, setSimCarrier] = useState('all')
const [simType, setSimType] = useState('all')

// Sports Balls State
const [ballTab, setBallTab] = useState<'all' | 'football' | 'basketball' | 'volleyball'>('all')
const [ballPressure, setBallPressure] = useState(0.8)
const [ballType, setBallType] = useState<'football' | 'basketball' | 'volleyball'>('football')
const [isTestingBounce, setIsTestingBounce] = useState(false)
const [bounceResult, setBounceResult] = useState<string | null>(null)
```

And reuse shared helpers:
- `cartCount`, `setCartCount`
- `showNotification`, `notify(...)`
- `likedItems`, `toggleLike(id)`
- `renderMobileDrawer(...)`
- `scrollToSection(...)`

---

## 5. Viewport Adaptation Plan (PC / Tablet / Mobile)

| Viewport | Mode | Key Adaptation Rules |
|---|---|---|
| **Desktop** (`100%`) | Desktop Simulator | Full sticky navbar with all links, 3–4 column product grids (`grid-cols-4` or `grid-cols-3`), spacious padding (`py-12 px-8`), full-width hero with side-by-side elements. |
| **Tablet** (`768px`) | Tablet Simulator (`isMobileView = true`) | Hamburger menu triggers `renderMobileDrawer`, 2-column product grids (`grid-cols-2`), compact hero, comfortable touch targets. |
| **Mobile** (`390px`) | Mobile Simulator (`isMobileView = true`) | Hamburger menu triggers `renderMobileDrawer`, single or 2-column compact grid (`grid-cols-1 sm:grid-cols-2` or `grid-cols-2 gap-2`), smaller headings (`text-2xl`), stacked controls in filter and calculation widgets. |

---

## 6. Caveats

1. **Korean TOPIK Simulator (R2)**:
   This report exclusively specifies the remaining 4 fallbacks under Requirement R3. The Korean TOPIK website (`website-tieng-han-topik`) is concurrently investigated under Requirement R2. Both R2 and R3 updates will live side-by-side in `LiveWebsiteSimulator.tsx`. The Worker should insert the R3 branches right before the final generic fallback, leaving room for R2.
2. **Generic Fallback Preservation**:
   The final generic fallback (lines 1826–1906) should remain as a safety fallback for any newly created or untracked slugs, but will no longer be reached by any of the 12 officially registered website templates.
3. **No External Image Breakage**:
   The UI should use styled Tailwind CSS component cards, Lucide icons, and CSS gradients for maximum rendering speed and crispness across all viewports, while referencing verified local project images where appropriate (`/projects/fashion-full.png`, `/projects/sim-so-dep.png`, `/projects/mockup-ban-bong.png`, `/projects/mockup-trang-suc.png`).

---

## 7. Conclusion

Requirement R3 has been fully analyzed and specified. All 4 templates currently falling into the generic 3-tier pricing table have authentic, high-conversion, industry-specific designs ready for implementation in `LiveWebsiteSimulator.tsx`.

- **Women's Fashion**: Maison De Rose with Spring/Summer 2026 collection, Flash Sale, and Smart Size Advisor.
- **Luxury Jewelry**: Aurum Haute Joaillerie with Royal Collection, 4Cs GIA Diamond Valuation Lab, and Swiss Laser Engraving.
- **Beautiful SIM Cards**: Nemark SIM VIP with real-time substring search, carrier/feng shui filters, and 0% installment estimator.
- **Sports Balls**: Molten Sport VN with FIFA Quality Pro / FIBA World Cup badges, filterable catalog, and interactive Pressure & Bounce Simulator.

Implementing these 4 branches will completely eliminate the generic pricing table for all catalog templates, delivering a genuine, impressive "Web Tương Tác" experience for prospective clients.

---

## 8. Verification Method

To independently verify the survey findings and subsequent implementation:
1. **Source Code Inspection**:
   - Inspect `components/common/modal/LiveWebsiteSimulator.tsx`: Verify the branches for `website-thoi-trang-nu`, `website-trang-suc-cao-cap`, `website-sim-so-dep`, and `website-ban-bong-the-thao`.
2. **Build Verification**:
   - Run `npm run build` to confirm zero TypeScript errors, valid JSX syntax, and correct imports.
3. **Runtime & Interactive Verification**:
   - In the browser, navigate to `/mau-website/website-thoi-trang-nu`, `/mau-website/website-trang-suc-cao-cap`, `/mau-website/website-sim-so-dep`, `/mau-website/website-ban-bong-the-thao`.
   - Click "Xem Demo Trực Tiếp" and toggle "Web Tương Tác".
   - Confirm that each template displays its branded live website and interactive widget, and NEVER the generic "Gói Tiêu Chuẩn 3.900.000 đ" pricing table.
   - Switch between Desktop, Tablet, and Mobile viewports to verify responsiveness and mobile drawer behavior.
