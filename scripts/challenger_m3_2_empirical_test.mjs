import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

const TEMPLATES = [
    {
        name: "Women's Fashion (MAISON DE ROSE)",
        slug: 'website-thoi-trang-nu',
        brandText: 'MAISON DE ROSE',
        expectedSectionIds: ['fashion-hero', 'fashion-categories', 'fashion-bestsellers', 'fashion-size-advisor', 'fashion-boutiques'],
        testInteractions: async (page, assert) => {
            console.log('    -> Testing Fashion Interactive Features (Smart Size Advisor & Filters)...');
            
            // 1. Test Filter Tabs
            const initialCount = await page.evaluate(() => document.querySelectorAll('#fashion-bestsellers .grid > div').length);
            assert('Fashion bestsellers initially rendered', initialCount === 4, `Found ${initialCount} products`);

            // Switch to 'dress' tab
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#fashion-bestsellers button'));
                const dressBtn = btns.find(b => b.textContent.includes('Đầm Dạ Hội'));
                if (dressBtn) dressBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));
            const dressCount = await page.evaluate(() => document.querySelectorAll('#fashion-bestsellers .grid > div').length);
            assert('Fashion dress filter applied', dressCount === 2, `Found ${dressCount} dress items`);

            // Switch back to 'all' tab
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#fashion-bestsellers button'));
                const allBtn = btns.find(b => b.textContent.includes('Tất Cả'));
                if (allBtn) allBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            // 2. Test Smart Size & Silhouette Advisor
            const initialSize = await page.evaluate(() => {
                const el = document.querySelector('#fashion-size-advisor');
                return el ? el.innerText.includes('SIZE M') : false;
            });
            assert('Smart Size Advisor initial size is M (162cm/50kg)', initialSize);

            // Change height to 172 and weight to 65 using React-compatible value setter
            await page.evaluate(() => {
                const inputs = Array.from(document.querySelectorAll('#fashion-size-advisor input[type="range"]'));
                if (inputs[0] && inputs[1]) {
                    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    // Height slider
                    nativeSetter.call(inputs[0], '172');
                    inputs[0].dispatchEvent(new Event('input', { bubbles: true }));
                    inputs[0].dispatchEvent(new Event('change', { bubbles: true }));
                    // Weight slider
                    nativeSetter.call(inputs[1], '65');
                    inputs[1].dispatchEvent(new Event('input', { bubbles: true }));
                    inputs[1].dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
            await new Promise(r => setTimeout(r, 400));

            const updatedSize = await page.evaluate(() => {
                const el = document.querySelector('#fashion-size-advisor');
                return el ? el.innerText.includes('SIZE XL') : false;
            });
            assert('Smart Size Advisor dynamically recalculated to SIZE XL for 172cm/65kg', updatedSize);

            // 3. Test Heart/Like button
            const likeToggled = await page.evaluate(() => {
                const likeBtn = document.querySelector('#fashion-bestsellers button[class*="backdrop-blur"]');
                if (likeBtn) {
                    likeBtn.click();
                    return true;
                }
                return false;
            });
            assert('Fashion like/favorite toggle clicked', likeToggled);
            await new Promise(r => setTimeout(r, 400));
        }
    },
    {
        name: "Luxury Jewelry (AURUM HAUTE JOAILLERIE)",
        slug: 'website-trang-suc-cao-cap',
        brandText: 'AURUM',
        expectedSectionIds: ['jewelry-hero', 'jewelry-categories', 'jewelry-flagship', 'jewelry-gia-lab', 'jewelry-bridal', 'jewelry-boutiques'],
        testInteractions: async (page, assert) => {
            console.log('    -> Testing Jewelry Interactive Features (GIA Valuation Lab & Laser Simulation)...');

            // 1. Test Filter Tabs
            const initialCount = await page.evaluate(() => document.querySelectorAll('#jewelry-flagship .grid > div').length);
            assert('Jewelry flagship initially rendered', initialCount === 4, `Found ${initialCount} items`);

            // Switch to 'rings' tab
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#jewelry-flagship button'));
                const ringsBtn = btns.find(b => b.textContent.includes('Nhẫn Nữ'));
                if (ringsBtn) ringsBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));
            const ringsCount = await page.evaluate(() => document.querySelectorAll('#jewelry-flagship .grid > div').length);
            assert('Jewelry rings filter applied', ringsCount === 1, `Found ${ringsCount} ring items`);

            // Switch back to 'all'
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#jewelry-flagship button'));
                const allBtn = btns.find(b => b.textContent.includes('Tất Cả'));
                if (allBtn) allBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            // 2. Test GIA Diamond Valuation Lab selectors
            const initialPrice = await page.evaluate(() => {
                const el = document.querySelector('#jewelry-gia-lab');
                return el ? el.innerText.match(/([0-9.]+)\s*đ/)?.[0] : null;
            });
            assert('GIA Lab has initial price estimate', !!initialPrice, `Initial: ${initialPrice}`);

            // Switch Carat to 2.0 CT
            await page.evaluate(() => {
                const caratBtn = Array.from(document.querySelectorAll('#jewelry-gia-lab button')).find(b => b.textContent.includes('2.0 CT'));
                if (caratBtn) caratBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            const newPrice = await page.evaluate(() => {
                const el = document.querySelector('#jewelry-gia-lab');
                return el ? el.innerText.match(/([0-9.]+)\s*đ/)?.[0] : null;
            });
            assert('GIA Lab price updated for 2.0 CT', newPrice && newPrice !== initialPrice, `New Price: ${newPrice}`);

            // 3. Test Laser Inscription Simulation
            const verifyBtnClicked = await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#jewelry-gia-lab button'));
                const vBtn = btns.find(b => b.textContent.includes('Xác Thực Mã Khắc Laser'));
                if (vBtn) {
                    vBtn.click();
                    return true;
                }
                return false;
            });
            assert('Clicked GIA Laser Inscription Verification button', verifyBtnClicked);

            // Wait 1200ms for verification animation and state update
            await new Promise(r => setTimeout(r, 1200));

            const isVerified = await page.evaluate(() => {
                const text = document.querySelector('#jewelry-gia-lab')?.innerText || '';
                return text.includes('Xác thực khớp 100% cơ sở dữ liệu GIA toàn cầu');
            });
            assert('GIA Laser Inscription verified successfully in 100% matching state', isVerified);
        }
    },
    {
        name: "Beautiful SIM Cards (NEMARK SIM VIP)",
        slug: 'website-sim-so-dep',
        brandText: 'NEMARK SIM VIP',
        expectedSectionIds: ['sim-hero', 'sim-search-engine', 'sim-showcase', 'sim-installment', 'sim-perks'],
        testInteractions: async (page, assert) => {
            console.log('    -> Testing SIM Interactive Features (Search, Filters, Installment Calc)...');

            // 1. Initial SIM count
            const initialCount = await page.evaluate(() => document.querySelectorAll('#sim-showcase .grid > div').length);
            assert('SIM showcase initially rendered 8 VIP SIMs', initialCount === 8, `Found ${initialCount} SIMs`);

            // 2. Test Live Search Input with React-compatible value setter
            await page.evaluate(() => {
                const input = document.querySelector('#sim-search-engine input[type="text"]');
                if (input) {
                    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    nativeSetter.call(input, '8888');
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                    input.dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
            await new Promise(r => setTimeout(r, 400));
            const searchCount = await page.evaluate(() => document.querySelectorAll('#sim-showcase .grid > div').length);
            assert('Live search for "8888" filters correctly', searchCount === 1, `Found ${searchCount} SIMs matching 8888`);

            // Clear search via Reset button
            await page.evaluate(() => {
                const resetBtn = Array.from(document.querySelectorAll('#sim-search-engine button')).find(b => b.textContent.includes('Đặt lại bộ lọc'));
                if (resetBtn) resetBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));
            const resetCount = await page.evaluate(() => document.querySelectorAll('#sim-showcase .grid > div').length);
            assert('Reset filters restored all 8 SIMs', resetCount === 8, `Found ${resetCount} SIMs`);

            // 3. Test Carrier Filter
            await page.evaluate(() => {
                const selects = Array.from(document.querySelectorAll('#sim-search-engine select'));
                if (selects[0]) {
                    selects[0].value = 'vinaphone';
                    selects[0].dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
            await new Promise(r => setTimeout(r, 400));
            const vinaCount = await page.evaluate(() => document.querySelectorAll('#sim-showcase .grid > div').length);
            assert('Carrier filter "Vinaphone" applied', vinaCount === 2, `Found ${vinaCount} Vinaphone SIMs`);

            // Reset back
            await page.evaluate(() => {
                const selects = Array.from(document.querySelectorAll('#sim-search-engine select'));
                if (selects[0]) {
                    selects[0].value = 'all';
                    selects[0].dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
            await new Promise(r => setTimeout(r, 400));

            // 4. Test "Tính Trả Góp" button linking to calculator
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#sim-showcase button'));
                const calcBtn = btns.find(b => b.textContent.includes('Tính Trả Góp'));
                if (calcBtn) calcBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            // 5. Test Installment Calculator percentage and term buttons
            const initialMonthly = await page.evaluate(() => {
                const el = document.querySelector('#sim-installment');
                return el ? el.innerText.match(/([0-9.]+)\s*đ\s*\/\s*tháng/)?.[0] : null;
            });
            assert('Installment calculator rendered monthly payment', !!initialMonthly, `Monthly: ${initialMonthly}`);

            // Change prepayment to 50%
            await page.evaluate(() => {
                const pctBtn = Array.from(document.querySelectorAll('#sim-installment button')).find(b => b.textContent.trim() === '50%');
                if (pctBtn) pctBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            // Change term to 24 months
            await page.evaluate(() => {
                const monthBtn = Array.from(document.querySelectorAll('#sim-installment button')).find(b => b.textContent.includes('24 tháng'));
                if (monthBtn) monthBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            const updatedMonthly = await page.evaluate(() => {
                const el = document.querySelector('#sim-installment');
                return el ? el.innerText.match(/([0-9.]+)\s*đ\s*\/\s*tháng/)?.[0] : null;
            });
            assert('Installment calculator updated for 50% prepayment and 24 months', updatedMonthly && updatedMonthly !== initialMonthly, `Updated: ${updatedMonthly}`);
        }
    },
    {
        name: "Sports Balls (MOLTEN SPORT VN)",
        slug: 'website-ban-bong-the-thao',
        brandText: 'MOLTEN SPORT VN',
        expectedSectionIds: ['sport-hero', 'sport-products', 'sport-pressure-lab', 'sport-guarantees', 'sport-footer'],
        testInteractions: async (page, assert) => {
            console.log('    -> Testing Sports Ball Interactive Features (Pressure & Bounce Simulator)...');

            // 1. Initial ball count
            const initialCount = await page.evaluate(() => document.querySelectorAll('#sport-products .grid > div').length);
            assert('Sports balls catalog initially rendered 6 items', initialCount === 6, `Found ${initialCount} balls`);

            // 2. Test Category Tabs ('all' -> 'basketball')
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#sport-products button'));
                const bballBtn = btns.find(b => b.textContent.includes('Bóng Rổ'));
                if (bballBtn) bballBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));
            const bballCount = await page.evaluate(() => document.querySelectorAll('#sport-products .grid > div').length);
            assert('Filtered basketball items', bballCount === 2, `Found ${bballCount} basketballs`);

            // Switch back to 'all'
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#sport-products button'));
                const allBtn = btns.find(b => b.textContent.includes('Tất Cả'));
                if (allBtn) allBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            // 3. Test Ball Pressure & Rebound Bounce Simulator
            // Select Basketball
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#sport-pressure-lab button'));
                const bBtn = btns.find(b => b.textContent.includes('Bóng Rổ Số 7'));
                if (bBtn) bBtn.click();
            });
            await new Promise(r => setTimeout(r, 400));

            // Set pressure to 0.70 Bar
            await page.evaluate(() => {
                const slider = document.querySelector('#sport-pressure-lab input[type="range"]');
                if (slider) {
                    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
                    nativeSetter.call(slider, '0.70');
                    slider.dispatchEvent(new Event('input', { bubbles: true }));
                    slider.dispatchEvent(new Event('change', { bubbles: true }));
                }
            });
            await new Promise(r => setTimeout(r, 400));

            // Click "Thử Độ Nảy & Áp Suất"
            const testBtnClicked = await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('#sport-pressure-lab button'));
                const testBtn = btns.find(b => b.textContent.includes('Thử Độ Nảy & Áp Suất') || b.textContent.includes('Đo Độ Nảy'));
                if (testBtn) {
                    testBtn.click();
                    return true;
                }
                return false;
            });
            assert('Clicked Rebound Bounce Test button', testBtnClicked);

            // Wait 1200ms for bounce physics animation and result calculation
            await new Promise(r => setTimeout(r, 1200));

            const bounceHeight = await page.evaluate(() => {
                const text = document.querySelector('#sport-pressure-lab')?.innerText || '';
                const match = text.match(/([0-9]+)\s*cm/);
                return match ? parseInt(match[1]) : 0;
            });
            assert('Bounce Simulator computed valid rebound height', bounceHeight > 50 && bounceHeight < 300, `Height: ${bounceHeight} cm`);

            const hasFibaStatus = await page.evaluate(() => {
                const text = document.querySelector('#sport-pressure-lab')?.innerText || '';
                return text.includes('FIBA APPROVED') || text.includes('FIBA LEVEL 1') || text.includes('TIÊU CHUẨN');
            });
            assert('Bounce Simulator verified FIBA compliance status evaluation', hasFibaStatus);
        }
    }
];

async function runEmpiricalStressHarness() {
    console.log('========================================================================');
    console.log('  CHALLENGER M3_2: EMPIRICAL VERIFICATION & ADVERSARIAL STRESS HARNESS  ');
    console.log('========================================================================\n');

    const browser = await puppeteer.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--window-size=1920,1080'
        ]
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    const pageErrors = [];
    const consoleErrors = [];

    page.on('pageerror', err => {
        pageErrors.push(err.message);
        console.error('  [BROWSER ERROR]:', err.message);
    });

    page.on('console', msg => {
        if (msg.type() === 'error') {
            consoleErrors.push(msg.text());
        }
    });

    const results = {
        totalPassed: 0,
        totalFailed: 0,
        failures: []
    };

    function assert(name, condition, details = '') {
        if (condition) {
            console.log(`    [PASS] ${name}${details ? ' — ' + details : ''}`);
            results.totalPassed++;
        } else {
            console.error(`    [FAIL] ${name}${details ? ' — ' + details : ''}`);
            results.totalFailed++;
            results.failures.push({ name, details });
        }
    }

    try {
        for (const tmpl of TEMPLATES) {
            console.log(`\n========================================================================`);
            console.log(`Testing Template: ${tmpl.name} (slug: ${tmpl.slug})`);
            console.log(`========================================================================`);

            // Step 1: Navigate to template detail page
            console.log('  Step 1: Navigating to page...');
            const url = `${BASE_URL}/mau-website/${tmpl.slug}`;
            const res = await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
            assert('Page HTTP 200 OK', res.status() === 200, `Status: ${res.status()}`);

            // Step 2: Open DevicePreviewModal
            console.log('  Step 2: Opening Device Preview Modal...');
            const opened = await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('button'));
                const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO (PC / TABLET / MOBILE)'));
                if (demoBtn) {
                    demoBtn.click();
                    return true;
                }
                return false;
            });
            assert('XEM DEMO button found and clicked', opened);
            await new Promise(r => setTimeout(r, 800));

            // Step 3: Switch to "Web Tương Tác" mode
            console.log('  Step 3: Switching to "Web Tương Tác" mode...');
            const switched = await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('button'));
                const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
                if (interBtn) {
                    interBtn.click();
                    return true;
                }
                return false;
            });
            assert('Switched to Web Tương Tác mode', switched);
            await new Promise(r => setTimeout(r, 800));

            // Step 4: Verify Identity & No Generic Fallback
            console.log('  Step 4: Verifying template identity and absence of generic fallback...');
            const brandCheck = await page.evaluate((brandText) => {
                const text = document.body.innerText;
                return {
                    hasBrand: text.includes(brandText),
                    hasGenericCards: text.includes('Gói Tiêu Chuẩn 3.900.000 đ') || text.includes('Gói Chuyên Nghiệp 6.900.000 đ')
                };
            }, tmpl.brandText);
            assert(`Authentic Brand "${tmpl.brandText}" rendered`, brandCheck.hasBrand);
            assert('Generic 3-tier pricing fallback NOT rendered', !brandCheck.hasGenericCards);

            // Step 5: Verify Desktop Responsiveness & Layout
            console.log('  Step 5: Testing Desktop mode...');
            await page.evaluate(() => {
                const btn = document.querySelector('button[title="Màn hình PC / Desktop"]');
                if (btn) btn.click();
            });
            await new Promise(r => setTimeout(r, 600));

            const desktopOverflow = await page.evaluate(() => {
                const container = document.querySelector('div.overflow-x-hidden.overflow-y-auto');
                if (!container) return { exists: false };
                return {
                    exists: true,
                    clientWidth: container.clientWidth,
                    scrollWidth: container.scrollWidth,
                    hasOverflow: container.scrollWidth > container.clientWidth
                };
            });
            assert('Desktop container has zero horizontal overflow', desktopOverflow.exists && !desktopOverflow.hasOverflow, `clientWidth: ${desktopOverflow.clientWidth}px, scrollWidth: ${desktopOverflow.scrollWidth}px`);

            // Step 6: Test Tablet mode (768px frame)
            console.log('  Step 6: Testing Tablet mode (768px frame)...');
            await page.evaluate(() => {
                const btn = document.querySelector('button[title="Màn hình Tablet / iPad"]');
                if (btn) btn.click();
            });
            await new Promise(r => setTimeout(r, 800));

            const tabletOverflow = await page.evaluate(() => {
                const container = document.querySelector('div.overflow-x-hidden.overflow-y-auto');
                if (!container) return { exists: false };
                return {
                    exists: true,
                    clientWidth: container.clientWidth,
                    scrollWidth: container.scrollWidth,
                    overflowDiff: container.scrollWidth - container.clientWidth,
                    hasOverflow: container.scrollWidth > container.clientWidth
                };
            });
            assert('Tablet mode container width <= 768px', tabletOverflow.clientWidth <= 768, `clientWidth: ${tabletOverflow.clientWidth}px`);
            assert('Tablet mode zero horizontal overflow', !tabletOverflow.hasOverflow, `scrollWidth: ${tabletOverflow.scrollWidth}px, clientWidth: ${tabletOverflow.clientWidth}px (diff: ${tabletOverflow.overflowDiff}px)`);

            // Step 7: Test Mobile mode (414px device frame)
            console.log('  Step 7: Testing Mobile mode (414px device frame)...');
            await page.evaluate(() => {
                const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
                if (btn) btn.click();
            });
            await new Promise(r => setTimeout(r, 800));

            const mobileFrameOverflow = await page.evaluate(() => {
                const container = document.querySelector('div.overflow-x-hidden.overflow-y-auto');
                if (!container) return { exists: false };
                return {
                    exists: true,
                    clientWidth: container.clientWidth,
                    scrollWidth: container.scrollWidth,
                    overflowDiff: container.scrollWidth - container.clientWidth,
                    hasOverflow: container.scrollWidth > container.clientWidth
                };
            });
            assert('Mobile frame container width <= 414px', mobileFrameOverflow.clientWidth <= 414, `clientWidth: ${mobileFrameOverflow.clientWidth}px`);
            assert('Mobile frame container zero horizontal overflow', !mobileFrameOverflow.hasOverflow, `scrollWidth: ${mobileFrameOverflow.scrollWidth}px, clientWidth: ${mobileFrameOverflow.clientWidth}px (diff: ${mobileFrameOverflow.overflowDiff}px)`);

            // Check each specific section inside mobile frame
            console.log('    -> Verifying section-by-section horizontal overflow inside mobile frame:');
            for (const secId of tmpl.expectedSectionIds) {
                const secOverflow = await page.evaluate((id) => {
                    const el = document.getElementById(id);
                    if (!el) return { exists: false };
                    return {
                        exists: true,
                        clientWidth: el.clientWidth,
                        scrollWidth: el.scrollWidth,
                        overflowDiff: el.scrollWidth - el.clientWidth,
                        hasOverflow: el.scrollWidth > el.clientWidth
                    };
                }, secId);

                assert(
                    `Section #${secId} zero horizontal overflow`,
                    secOverflow.exists && !secOverflow.hasOverflow,
                    `scrollWidth: ${secOverflow.scrollWidth}px, clientWidth: ${secOverflow.clientWidth}px (diff: ${secOverflow.overflowDiff}px)`
                );
            }

            // Step 8: Test Interactive Features
            console.log('  Step 8: Testing Interactive Domain Features...');
            await tmpl.testInteractions(page, assert);

            // Step 9: Test CTA Clicks triggering onOpenContactModal
            console.log('  Step 9: Testing CTA buttons & Contact/Deposit Modal trigger...');
            const ctaClicked = await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('button'));
                const ctaBtn = btns.find(b => 
                    b.textContent.includes('ĐẶT MẪU NÀY') || 
                    b.textContent.includes('ĐẶT CỌC MẪU NÀY') ||
                    b.textContent.includes('GIỮ SỐ NGAY') ||
                    b.textContent.includes('ĐẶT LỊCH VIP')
                );
                if (ctaBtn) {
                    ctaBtn.click();
                    return true;
                }
                return false;
            });
            assert('Primary CTA button clicked', ctaClicked);
            await new Promise(r => setTimeout(r, 600));

            // Verify OrderDepositModal or Contact Modal is opened
            const depositModalOpen = await page.evaluate(() => {
                const text = document.body.innerText;
                return text.includes('100.000') || text.includes('Đặt cọc') || text.includes('VietQR') || text.includes('Zalo') || text.includes('Thông tin liên hệ');
            });
            assert('Deposit modal / Contact modal opened successfully upon CTA click', depositModalOpen);

            // Close deposit modal if open
            await page.evaluate(() => {
                const closeBtns = Array.from(document.querySelectorAll('button[title*="Đóng"], button[aria-label*="Close"], button:has(svg)'));
                for (const b of closeBtns) {
                    if (b.innerText === '' || b.textContent.includes('Đóng') || b.querySelector('svg.lucide-x')) {
                        b.click();
                        break;
                    }
                }
            });
            await new Promise(r => setTimeout(r, 400));

            // Close DevicePreviewModal (press Escape)
            await page.keyboard.press('Escape');
            await new Promise(r => setTimeout(r, 600));
        }

        // Step 10: Real Viewport Mobile Stress Test (390px iPhone 12/13/14 Pro viewport)
        console.log('\n========================================================================');
        console.log('  Step 10: Real Viewport Mobile Stress Test (390px & 414px Viewports)  ');
        console.log('========================================================================');

        for (const tmpl of TEMPLATES) {
            console.log(`\n  Checking 390px Real Viewport for ${tmpl.name}...`);
            await page.setViewport({ width: 390, height: 844 });
            await page.goto(`${BASE_URL}/mau-website/${tmpl.slug}`, { waitUntil: 'networkidle2' });
            await new Promise(r => setTimeout(r, 600));

            // Open Preview Modal on 390px
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('button'));
                const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO'));
                if (demoBtn) demoBtn.click();
            });
            await new Promise(r => setTimeout(r, 800));

            // Switch to interactive mode
            await page.evaluate(() => {
                const btns = Array.from(document.querySelectorAll('button'));
                const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
                if (interBtn) interBtn.click();
            });
            await new Promise(r => setTimeout(r, 800));

            // Force mobile device mode
            await page.evaluate(() => {
                const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
                if (btn) btn.click();
            });
            await new Promise(r => setTimeout(r, 600));

            // Measure scrollWidth vs clientWidth on all elements inside simulator
            const overflowAudit = await page.evaluate(() => {
                const container = document.querySelector('div.overflow-x-hidden.overflow-y-auto');
                if (!container) return { found: false };
                
                const allElements = container.querySelectorAll('*');
                const offendingElements = [];
                allElements.forEach(el => {
                    if (el.scrollWidth > el.clientWidth + 2) {
                        const style = window.getComputedStyle(el);
                        if (style.overflowX !== 'hidden' && style.overflow !== 'hidden') {
                            offendingElements.push({
                                tag: el.tagName,
                                id: el.id,
                                className: el.className ? el.className.toString().slice(0, 50) : '',
                                clientWidth: el.clientWidth,
                                scrollWidth: el.scrollWidth,
                                diff: el.scrollWidth - el.clientWidth
                            });
                        }
                    }
                });

                return {
                    found: true,
                    containerClientWidth: container.clientWidth,
                    containerScrollWidth: container.scrollWidth,
                    containerOverflow: container.scrollWidth > container.clientWidth,
                    offendingCount: offendingElements.length,
                    offendingElements: offendingElements.slice(0, 5)
                };
            });

            assert(
                `${tmpl.name} on 390px Viewport: container zero horizontal overflow`,
                overflowAudit.found && !overflowAudit.containerOverflow,
                `containerClientWidth: ${overflowAudit.containerClientWidth}px, scrollWidth: ${overflowAudit.containerScrollWidth}px`
            );
            assert(
                `${tmpl.name} on 390px Viewport: zero unclipped overflowing children`,
                overflowAudit.offendingCount === 0,
                `offendingCount: ${overflowAudit.offendingCount} ${overflowAudit.offendingElements?.map(e => `${e.tag}.${e.className} (${e.diff}px)`).join('; ') || ''}`
            );

            await page.keyboard.press('Escape');
            await new Promise(r => setTimeout(r, 400));
        }

        // Final Assertions on Errors
        console.log('\n========================================================================');
        console.log('  FINAL VERIFICATION SUMMARY  ');
        console.log('========================================================================');
        assert('Zero unhandled browser page errors', pageErrors.length === 0, `Page errors: ${pageErrors.join(', ')}`);
        assert('Zero browser console errors', consoleErrors.length === 0, `Console errors: ${consoleErrors.join(', ')}`);

        console.log(`\nFinal Test Suite Count: ${results.totalPassed} PASSED, ${results.totalFailed} FAILED`);
        if (results.failures.length > 0) {
            console.log('\nFailures recorded:');
            results.failures.forEach(f => console.log(`  - ${f.name} (${f.details})`));
        }

    } catch (err) {
        console.error('Test runner exception:', err);
        results.totalFailed++;
    } finally {
        await browser.close();
        if (results.totalFailed > 0) {
            process.exit(1);
        } else {
            process.exit(0);
        }
    }
}

runEmpiricalStressHarness();
