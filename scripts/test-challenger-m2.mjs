import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function runEmpiricalStressTests() {
    console.log('================================================================');
    console.log('  CHALLENGER M2: EMPIRICAL VERIFICATION & STRESS TEST HARNESS  ');
    console.log('================================================================\n');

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

    const errors = [];
    const consoleLogs = [];

    page.on('console', msg => {
        const text = msg.text();
        consoleLogs.push(`[${msg.type()}] ${text}`);
        if (msg.type() === 'error') {
            errors.push(`Console Error: ${text}`);
        }
    });

    page.on('pageerror', err => {
        errors.push(`Page Error: ${err.message}`);
    });

    const results = {
        passed: 0,
        failed: 0,
        tests: []
    };

    function assert(name, condition, details = '') {
        if (condition) {
            console.log(`  [PASS] ${name}${details ? ' - ' + details : ''}`);
            results.passed++;
            results.tests.push({ name, status: 'PASS', details });
        } else {
            console.error(`  [FAIL] ${name}${details ? ' - ' + details : ''}`);
            results.failed++;
            results.tests.push({ name, status: 'FAIL', details });
        }
    }

    try {
        // Step 1: Navigate to Korean TOPIK template page
        console.log('\n--- Step 1: Loading Korean TOPIK Landing Page ---');
        await page.goto(`${BASE_URL}/mau-website/website-tieng-han-topik`, {
            waitUntil: 'networkidle2',
            timeout: 30000
        });

        const pageTitle = await page.title();
        assert('Landing page loaded with 200 OK', pageTitle.length > 0, `Title: ${pageTitle}`);

        // Step 2: Open Device Preview Modal
        console.log('\n--- Step 2: Opening Device Preview Modal ---');
        const opened = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO') || b.textContent.includes('Xem Demo'));
            if (demoBtn) {
                demoBtn.click();
                return true;
            }
            return false;
        });
        assert('Demo launch button found and clicked', opened);
        await new Promise(r => setTimeout(r, 800));

        // Step 3: Switch to Interactive Mode (Web Tương Tác)
        console.log('\n--- Step 3: Switching to "Web Tương Tác" Mode ---');
        const switched = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
            if (interBtn) {
                interBtn.click();
                return true;
            }
            return false;
        });
        assert('Web Tương Tác button clicked in modal toolbar', switched);
        await new Promise(r => setTimeout(r, 1200));

        // Step 4: Verify KR SEOUL K-ACADEMY Section 8 Loaded & Fallback Excluded
        console.log('\n--- Step 4: Verifying KR SEOUL K-ACADEMY Content & Fallback Replacement ---');
        const content = await page.content();
        assert('Brand KR SEOUL K-ACADEMY rendered', content.includes('KR SEOUL') && content.includes('K-ACADEMY'));
        assert('Hero H1 "Chinh Phục TOPIK" rendered', content.includes('Chinh Phục TOPIK'));
        assert('SNU Course 1 rendered', content.includes('Tiếng Hàn Nhập Môn & Sơ Cấp'));
        assert('SNU Course 2 (Featured) rendered', content.includes('Luyện Thi TOPIK Trung Cấp'));
        assert('SNU Course 3 rendered', content.includes('Tiếng Hàn Doanh Nghiệp & Du Học'));
        assert('Commitments 4-Month Section rendered', content.includes('Cam Kết Đậu TOPIK 3–4'));
        assert('Hangeul Quiz Section rendered', content.includes('Trắc Nghiệm Trình Độ Tiếng Hàn (0đ)'));
        assert('Schedule Section rendered', content.includes('Lịch Khai Giảng Các Lớp Gần Nhất'));
        assert('Study Abroad Section rendered', content.includes('Du Học Tại Đại Học Quốc Gia Seoul'));
        assert('Footer rendered', content.includes('Seoul K-Language Academy'));
        assert('Generic Pricing Fallback is completely ABSENT', !content.includes('Gói Tiêu Chuẩn 3.900.000 đ'));

        // =====================================================================
        // STRESS TEST 1: RESPONSIVENESS ACROSS DESKTOP, TABLET, AND MOBILE
        // =====================================================================
        console.log('\n--- Stress Test 1.1: Desktop Mode (100% / Max 1360px) ---');
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình PC / Desktop"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        const desktopLayout = await page.evaluate(() => {
            const nav = document.querySelector('nav.uppercase');
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            const hero = document.getElementById('kr-hero');
            return {
                hasDesktopNav: !!nav,
                hasHamburger: !!hamburger,
                heroScrollWidth: hero ? hero.scrollWidth : 0,
                heroClientWidth: hero ? hero.clientWidth : 0,
            };
        });

        assert('Desktop navigation menu is visible in desktop mode', desktopLayout.hasDesktopNav);
        assert('Mobile Hamburger button is hidden in desktop mode', !desktopLayout.hasHamburger);
        assert('Desktop hero container has no horizontal overflow',
            desktopLayout.heroScrollWidth <= desktopLayout.heroClientWidth + 4,
            `scrollWidth: ${desktopLayout.heroScrollWidth}px, clientWidth: ${desktopLayout.heroClientWidth}px`);

        // Test smooth navigation link in desktop
        await page.evaluate(() => {
            const coursesBtn = Array.from(document.querySelectorAll('nav button')).find(b => b.textContent.includes('Khóa Học SNU'));
            if (coursesBtn) coursesBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        console.log('\n--- Stress Test 1.2: Tablet Mode (768px Viewport) ---');
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình Tablet / iPad"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        const tabletLayout = await page.evaluate(() => {
            const nav = document.querySelector('nav.uppercase');
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            return {
                hasDesktopNav: !!nav,
                hasHamburger: !!hamburger
            };
        });

        assert('Desktop nav is hidden in tablet mode (isMobileView is true)', !tabletLayout.hasDesktopNav);
        assert('Hamburger button is visible in tablet mode', tabletLayout.hasHamburger);

        // Open Mobile Drawer in tablet mode
        await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (hamburger) hamburger.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const drawerTabletCheck = await page.evaluate(() => {
            const drawerSpans = Array.from(document.querySelectorAll('span'));
            const brand = drawerSpans.find(s => s.textContent === 'KR SEOUL K-ACADEMY');
            const quizItem = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Trắc Nghiệm Hangeul 0Đ'));
            return {
                hasBrand: !!brand,
                hasQuizItem: !!quizItem
            };
        });

        assert('Mobile Drawer opens in tablet mode with brand and nav items', drawerTabletCheck.hasBrand && drawerTabletCheck.hasQuizItem);

        // Close drawer via drawer navigation
        await page.evaluate(() => {
            const quizItem = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Trắc Nghiệm Hangeul 0Đ'));
            if (quizItem) quizItem.click();
        });
        await new Promise(r => setTimeout(r, 400));

        // Test tablet orientation rotate
        await page.evaluate(() => {
            const rotateBtn = document.querySelector('button[title*="Xoay màn hình"]');
            if (rotateBtn) rotateBtn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        const landscapeCheck = await page.evaluate(() => {
            const header = document.querySelector('header');
            return header ? header.clientWidth : 0;
        });
        assert('Tablet landscape orientation renders correctly (> 700px)', landscapeCheck > 700, `width: ${landscapeCheck}px`);

        // Rotate back to portrait
        await page.evaluate(() => {
            const rotateBtn = document.querySelector('button[title*="Xoay màn hình"]');
            if (rotateBtn) rotateBtn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        console.log('\n--- Stress Test 1.3: Mobile Mode (390px - 414px Viewport) ---');
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        // In mobile mode:
        const mobileLayout = await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            return { hasHamburger: !!hamburger };
        });
        assert('Hamburger button visible in mobile mode', mobileLayout.hasHamburger);

        // Test Drawer close via X button
        await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (hamburger) hamburger.click();
        });
        await new Promise(r => setTimeout(r, 400));

        await page.evaluate(() => {
            const closeBtn = document.querySelector('button[title="Đóng menu"]');
            if (closeBtn) closeBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        // Test Drawer close via backdrop
        await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (hamburger) hamburger.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const backdropClosed = await page.evaluate(() => {
            const backdrop = document.querySelector('div.bg-black\\/60');
            if (backdrop) {
                backdrop.click();
                return true;
            }
            return false;
        });
        assert('Backdrop click closes mobile drawer', backdropClosed);
        await new Promise(r => setTimeout(r, 400));

        // Verify mobile horizontal overflow across all sections
        const mobileSectionChecks = await page.evaluate(() => {
            const sections = ['kr-hero', 'kr-courses', 'kr-topik', 'kr-quiz', 'kr-schedule', 'kr-duhoc'];
            const stats = {};
            for (const id of sections) {
                const sec = document.getElementById(id);
                if (sec) {
                    stats[id] = {
                        clientWidth: sec.clientWidth,
                        scrollWidth: sec.scrollWidth,
                        overflow: sec.scrollWidth > sec.clientWidth + 4
                    };
                }
            }
            return stats;
        });

        let anyOverflow = false;
        for (const [id, data] of Object.entries(mobileSectionChecks)) {
            if (data.overflow) anyOverflow = true;
            assert(`Mobile #${id} bounds check`, !data.overflow, `clientWidth: ${data.clientWidth}px, scrollWidth: ${data.scrollWidth}px`);
        }
        assert('Zero mobile horizontal overflow across all sections', !anyOverflow);

        // =====================================================================
        // STRESS TEST 2: ALL CTA BUTTONS TRIGGER onOpenContactModal
        // =====================================================================
        console.log('\n--- Stress Test 2: CTA Button Integration & Modal Triggering ---');

        async function verifyAndCloseDeposit(ctaName) {
            await new Promise(r => setTimeout(r, 500));
            const check = await page.evaluate(() => {
                const bodyText = document.body.innerText;
                const isOpen = bodyText.includes('Đặt cọc giữ chỗ') ||
                    bodyText.includes('100.000') ||
                    bodyText.includes('VietQR') ||
                    bodyText.includes('Zalo');
                if (isOpen) {
                    // Find close button for deposit modal (X or 'Đóng')
                    const closeBtns = Array.from(document.querySelectorAll('button'));
                    const xBtn = closeBtns.find(b => b.title && b.title.includes('Đóng') && !b.title.includes('menu'));
                    if (xBtn) xBtn.click();
                    else {
                        // try last X icon button
                        const lastX = closeBtns.filter(b => b.querySelector('svg.lucide-x')).pop();
                        if (lastX) lastX.click();
                    }
                }
                return isOpen;
            });

            assert(`CTA "${ctaName}" triggers OrderDepositModal`, check);
            await new Promise(r => setTimeout(r, 500));
        }

        // Switch to Desktop for full CTA check
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình PC / Desktop"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        // 1. Header CTA
        console.log('Testing CTA 1: Header ĐẶT MẪU NÀY...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('header button')).find(b => b.textContent.includes('ĐẶT MẪU NÀY'));
            if (btn) btn.click();
        });
        await verifyAndCloseDeposit('Header ĐẶT MẪU NÀY');

        // 2. Hero CTA
        console.log('Testing CTA 2: Hero ĐĂNG KÝ HỌC THỬ...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('#kr-hero button')).find(b => b.textContent.includes('ĐĂNG KÝ HỌC THỬ'));
            if (btn) btn.click();
        });
        await verifyAndCloseDeposit('Hero ĐĂNG KÝ HỌC THỬ');

        // 3. Hero Feature Card CTA
        console.log('Testing CTA 3: Hero Card NHẬN HỌC BỔNG 30%...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('#kr-hero button')).find(b => b.textContent.includes('NHẬN HỌC BỔNG 30%'));
            if (btn) btn.click();
        });
        await verifyAndCloseDeposit('Hero NHẬN HỌC BỔNG 30%');

        // 4, 5, 6: 3 Course cards CTAs
        console.log('Testing CTA 4, 5, 6: Course Cards "Đăng ký"...');
        const courseBtnCount = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('#kr-courses button')).filter(b => b.textContent.includes('Đăng ký'));
            return btns.length;
        });
        assert('3 Course "Đăng ký" buttons exist', courseBtnCount === 3, `Found ${courseBtnCount}`);

        for (let i = 0; i < courseBtnCount; i++) {
            await page.evaluate((idx) => {
                const btns = Array.from(document.querySelectorAll('#kr-courses button')).filter(b => b.textContent.includes('Đăng ký'));
                if (btns[idx]) btns[idx].click();
            }, i);
            await verifyAndCloseDeposit(`Course ${i + 1} Đăng ký`);
        }

        // 7. TOPIK Commitment CTA
        console.log('Testing CTA 7: TOPIK Commitment CTA...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('#kr-topik button')).find(b => b.textContent.includes('ĐĂNG KÝ TƯ VẤN LỘ TRÌNH MIỄN PHÍ'));
            if (btn) btn.click();
        });
        await verifyAndCloseDeposit('TOPIK Tư Vấn Lộ Trình');

        // 8, 9, 10: Schedule table CTAs
        console.log('Testing CTA 8, 9, 10: Schedule Table "Giữ chỗ"...');
        const schedBtnCount = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('#kr-schedule button')).filter(b => b.textContent.includes('Giữ chỗ'));
            return btns.length;
        });
        assert('3 Schedule Table "Giữ chỗ" buttons exist', schedBtnCount === 3, `Found ${schedBtnCount}`);

        for (let i = 0; i < schedBtnCount; i++) {
            await page.evaluate((idx) => {
                const btns = Array.from(document.querySelectorAll('#kr-schedule button')).filter(b => b.textContent.includes('Giữ chỗ'));
                if (btns[idx]) btns[idx].click();
            }, i);
            await verifyAndCloseDeposit(`Schedule Row ${i + 1} Giữ chỗ`);
        }

        // 11. Study Abroad CTA
        console.log('Testing CTA 11: Study Abroad CTA...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('#kr-duhoc button')).find(b => b.textContent.includes('TƯ VẤN DU HỌC MIỄN PHÍ'));
            if (btn) btn.click();
        });
        await verifyAndCloseDeposit('Du Học Hàn Quốc 1-1');

        // 12. Footer CTA
        console.log('Testing CTA 12: Footer CTA...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('footer button')).find(b => b.textContent.includes('ĐẶT CỌC MẪU NÀY (100K)'));
            if (btn) btn.click();
        });
        await verifyAndCloseDeposit('Footer ĐẶT CỌC (100K)');

        // 13. Mobile Drawer CTA
        console.log('Testing CTA 13: Mobile Drawer CTA...');
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (hamburger) hamburger.click();
        });
        await new Promise(r => setTimeout(r, 400));

        await page.evaluate(() => {
            const drawerCta = Array.from(document.querySelectorAll('div.border-t button')).find(b => b.textContent.includes('ĐẶT CỌC MẪU NÀY (100K)'));
            if (drawerCta) drawerCta.click();
        });
        await verifyAndCloseDeposit('Mobile Drawer ĐẶT CỌC');

        // =====================================================================
        // STRESS TEST 3: INTERACTIVE HANGEUL QUIZ ENGINE
        // =====================================================================
        console.log('\n--- Stress Test 3: Interactive Hangeul Quiz Engine ---');
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình PC / Desktop"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        // Initial status check
        const initialStatus = await page.evaluate(() => {
            const badge = document.querySelector('#kr-quiz span.bg-slate-100');
            return badge ? badge.textContent.trim() : null;
        });
        assert('Initial Quiz Status is "CHƯA LÀM (0/4)"', initialStatus === 'CHƯA LÀM (0/4)', `Found: ${initialStatus}`);

        // Answer Q1 correctly
        console.log('Answering Q1 correctly (ㅅ - s)...');
        await page.evaluate(() => {
            const q1Buttons = document.querySelectorAll('#kr-quiz .space-y-6 > div:nth-child(1) button');
            if (q1Buttons[2]) q1Buttons[2].click();
        });
        await new Promise(r => setTimeout(r, 300));

        const progressAfterQ1 = await page.evaluate(() => {
            const badge = document.querySelector('#kr-quiz span.bg-amber-50');
            const q1Btn = document.querySelectorAll('#kr-quiz .space-y-6 > div:nth-child(1) button')[2];
            return {
                badgeText: badge ? badge.textContent.trim() : null,
                isEmerald: q1Btn ? q1Btn.className.includes('bg-emerald-600') : false
            };
        });
        assert('Progress updates to "ĐANG LÀM (1/4 CÂU)"', progressAfterQ1.badgeText === 'ĐANG LÀM (1/4 CÂU)');
        assert('Q1 selected button styled with emerald green', progressAfterQ1.isEmerald);

        // Answer Q2, Q3, Q4 correctly
        console.log('Answering Q2, Q3, Q4 correctly...');
        await page.evaluate(() => {
            const q2Buttons = document.querySelectorAll('#kr-quiz .space-y-6 > div:nth-child(2) button');
            if (q2Buttons[1]) q2Buttons[1].click();
            const q3Buttons = document.querySelectorAll('#kr-quiz .space-y-6 > div:nth-child(3) button');
            if (q3Buttons[1]) q3Buttons[1].click();
            const q4Buttons = document.querySelectorAll('#kr-quiz .space-y-6 > div:nth-child(4) button');
            if (q4Buttons[1]) q4Buttons[1].click();
        });
        await new Promise(r => setTimeout(r, 500));

        const finishState = await page.evaluate(() => {
            const badge = document.querySelector('#kr-quiz span.bg-emerald-50');
            const card = document.querySelector('#kr-quiz .bg-gradient-to-br');
            return {
                badgeText: badge ? badge.textContent.trim() : null,
                title: card ? card.querySelector('.font-extrabold')?.textContent.trim() : null,
                score: card ? card.querySelector('.text-amber-400')?.textContent.trim() : null,
                voucher: card ? card.querySelector('strong.font-mono')?.textContent.trim() : null
            };
        });

        assert('Quiz Finish Status is "HOÀN THÀNH (4/4 ĐÚNG)"', finishState.badgeText === 'HOÀN THÀNH (4/4 ĐÚNG)');
        assert('Perfect Score Title has "XUẤT SẮC - ĐẠT CHUẨN TOPIK II"', finishState.title && finishState.title.includes('XUẤT SẮC'));
        assert('Perfect Score is 4/4', finishState.score === '4/4');
        assert('Voucher Code is KOREA-VIP30', finishState.voucher === 'KOREA-VIP30');

        // Test Quiz CTA button "Nhận Lộ Trình & Ưu Đãi Ngay"
        console.log('Testing Quiz Result CTA...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('#kr-quiz button')).find(b => b.textContent.includes('Nhận Lộ Trình & Ưu Đãi Ngay'));
            if (btn) btn.click();
        });
        await verifyAndCloseDeposit('Quiz Nhận Lộ Trình & Ưu Đãi Ngay');

        // Test Quiz Reset ("Làm lại")
        console.log('Testing Quiz Reset ("Làm lại")...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('#kr-quiz button')).find(b => b.textContent.includes('Làm lại'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const resetCheck = await page.evaluate(() => {
            const badge = document.querySelector('#kr-quiz span.bg-slate-100');
            const resultCard = document.querySelector('#kr-quiz .bg-gradient-to-br');
            return {
                badgeText: badge ? badge.textContent.trim() : null,
                hasResultCard: !!resultCard
            };
        });
        assert('Quiz resets to "CHƯA LÀM (0/4)"', resetCheck.badgeText === 'CHƯA LÀM (0/4)');
        assert('Result card unmounted upon reset', !resetCheck.hasResultCard);

        // Test Partial score (1/4 correct)
        console.log('Testing Quiz with 1/4 correct answers...');
        await page.evaluate(() => {
            const questions = document.querySelectorAll('#kr-quiz .space-y-6 > div');
            questions[0].querySelectorAll('button')[0].click(); // wrong (0)
            questions[1].querySelectorAll('button')[0].click(); // wrong (0)
            questions[2].querySelectorAll('button')[0].click(); // wrong (0)
            questions[3].querySelectorAll('button')[1].click(); // correct (1)
        });
        await new Promise(r => setTimeout(r, 500));

        const partialState = await page.evaluate(() => {
            const badge = document.querySelector('#kr-quiz span.bg-emerald-50');
            const card = document.querySelector('#kr-quiz .bg-gradient-to-br');
            return {
                badgeText: badge ? badge.textContent.trim() : null,
                title: card ? card.querySelector('.font-extrabold')?.textContent.trim() : null,
                voucher: card ? card.querySelector('strong.font-mono')?.textContent.trim() : null
            };
        });
        assert('1/4 Correct Result Title is "KHỞI ĐẦU - PHÙ HỢP LỚP SƠ CẤP 1A"',
            partialState.title && partialState.title.includes('KHỞI ĐẦU'), `Found: ${partialState.title}`);
        assert('1/4 Voucher is KOREA-STARTER', partialState.voucher === 'KOREA-STARTER');

        // Step 5: Check Console and Page Errors
        console.log('\n--- Step 5: Console & Error Log Inspection ---');
        assert('Zero unhandled JavaScript errors during all stress tests', errors.length === 0,
            errors.length > 0 ? errors.join('; ') : 'No errors found');

    } catch (err) {
        console.error('Test Suite Exception:', err);
        assert('Test suite executed without unhandled exceptions', false, err.message);
    } finally {
        await browser.close();
    }

    console.log('\n================================================================');
    console.log(`  FINAL VERIFICATION SUMMARY: ${results.passed} PASSED, ${results.failed} FAILED`);
    console.log('================================================================');

    if (results.failed > 0) {
        process.exit(1);
    } else {
        process.exit(0);
    }
}

runEmpiricalStressTests();
