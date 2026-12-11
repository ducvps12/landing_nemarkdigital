import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function testCtaAndQuiz() {
    console.log('================================================================');
    console.log('  TESTING ALL CTA BUTTONS AND QUIZ ENGINE IN ISOLATION          ');
    console.log('================================================================\n');

    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto(`${BASE_URL}/mau-website/website-tieng-han-topik`, { waitUntil: 'networkidle2' });

    // Open DevicePreviewModal
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    // Switch to interactive mode
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    // Helper to safely verify OrderDepositModal opened, then close ONLY OrderDepositModal
    async function verifyAndCloseDepositOnly(ctaName) {
        await new Promise(r => setTimeout(r, 400));
        const check = await page.evaluate(() => {
            const depositModal = document.querySelector('.z-\\[200\\]');
            if (!depositModal) return { isOpen: false, reason: 'no .z-[200] container' };
            const text = depositModal.innerText;
            const hasInfo = text.includes('ĐẶT CỌC GIỮ MẪU') ||
                text.includes('100.000') ||
                text.includes('Thông tin khách hàng');

            // Find close button specifically INSIDE .z-[200]
            const closeBtn = depositModal.querySelector('button[title="Đóng"]');
            if (closeBtn) {
                closeBtn.click();
            } else {
                // Backdrop click
                const backdrop = depositModal.querySelector('.fixed.inset-0.bg-slate-950\\/80');
                if (backdrop) backdrop.click();
            }

            return { isOpen: hasInfo, textSnippet: text.substring(0, 40) };
        });

        console.log(`  CTA "${ctaName}" -> DepositModal open: ${check.isOpen} (${check.textSnippet || check.reason})`);
        await new Promise(r => setTimeout(r, 400));
        return check.isOpen;
    }

    const ctaResults = [];

    // CTA 1: Header "ĐẶT MẪU NÀY"
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('header button')).find(b => b.textContent.includes('ĐẶT MẪU NÀY'));
        if (btn) btn.click();
    });
    ctaResults.push({ name: 'Header ĐẶT MẪU NÀY', passed: await verifyAndCloseDepositOnly('Header ĐẶT MẪU NÀY') });

    // CTA 2: Hero "ĐĂNG KÝ HỌC THỬ"
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#kr-hero button')).find(b => b.textContent.includes('ĐĂNG KÝ HỌC THỬ'));
        if (btn) btn.click();
    });
    ctaResults.push({ name: 'Hero ĐĂNG KÝ HỌC THỬ', passed: await verifyAndCloseDepositOnly('Hero ĐĂNG KÝ HỌC THỬ') });

    // CTA 3: Hero Feature Card "NHẬN HỌC BỔNG 30%"
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#kr-hero button')).find(b => b.textContent.includes('NHẬN HỌC BỔNG 30%'));
        if (btn) btn.click();
    });
    ctaResults.push({ name: 'Hero Card NHẬN HỌC BỔNG 30%', passed: await verifyAndCloseDepositOnly('Hero Card NHẬN HỌC BỔNG 30%') });

    // CTA 4, 5, 6: 3 Course "Đăng ký" buttons
    const courseBtns = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('#kr-courses button')).filter(b => b.textContent.includes('Đăng ký'));
        return btns.length;
    });
    console.log(`Found ${courseBtns} course registration buttons in #kr-courses`);

    for (let i = 0; i < courseBtns; i++) {
        await page.evaluate((idx) => {
            const btns = Array.from(document.querySelectorAll('#kr-courses button')).filter(b => b.textContent.includes('Đăng ký'));
            if (btns[idx]) btns[idx].click();
        }, i);
        ctaResults.push({ name: `Course ${i + 1} Đăng ký`, passed: await verifyAndCloseDepositOnly(`Course ${i + 1} Đăng ký`) });
    }

    // CTA 7: TOPIK Commitment "ĐĂNG KÝ TƯ VẤN LỘ TRÌNH MIỄN PHÍ"
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#kr-topik button')).find(b => b.textContent.includes('ĐĂNG KÝ TƯ VẤN LỘ TRÌNH MIỄN PHÍ'));
        if (btn) btn.click();
    });
    ctaResults.push({ name: 'TOPIK Tư Vấn Lộ Trình', passed: await verifyAndCloseDepositOnly('TOPIK Tư Vấn Lộ Trình') });

    // CTA 8, 9, 10: Schedule table "Giữ chỗ"
    const schedBtns = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('#kr-schedule button')).filter(b => b.textContent.includes('Giữ chỗ'));
        return btns.length;
    });
    console.log(`Found ${schedBtns} schedule "Giữ chỗ" buttons in #kr-schedule`);

    for (let i = 0; i < schedBtns; i++) {
        await page.evaluate((idx) => {
            const btns = Array.from(document.querySelectorAll('#kr-schedule button')).filter(b => b.textContent.includes('Giữ chỗ'));
            if (btns[idx]) btns[idx].click();
        }, i);
        ctaResults.push({ name: `Schedule Row ${i + 1} Giữ chỗ`, passed: await verifyAndCloseDepositOnly(`Schedule Row ${i + 1} Giữ chỗ`) });
    }

    // CTA 11: Study Abroad "TƯ VẤN DU HỌC MIỄN PHÍ"
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#kr-duhoc button')).find(b => b.textContent.includes('TƯ VẤN DU HỌC MIỄN PHÍ'));
        if (btn) btn.click();
    });
    ctaResults.push({ name: 'Du Học Hàn Quốc 1-1', passed: await verifyAndCloseDepositOnly('Du Học Hàn Quốc 1-1') });

    // CTA 12: Footer "ĐẶT CỌC MẪU NÀY (100K)"
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('footer button')).find(b => b.textContent.includes('ĐẶT CỌC MẪU NÀY (100K)'));
        if (btn) btn.click();
    });
    ctaResults.push({ name: 'Footer ĐẶT CỌC (100K)', passed: await verifyAndCloseDepositOnly('Footer ĐẶT CỌC (100K)') });

    // CTA 13: Mobile Drawer CTA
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
        const cta = Array.from(document.querySelectorAll('div.border-t button')).find(b => b.textContent.includes('ĐẶT CỌC MẪU NÀY (100K)'));
        if (cta) cta.click();
    });
    ctaResults.push({ name: 'Mobile Drawer ĐẶT CỌC', passed: await verifyAndCloseDepositOnly('Mobile Drawer ĐẶT CỌC') });

    // =========================================================================
    // TESTING INTERACTIVE QUIZ ENGINE
    // =========================================================================
    console.log('\n--- TESTING HANGEUL QUIZ ENGINE ---');
    await page.evaluate(() => {
        const btn = document.querySelector('button[title="Màn hình PC / Desktop"]');
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 400));

    // Check Initial State
    const quizInitState = await page.evaluate(() => {
        const sec = document.getElementById('kr-quiz');
        if (!sec) return { found: false };
        const badge = sec.querySelector('.text-right span');
        return {
            found: true,
            badge: badge ? badge.textContent.trim() : null
        };
    });
    console.log('Quiz initial status badge:', quizInitState.badge);

    // Answer Q1, Q2, Q3, Q4 with correct answers
    await page.evaluate(() => {
        const qContainers = document.querySelectorAll('#kr-quiz .space-y-6 > div');
        // Q1 correct: opt 2 ('ㅅ (s)')
        qContainers[0].querySelectorAll('button')[2].click();
        // Q2 correct: opt 1 ('Xin chào')
        qContainers[1].querySelectorAll('button')[1].click();
        // Q3 correct: opt 1 ('-았어요 / -었어요')
        qContainers[2].querySelectorAll('button')[1].click();
        // Q4 correct: opt 1 ('120 điểm')
        qContainers[3].querySelectorAll('button')[1].click();
    });
    await new Promise(r => setTimeout(r, 500));

    const quizScoreState = await page.evaluate(() => {
        const sec = document.getElementById('kr-quiz');
        const badge = sec.querySelector('.text-right span');
        const card = sec.querySelector('.bg-gradient-to-br');
        return {
            badge: badge ? badge.textContent.trim() : null,
            score: card ? card.querySelector('.text-amber-400')?.textContent.trim() : null,
            title: card ? card.querySelector('.font-extrabold')?.textContent.trim() : null,
            voucher: card ? card.querySelector('strong.font-mono')?.textContent.trim() : null
        };
    });
    console.log('Quiz complete state:', JSON.stringify(quizScoreState, null, 2));

    // CTA in Quiz: "Nhận Lộ Trình & Ưu Đãi Ngay"
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#kr-quiz button')).find(b => b.textContent.includes('Nhận Lộ Trình & Ưu Đãi Ngay'));
        if (btn) btn.click();
    });
    ctaResults.push({ name: 'Quiz Nhận Lộ Trình & Ưu Đãi Ngay', passed: await verifyAndCloseDepositOnly('Quiz Nhận Lộ Trình') });

    // Test Reset
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('#kr-quiz button')).find(b => b.textContent.includes('Làm lại'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 400));

    const quizAfterReset = await page.evaluate(() => {
        const sec = document.getElementById('kr-quiz');
        const badge = sec.querySelector('.text-right span');
        const card = sec.querySelector('.bg-gradient-to-br');
        return {
            badge: badge ? badge.textContent.trim() : null,
            hasCard: !!card
        };
    });
    console.log('Quiz after reset:', JSON.stringify(quizAfterReset, null, 2));

    // Check errors
    console.log(`\nPage errors encountered: ${errors.length}`);
    if (errors.length > 0) {
        console.error(errors);
    }

    const allCtasPassed = ctaResults.every(r => r.passed);
    console.log(`\nAll ${ctaResults.length} CTAs passed: ${allCtasPassed}`);

    await browser.close();
}

testCtaAndQuiz();
