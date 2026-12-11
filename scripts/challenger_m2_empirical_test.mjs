import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function runEmpiricalChallengerTests() {
    console.log('========================================================================');
    console.log('  CHALLENGER M2: RIGOROUS EMPIRICAL VERIFICATION & ORACLE TEST HARNESS  ');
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
        // Step 1: Navigate to Korean template page
        console.log('--- Step 1: Loading Korean Template Page ---');
        await page.goto(`${BASE_URL}/mau-website/website-tieng-han-topik`, {
            waitUntil: 'networkidle2',
            timeout: 30000
        });
        const title = await page.title();
        assert('Korean Template page loaded', title.length > 0, `Title: ${title}`);

        // Step 2: Open DevicePreviewModal
        console.log('\n--- Step 2: Opening Device Preview Modal ---');
        const demoOpened = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO') || b.textContent.includes('Xem Demo'));
            if (demoBtn) {
                demoBtn.click();
                return true;
            }
            return false;
        });
        assert('XEM DEMO button clicked', demoOpened);
        await new Promise(r => setTimeout(r, 600));

        // Step 3: Switch to "Web Tương Tác" mode
        console.log('\n--- Step 3: Switching to "Web Tương Tác" Mode ---');
        const interactiveSwitched = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
            if (interBtn) {
                interBtn.click();
                return true;
            }
            return false;
        });
        assert('Switched to Web Tương Tác mode', interactiveSwitched);
        await new Promise(r => setTimeout(r, 800));

        // Verify generic fallback is not displayed
        const fallbackCheck = await page.evaluate(() => {
            const text = document.body.innerText;
            return {
                hasGenericCards: text.includes('Gói Tiêu Chuẩn 3.900.000 đ') || text.includes('Gói Chuyên Nghiệp 6.900.000 đ'),
                hasKoreanBrand: text.includes('KR SEOUL K-ACADEMY')
            };
        });
        assert('Generic pricing fallback is completely removed', !fallbackCheck.hasGenericCards);
        assert('KR SEOUL K-ACADEMY interactive brand rendered', fallbackCheck.hasKoreanBrand);

        // =====================================================================
        // OBJECTIVE 2: COURSES RENDERING & PRICING FORMAT
        // =====================================================================
        console.log('\n--- Objective 2: Courses Section Rendering & Pricing Format ---');

        const courseData = await page.evaluate(() => {
            const sec = document.getElementById('kr-courses');
            if (!sec) return null;

            const cards = Array.from(sec.querySelectorAll('.grid > div'));
            return cards.map(c => {
                const title = c.querySelector('h3')?.textContent?.trim() || '';
                // Tag is either in .rounded-full span or div.absolute.-top-3.5
                const badgeEl = c.querySelector('div.absolute.-top-3\\.5') || c.querySelector('.relative.aspect-video span');
                const tag = badgeEl?.textContent?.trim() || '';
                const originalPrice = c.querySelector('.line-through')?.textContent?.trim() || '';
                const currentPrice = c.querySelector('.font-black.text-lg')?.textContent?.trim() || '';
                const hasBorderHighlight = c.className.includes('border-2 border-blue-600');
                const benefits = Array.from(c.querySelectorAll('li span')).map(s => s.textContent?.trim());
                const registerBtn = c.querySelector('button')?.textContent?.trim() || '';
                return {
                    title,
                    tag,
                    originalPrice,
                    currentPrice,
                    hasBorderHighlight,
                    benefits,
                    registerBtn
                };
            });
        });

        assert('Exactly 3 course cards exist in #kr-courses', courseData && courseData.length === 3, `Found: ${courseData ? courseData.length : 0}`);

        if (courseData && courseData.length === 3) {
            // Course 1: Tiếng Hàn Nhập Môn & Sơ Cấp
            assert('Course 1 Title matches', courseData[0].title === 'Tiếng Hàn Nhập Môn & Sơ Cấp', courseData[0].title);
            assert('Course 1 Tag matches', courseData[0].tag === 'TOPIK I (CẤP 1 - 2)', courseData[0].tag);
            assert('Course 1 Original Price format', courseData[0].originalPrice === '3.200.000 đ', courseData[0].originalPrice);
            assert('Course 1 Current Price format', courseData[0].currentPrice === '2.490.000 đ', courseData[0].currentPrice);
            assert('Course 1 Register button exists', courseData[0].registerBtn.includes('Đăng ký'), courseData[0].registerBtn);
            assert('Course 1 has 2 benefits', courseData[0].benefits.length === 2, courseData[0].benefits.join(', '));

            // Course 2: Luyện Thi TOPIK Trung Cấp (Featured)
            assert('Course 2 Title matches', courseData[1].title === 'Luyện Thi TOPIK Trung Cấp', courseData[1].title);
            assert('Course 2 Tag matches HOT', courseData[1].tag.includes('TOPIK II (CẤP 3 - 4) • HOT'), courseData[1].tag);
            assert('Course 2 Original Price format', courseData[1].originalPrice === '4.900.000 đ', courseData[1].originalPrice);
            assert('Course 2 Current Price format', courseData[1].currentPrice === '3.890.000 đ', courseData[1].currentPrice);
            assert('Course 2 has border highlight (border-2 border-blue-600)', courseData[1].hasBorderHighlight);
            assert('Course 2 Register button exists', courseData[1].registerBtn.includes('Đăng ký'), courseData[1].registerBtn);

            // Course 3: Tiếng Hàn Doanh Nghiệp & Du Học
            assert('Course 3 Title matches', courseData[2].title === 'Tiếng Hàn Doanh Nghiệp & Du Học', courseData[2].title);
            assert('Course 3 Tag matches', courseData[2].tag === 'DU HỌC & K-BUSINESS', courseData[2].tag);
            assert('Course 3 Original Price format', courseData[2].originalPrice === '5.800.000 đ', courseData[2].originalPrice);
            assert('Course 3 Current Price format', courseData[2].currentPrice === '4.690.000 đ', courseData[2].currentPrice);
            assert('Course 3 Register button exists', courseData[2].registerBtn.includes('Đăng ký'), courseData[2].registerBtn);
        }

        // Check Hero Card Scholarship Pricing
        const heroCardData = await page.evaluate(() => {
            const card = document.querySelector('#kr-hero .lg\\:col-span-5');
            if (!card) return null;
            const title = card.querySelector('h3')?.textContent?.trim() || '';
            const tag = card.querySelector('.rounded-full')?.textContent?.trim() || '';
            const cta = card.querySelector('button')?.textContent?.trim() || '';
            const textbookBonus = card.innerText.includes('1.200.000 đ');
            return { title, tag, cta, textbookBonus };
        });
        assert('Hero Card Title matches', heroCardData && heroCardData.title === 'Lớp TOPIK II Cấp Tốc (Khóa T9)', heroCardData?.title);
        assert('Hero Card CTA button matches', heroCardData && heroCardData.cta === 'NHẬN HỌC BỔNG 30%', heroCardData?.cta);
        assert('Hero Card includes textbook bonus 1.200.000 đ', heroCardData && heroCardData.textbookBonus);

        // =====================================================================
        // OBJECTIVE 1: INTERACTIVE HANGEUL PLACEMENT TEST BEHAVIOR
        // =====================================================================
        console.log('\n--- Objective 1: Interactive Hangeul Placement Test Behavior ---');

        // Scroll to quiz section
        await page.evaluate(() => {
            const el = document.getElementById('kr-quiz');
            if (el) el.scrollIntoView();
        });
        await new Promise(r => setTimeout(r, 400));

        // 1. Initial quiz state
        const quizInitialState = await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            if (!sec) return null;
            const progressBadge = sec.querySelector('.text-right span')?.textContent?.trim() || '';
            const questions = Array.from(sec.querySelectorAll('.space-y-6 > div'));
            const explanationBanner = sec.querySelector('.bg-blue-50');
            const scoreCard = sec.querySelector('.bg-gradient-to-br');
            return {
                progressBadge,
                questionCount: questions.length,
                hasExplanation: !!explanationBanner,
                hasScoreCard: !!scoreCard
            };
        });

        assert('Quiz has 4 questions', quizInitialState && quizInitialState.questionCount === 4, `Found: ${quizInitialState?.questionCount}`);
        assert('Initial Progress is "CHƯA LÀM (0/4)"', quizInitialState && quizInitialState.progressBadge === 'CHƯA LÀM (0/4)', quizInitialState?.progressBadge);
        assert('Initial Explanation Banner is hidden', quizInitialState && !quizInitialState.hasExplanation);
        assert('Initial Score Card is hidden', quizInitialState && !quizInitialState.hasScoreCard);

        // 2. Answer Question 1 correctly: Question 1 option 2 (index 2: "ㅅ (s)")
        console.log('Testing answering Q1 correctly...');
        await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const q1Btns = Array.from(sec.querySelectorAll('.space-y-6 > div:nth-child(1) button'));
            if (q1Btns[2]) {
                q1Btns[2].click();
            }
        });
        await new Promise(r => setTimeout(r, 300));

        const stateAfterQ1 = await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const progressBadge = sec.querySelector('.text-right span')?.textContent?.trim() || '';
            const q1Btns = Array.from(sec.querySelectorAll('.space-y-6 > div:nth-child(1) button'));
            const selectedBtnClass = q1Btns[2]?.className || '';
            const explanationText = sec.querySelector('.bg-blue-50 p')?.textContent?.trim() || '';
            const isEmerald = selectedBtnClass.includes('bg-emerald-600');
            const hasCheckIcon = !!q1Btns[2]?.querySelector('svg');
            return {
                progressBadge,
                isEmerald,
                hasCheckIcon,
                explanationText
            };
        });

        assert('Progress updates to "ĐANG LÀM (1/4 CÂU)"', stateAfterQ1.progressBadge === 'ĐANG LÀM (1/4 CÂU)', stateAfterQ1.progressBadge);
        assert('Correct option turns emerald green', stateAfterQ1.isEmerald);
        assert('Correct option displays check icon', stateAfterQ1.hasCheckIcon);
        assert('Explanation banner displays correct grammar rationale',
            stateAfterQ1.explanationText.includes("'ㅅ' (siot) là phụ âm phát âm là 's'"),
            stateAfterQ1.explanationText);

        // 3. Test changing Q1 answer to incorrect option: Question 1 option 0 ("ㄱ (g/k)")
        console.log('Testing changing Q1 to wrong option...');
        await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const q1Btns = Array.from(sec.querySelectorAll('.space-y-6 > div:nth-child(1) button'));
            if (q1Btns[0]) q1Btns[0].click();
        });
        await new Promise(r => setTimeout(r, 300));

        const stateAfterQ1Wrong = await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const q1Btns = Array.from(sec.querySelectorAll('.space-y-6 > div:nth-child(1) button'));
            const chosenBtnClass = q1Btns[0]?.className || '';
            const correctBtnClass = q1Btns[2]?.className || '';
            const isChosenRose = chosenBtnClass.includes('bg-rose-600');
            const isCorrectHighlighted = correctBtnClass.includes('bg-emerald-50') && correctBtnClass.includes('text-emerald-800');
            const correctHintBadge = q1Btns[2]?.querySelector('span.text-emerald-600')?.textContent?.trim() || '';
            const explanationText = sec.querySelector('.bg-blue-50 p')?.textContent?.trim() || '';
            return {
                isChosenRose,
                isCorrectHighlighted,
                correctHintBadge,
                explanationText
            };
        });

        assert('Wrong option turns rose red (bg-rose-600)', stateAfterQ1Wrong.isChosenRose);
        assert('Actual correct option is highlighted with soft emerald (bg-emerald-50 text-emerald-800)', stateAfterQ1Wrong.isCorrectHighlighted);
        assert('Actual correct option displays "Đúng" label', stateAfterQ1Wrong.correctHintBadge === 'Đúng', stateAfterQ1Wrong.correctHintBadge);
        assert('Explanation banner guides user on incorrect answer',
            stateAfterQ1Wrong.explanationText.includes('Đáp án chính xác là "ㅅ (s)"'),
            stateAfterQ1Wrong.explanationText);

        // 4. Test Perfect Score (4/4) Completion
        console.log('Testing 4/4 Perfect Score Completion...');
        await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const qCards = Array.from(sec.querySelectorAll('.space-y-6 > div'));
            // Q1: correct is option 2
            qCards[0].querySelectorAll('button')[2].click();
            // Q2: correct is option 1 ("Xin chào")
            qCards[1].querySelectorAll('button')[1].click();
            // Q3: correct is option 1 ("-았어요 / -었어요")
            qCards[2].querySelectorAll('button')[1].click();
            // Q4: correct is option 1 ("120 điểm")
            qCards[3].querySelectorAll('button')[1].click();
        });
        await new Promise(r => setTimeout(r, 400));

        const perfectScoreState = await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const progressBadge = sec.querySelector('.text-right span')?.textContent?.trim() || '';
            const scoreCard = sec.querySelector('.bg-gradient-to-br');
            if (!scoreCard) return { progressBadge, hasScoreCard: false };

            const rankTitle = scoreCard.querySelector('.font-extrabold.text-base, .font-extrabold.text-lg')?.textContent?.trim() || '';
            const scoreNum = scoreCard.querySelector('.text-xl.font-black')?.textContent?.trim() || '';
            const percent = scoreCard.querySelector('.text-\\[10px\\].text-slate-300')?.textContent?.trim() || '';
            const voucher = scoreCard.querySelector('strong.font-mono')?.textContent?.trim() || '';
            const hasResetBtn = Array.from(scoreCard.querySelectorAll('button')).some(b => b.textContent.includes('Làm lại'));
            const hasCtaBtn = Array.from(scoreCard.querySelectorAll('button')).some(b => b.textContent.includes('Nhận Lộ Trình & Ưu Đãi Ngay'));

            return {
                progressBadge,
                hasScoreCard: true,
                rankTitle,
                scoreNum,
                percent,
                voucher,
                hasResetBtn,
                hasCtaBtn
            };
        });

        assert('Progress shows "HOÀN THÀNH (4/4 ĐÚNG)"', perfectScoreState.progressBadge === 'HOÀN THÀNH (4/4 ĐÚNG)', perfectScoreState.progressBadge);
        assert('Score card is mounted', perfectScoreState.hasScoreCard);
        assert('Rank title is 🏆 XUẤT SẮC - ĐẠT CHUẨN TOPIK II (CẤP 3–4)',
            perfectScoreState.rankTitle.includes('🏆 XUẤT SẮC - ĐẠT CHUẨN TOPIK II'),
            perfectScoreState.rankTitle);
        assert('Score is 4/4', perfectScoreState.scoreNum === '4/4', perfectScoreState.scoreNum);
        assert('Percent is 100%', perfectScoreState.percent.includes('100%'), perfectScoreState.percent);
        assert('Voucher code is KOREA-VIP30 (-30% học phí)', perfectScoreState.voucher === 'KOREA-VIP30', perfectScoreState.voucher);
        assert('Reset button "Làm lại" exists', perfectScoreState.hasResetBtn);
        assert('CTA button "Nhận Lộ Trình & Ưu Đãi Ngay" exists', perfectScoreState.hasCtaBtn);

        // 5. Test Reset ("Làm lại")
        console.log('Testing Quiz Reset ("Làm lại")...');
        await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const resetBtn = Array.from(sec.querySelectorAll('button')).find(b => b.textContent.includes('Làm lại'));
            if (resetBtn) resetBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const resetState = await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const progressBadge = sec.querySelector('.text-right span')?.textContent?.trim() || '';
            const scoreCard = sec.querySelector('.bg-gradient-to-br');
            const explanationBanner = sec.querySelector('.bg-blue-50');
            const allBtns = Array.from(sec.querySelectorAll('.space-y-6 button'));
            const anyActiveStyle = allBtns.some(b => b.className.includes('bg-emerald-600') || b.className.includes('bg-rose-600'));
            return {
                progressBadge,
                hasScoreCard: !!scoreCard,
                hasExplanation: !!explanationBanner,
                anyActiveStyle
            };
        });

        assert('Quiz progress resets to "CHƯA LÀM (0/4)"', resetState.progressBadge === 'CHƯA LÀM (0/4)', resetState.progressBadge);
        assert('Score card unmounted upon reset', !resetState.hasScoreCard);
        assert('Explanation banner cleared upon reset', !resetState.hasExplanation);
        assert('All option buttons cleared of active selection styles', !resetState.anyActiveStyle);

        // 6. Test Intermediate Tier (2/4 or 3/4 -> TIỀM NĂNG TOPIK I)
        console.log('Testing Intermediate Tier (2/4 correct)...');
        await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const qCards = Array.from(sec.querySelectorAll('.space-y-6 > div'));
            qCards[0].querySelectorAll('button')[2].click(); // correct
            qCards[1].querySelectorAll('button')[1].click(); // correct
            qCards[2].querySelectorAll('button')[0].click(); // wrong
            qCards[3].querySelectorAll('button')[0].click(); // wrong
        });
        await new Promise(r => setTimeout(r, 400));

        const midTierState = await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const scoreCard = sec.querySelector('.bg-gradient-to-br');
            const rankTitle = scoreCard?.querySelector('.font-extrabold.text-base, .font-extrabold.text-lg')?.textContent?.trim() || '';
            const scoreNum = scoreCard?.querySelector('.text-xl.font-black')?.textContent?.trim() || '';
            const voucher = scoreCard?.querySelector('strong.font-mono')?.textContent?.trim() || '';
            return { rankTitle, scoreNum, voucher };
        });
        assert('2/4 Rank title is ⭐ TIỀM NĂNG - ĐẠT CHUẨN TOPIK I (CẤP 2)',
            midTierState.rankTitle.includes('⭐ TIỀM NĂNG - ĐẠT CHUẨN TOPIK I'),
            midTierState.rankTitle);
        assert('2/4 Score is 2/4', midTierState.scoreNum === '2/4', midTierState.scoreNum);
        assert('2/4 Voucher code is KOREA-TOP20', midTierState.voucher === 'KOREA-TOP20', midTierState.voucher);

        // 7. Test Starter Tier (1/4 -> KHỞI ĐẦU SNU 1A)
        console.log('Testing Starter Tier (1/4 correct)...');
        await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const resetBtn = Array.from(sec.querySelectorAll('button')).find(b => b.textContent.includes('Làm lại'));
            if (resetBtn) resetBtn.click();
        });
        await new Promise(r => setTimeout(r, 300));

        await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const qCards = Array.from(sec.querySelectorAll('.space-y-6 > div'));
            qCards[0].querySelectorAll('button')[0].click(); // wrong
            qCards[1].querySelectorAll('button')[0].click(); // wrong
            qCards[2].querySelectorAll('button')[0].click(); // wrong
            qCards[3].querySelectorAll('button')[1].click(); // correct (1/4)
        });
        await new Promise(r => setTimeout(r, 400));

        const starterTierState = await page.evaluate(() => {
            const sec = document.getElementById('kr-quiz');
            const scoreCard = sec.querySelector('.bg-gradient-to-br');
            const rankTitle = scoreCard?.querySelector('.font-extrabold.text-base, .font-extrabold.text-lg')?.textContent?.trim() || '';
            const scoreNum = scoreCard?.querySelector('.text-xl.font-black')?.textContent?.trim() || '';
            const voucher = scoreCard?.querySelector('strong.font-mono')?.textContent?.trim() || '';
            return { rankTitle, scoreNum, voucher };
        });
        assert('1/4 Rank title is 📘 KHỞI ĐẦU - PHÙ HỢP LỚP SƠ CẤP 1A (SNU)',
            starterTierState.rankTitle.includes('📘 KHỞI ĐẦU'),
            starterTierState.rankTitle);
        assert('1/4 Score is 1/4', starterTierState.scoreNum === '1/4', starterTierState.scoreNum);
        assert('1/4 Voucher code is KOREA-STARTER', starterTierState.voucher === 'KOREA-STARTER', starterTierState.voucher);

        // =====================================================================
        // OBJECTIVE 3: MOBILE DRAWER & VIEWPORT SWITCHING
        // =====================================================================
        console.log('\n--- Objective 3: Mobile Drawer & Viewport Switching ---');

        // Test 1: Desktop Viewport
        console.log('Testing Desktop Viewport switching...');
        await page.evaluate(() => {
            const desktopBtn = document.querySelector('button[title="Màn hình PC / Desktop"]');
            if (desktopBtn) desktopBtn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        const desktopCheck = await page.evaluate(() => {
            const desktopNav = document.querySelector('nav.uppercase');
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            return {
                hasDesktopNav: !!desktopNav,
                hasHamburger: !!hamburger
            };
        });
        assert('Desktop navigation is visible in desktop mode', desktopCheck.hasDesktopNav);
        assert('Hamburger button is absent in desktop mode', !desktopCheck.hasHamburger);

        // Test 2: Tablet Viewport
        console.log('Testing Tablet Viewport switching...');
        await page.evaluate(() => {
            const tabletBtn = document.querySelector('button[title="Màn hình Tablet / iPad"]');
            if (tabletBtn) tabletBtn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        const tabletCheck = await page.evaluate(() => {
            const desktopNav = document.querySelector('nav.uppercase');
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            return {
                hasDesktopNav: !!desktopNav,
                hasHamburger: !!hamburger
            };
        });
        assert('Desktop nav is hidden in tablet mode', !tabletCheck.hasDesktopNav);
        assert('Hamburger button is visible in tablet mode', tabletCheck.hasHamburger);

        // Test 3: Mobile Viewport
        console.log('Testing Mobile Viewport switching...');
        await page.evaluate(() => {
            const mobileBtn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
            if (mobileBtn) mobileBtn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        const mobileCheck = await page.evaluate(() => {
            const desktopNav = document.querySelector('nav.uppercase');
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            return {
                hasDesktopNav: !!desktopNav,
                hasHamburger: !!hamburger
            };
        });
        assert('Desktop nav is hidden in mobile mode', !mobileCheck.hasDesktopNav);
        assert('Hamburger button is visible in mobile mode', mobileCheck.hasHamburger);

        // Test 4: Open Mobile Drawer
        console.log('Testing Mobile Drawer opening...');
        await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (hamburger) hamburger.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const drawerOpenCheck = await page.evaluate(() => {
            const drawerWrapper = document.querySelector('div[style*="z-index: 999"]');
            const backdrop = drawerWrapper?.querySelector('div.bg-black\\/60.backdrop-blur-sm');
            const drawerContainer = drawerWrapper?.querySelector('div.w-\\[280px\\]');
            const brand = drawerWrapper ? Array.from(drawerWrapper.querySelectorAll('span')).find(s => s.textContent === 'KR SEOUL K-ACADEMY') : null;
            const navButtons = drawerWrapper ? Array.from(drawerWrapper.querySelectorAll('button')) : [];
            const labels = navButtons.map(b => b.textContent?.trim());
            const hasCloseBtn = !!drawerWrapper?.querySelector('button[title="Đóng menu"]');
            return {
                hasWrapper: !!drawerWrapper,
                hasBackdrop: !!backdrop,
                hasDrawer: !!drawerContainer,
                hasBrand: !!brand,
                hasCloseBtn,
                labels
            };
        });

        assert('Mobile Drawer wrapper is rendered (z-index: 999)', drawerOpenCheck.hasWrapper);
        assert('Mobile Drawer backdrop is rendered', drawerOpenCheck.hasBackdrop);
        assert('Mobile Drawer container is rendered', drawerOpenCheck.hasDrawer);
        assert('Mobile Drawer displays brand KR SEOUL K-ACADEMY', drawerOpenCheck.hasBrand);
        assert('Mobile Drawer has close X button', drawerOpenCheck.hasCloseBtn);
        assert('Mobile Drawer contains expected menu items',
            drawerOpenCheck.labels.some(l => l.includes('Trang Chủ')) &&
            drawerOpenCheck.labels.some(l => l.includes('Khóa Học SNU')) &&
            drawerOpenCheck.labels.some(l => l.includes('Luyện Thi TOPIK')) &&
            drawerOpenCheck.labels.some(l => l.includes('Trắc Nghiệm Hangeul')) &&
            drawerOpenCheck.labels.some(l => l.includes('Du Học Hàn Quốc')) &&
            drawerOpenCheck.labels.some(l => l.includes('Lịch Khai Giảng')),
            drawerOpenCheck.labels.join('; '));

        // Test 5: Close Mobile Drawer via close button
        console.log('Testing Mobile Drawer close via X button...');
        await page.evaluate(() => {
            const closeBtn = document.querySelector('div[style*="z-index: 999"] button[title="Đóng menu"]');
            if (closeBtn) closeBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const drawerClosedCheck = await page.evaluate(() => {
            return !document.querySelector('div[style*="z-index: 999"]');
        });
        assert('Mobile Drawer closes when X button is clicked', drawerClosedCheck);

        // Test 6: Re-open and close via backdrop click
        console.log('Testing Mobile Drawer close via backdrop...');
        await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (hamburger) hamburger.click();
        });
        await new Promise(r => setTimeout(r, 400));

        await page.evaluate(() => {
            const drawerWrapper = document.querySelector('div[style*="z-index: 999"]');
            const backdrop = drawerWrapper?.querySelector('div.bg-black\\/60.backdrop-blur-sm');
            if (backdrop) backdrop.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const backdropClosedCheck = await page.evaluate(() => {
            return !document.querySelector('div[style*="z-index: 999"]');
        });
        assert('Mobile Drawer closes when backdrop is clicked', backdropClosedCheck);

        // Test 7: Re-open and click nav item to scroll and close
        console.log('Testing Mobile Drawer navigation action...');
        await page.evaluate(() => {
            const hamburger = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (hamburger) hamburger.click();
        });
        await new Promise(r => setTimeout(r, 400));

        await page.evaluate(() => {
            const drawerWrapper = document.querySelector('div[style*="z-index: 999"]');
            const quizItem = Array.from(drawerWrapper.querySelectorAll('button')).find(b => b.textContent.includes('Trắc Nghiệm Hangeul'));
            if (quizItem) quizItem.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const navActionClosedCheck = await page.evaluate(() => {
            return !document.querySelector('div[style*="z-index: 999"]');
        });
        assert('Mobile Drawer auto-closes upon navigating to section', navActionClosedCheck);

        // Test 8: Mobile Horizontal Bounds Verification on actual mobile device viewport (390px)
        console.log('Testing Horizontal bounds on native mobile viewport (390x844)...');
        await page.setViewport({ width: 390, height: 844 });
        await new Promise(r => setTimeout(r, 400));

        const nativeMobileBounds = await page.evaluate(() => {
            const container = document.querySelector('div.overflow-x-hidden');
            if (!container) return { error: 'no container' };
            return {
                clientWidth: container.clientWidth,
                scrollWidth: container.scrollWidth,
                diff: container.scrollWidth - container.clientWidth,
                overflowX: window.getComputedStyle(container).overflowX
            };
        });

        assert('Native mobile viewport (390px) has ZERO horizontal overflow',
            nativeMobileBounds.diff === 0,
            `clientWidth: ${nativeMobileBounds.clientWidth}, scrollWidth: ${nativeMobileBounds.scrollWidth}`);
        assert('Container enforces overflowX: hidden', nativeMobileBounds.overflowX === 'hidden');

        // Restore desktop viewport
        await page.setViewport({ width: 1920, height: 1080 });
        await new Promise(r => setTimeout(r, 400));

        // =====================================================================
        // OBJECTIVE 4: SYSTEM INTEGRITY & MODAL INTEGRATION
        // =====================================================================
        console.log('\n--- Objective 4: System Integrity & Deposit Modal Integration ---');

        // Switch back to desktop
        await page.evaluate(() => {
            const desktopBtn = document.querySelector('button[title="Màn hình PC / Desktop"]');
            if (desktopBtn) desktopBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        // Test CTA triggers OrderDepositModal
        console.log('Testing CTA triggers OrderDepositModal without breaking DevicePreviewModal...');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('header button')).find(b => b.textContent.includes('ĐẶT MẪU NÀY'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 500));

        const depositModalOpenCheck = await page.evaluate(() => {
            const text = document.body.innerText;
            const isDepositOpen = text.includes('ĐẶT CỌC GIỮ MẪU') || text.includes('100.000đ') || text.includes('VietQR');
            // Safely close OrderDepositModal using its specific header button
            const depositHeader = document.querySelector('.bg-gradient-to-r.from-blue-700.via-indigo-700.to-blue-900');
            const closeBtn = depositHeader?.querySelector('button[title="Đóng"]');
            if (closeBtn) closeBtn.click();
            return isDepositOpen;
        });
        assert('CTA button triggers OrderDepositModal (100k VietQR)', depositModalOpenCheck);
        await new Promise(r => setTimeout(r, 500));

        // Verify DevicePreviewModal is still active and intact
        const previewModalStillActive = await page.evaluate(() => {
            const liveSim = document.getElementById('kr-hero');
            return !!liveSim;
        });
        assert('DevicePreviewModal remains active and fully functional after deposit modal interaction', previewModalStillActive);

        // Check for runtime errors
        console.log('\n--- Step 5: Runtime Console & Exception Verification ---');
        assert('Zero JavaScript runtime errors occurred during entire test suite', errors.length === 0,
            errors.length > 0 ? errors.join('; ') : 'No errors found');

    } catch (err) {
        console.error('Fatal Exception:', err);
        assert('Test suite completed without fatal exceptions', false, err.message);
    } finally {
        await browser.close();
    }

    console.log('\n========================================================================');
    console.log(`  EMPIRICAL TEST VERDICT SUMMARY: ${results.passed} PASSED, ${results.failed} FAILED`);
    console.log('========================================================================\n');

    if (results.failed > 0) {
        process.exit(1);
    } else {
        process.exit(0);
    }
}

runEmpiricalChallengerTests();
