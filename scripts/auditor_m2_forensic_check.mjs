import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function runAuditorForensicChecks() {
    console.log('========================================================================');
    console.log('  AUDITOR M2: FORENSIC INTEGRITY & BEHAVIORAL VERIFICATION HARNESS      ');
    console.log('========================================================================\n');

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
        console.log('--- Step 1: Navigating to Korean Template Page ---');
        await page.goto(`${BASE_URL}/mau-website/website-tieng-han-topik`, { waitUntil: 'networkidle2' });
        const title = await page.title();
        assert('Template Page Loaded', title.length > 0, `Title: ${title}`);

        console.log('\n--- Step 2: Open Device Preview Modal ---');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 800));

        console.log('\n--- Step 3: Switch to Interactive Mode ---');
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 800));

        console.log('\n--- Step 4: Switch to Mobile Viewport ---');
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 800));

        // Audit Check 1: Horizontal Overflow in Mobile Container
        console.log('\n--- Check 1: Mobile Section Overflow Verification ---');
        const sectionsToCheck = ['kr-hero', 'kr-courses', 'kr-topik', 'kr-quiz', 'kr-schedule', 'kr-duhoc'];
        for (const secId of sectionsToCheck) {
            const overflowData = await page.evaluate((id) => {
                const el = document.getElementById(id);
                if (!el) return { exists: false };
                return {
                    exists: true,
                    clientWidth: el.clientWidth,
                    scrollWidth: el.scrollWidth,
                    overflow: el.scrollWidth > el.clientWidth
                };
            }, secId);

            assert(
                `Section #${secId} no horizontal overflow`,
                overflowData.exists && !overflowData.overflow,
                `clientWidth: ${overflowData.clientWidth}px, scrollWidth: ${overflowData.scrollWidth}px`
            );
        }

        // Audit Check 2: Footer Overflow Verification
        const footerData = await page.evaluate(() => {
            const footer = document.querySelector('footer.bg-\\[\\#080E1A\\]');
            if (!footer) return { exists: false };
            return {
                exists: true,
                clientWidth: footer.clientWidth,
                scrollWidth: footer.scrollWidth,
                overflow: footer.scrollWidth > footer.clientWidth
            };
        });
        assert('Footer no horizontal overflow', footerData.exists && !footerData.overflow, `clientWidth: ${footerData.clientWidth}px, scrollWidth: ${footerData.scrollWidth}px`);

        // Audit Check 3: Hero Grid Single Column Verification
        console.log('\n--- Check 2: Hero Grid Column Stack Verification ---');
        const heroGridData = await page.evaluate(() => {
            const heroGrid = document.querySelector('#kr-hero .grid');
            if (!heroGrid) return null;
            const leftCol = heroGrid.children[0];
            const rightCol = heroGrid.children[1];
            return {
                gridWidth: heroGrid.clientWidth,
                leftWidth: leftCol.clientWidth,
                rightWidth: rightCol.clientWidth
            };
        });
        assert('Hero Left Column is 100% width (stacked)', heroGridData && heroGridData.leftWidth === heroGridData.gridWidth, `leftWidth: ${heroGridData?.leftWidth}px vs grid: ${heroGridData?.gridWidth}px`);
        assert('Hero Right Column is 100% width (stacked)', heroGridData && heroGridData.rightWidth === heroGridData.gridWidth, `rightWidth: ${heroGridData?.rightWidth}px vs grid: ${heroGridData?.gridWidth}px`);

        // Audit Check 4: Quiz Engine Non-Hardcoded Integrity Check across multiple scenarios
        console.log('\n--- Check 3: Quiz Engine Behavioral Integrity Tests ---');

        // Test Scenario 4A: Score 4/4 (100%)
        console.log('Testing Scenario 4A: Score 4/4 (All Correct)...');
        await page.evaluate(() => {
            // Correct answers: Q0 -> opt 2 ("ㅅ"), Q1 -> opt 1 ("Xin chào"), Q2 -> opt 1 ("-았어요 / -었어요"), Q3 -> opt 1 ("120 điểm")
            const correctIndices = [2, 1, 1, 1];
            const questionBlocks = document.querySelectorAll('#kr-quiz .space-y-6 > div');
            questionBlocks.forEach((qBlock, qIdx) => {
                const buttons = qBlock.querySelectorAll('button');
                const targetBtn = buttons[correctIndices[qIdx]];
                if (targetBtn) targetBtn.click();
            });
        });
        await new Promise(r => setTimeout(r, 600));

        const result4A = await page.evaluate(() => {
            const text = document.getElementById('kr-quiz')?.innerText || '';
            return {
                isExcellent: text.includes('XUẤT SẮC - ĐẠT CHUẨN TOPIK II'),
                hasVoucherVIP30: text.includes('KOREA-VIP30'),
                scoreText: text.includes('4/4') && text.includes('100%')
            };
        });
        assert('Scenario 4A: 4/4 produces Excellent Rating', result4A.isExcellent);
        assert('Scenario 4A: 4/4 gives KOREA-VIP30 voucher', result4A.hasVoucherVIP30);
        assert('Scenario 4A: 4/4 displays 100% score', result4A.scoreText);

        // Reset Quiz
        await page.evaluate(() => {
            const resetBtn = Array.from(document.querySelectorAll('#kr-quiz button')).find(b => b.textContent.includes('Làm lại'));
            if (resetBtn) resetBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));
        const isReset = await page.evaluate(() => {
            return document.getElementById('kr-quiz')?.innerText.includes('CHƯA LÀM (0/4)');
        });
        assert('Reset button resets quiz state to 0/4', isReset);

        // Test Scenario 4B: Score 2/4 (50%)
        console.log('Testing Scenario 4B: Score 2/4 (Partial Score)...');
        await page.evaluate(() => {
            // Answer Q0 correct (2), Q1 correct (1), Q2 WRONG (0), Q3 WRONG (0)
            const chosenIndices = [2, 1, 0, 0];
            const questionBlocks = document.querySelectorAll('#kr-quiz .space-y-6 > div');
            questionBlocks.forEach((qBlock, qIdx) => {
                const buttons = qBlock.querySelectorAll('button');
                const targetBtn = buttons[chosenIndices[qIdx]];
                if (targetBtn) targetBtn.click();
            });
        });
        await new Promise(r => setTimeout(r, 600));

        const result4B = await page.evaluate(() => {
            const text = document.getElementById('kr-quiz')?.innerText || '';
            return {
                isPotential: text.includes('TIỀM NĂNG - ĐẠT CHUẨN TOPIK I'),
                hasVoucherTOP20: text.includes('KOREA-TOP20'),
                scoreText: text.includes('2/4') && text.includes('50%')
            };
        });
        assert('Scenario 4B: 2/4 produces Potential Rating', result4B.isPotential);
        assert('Scenario 4B: 2/4 gives KOREA-TOP20 voucher', result4B.hasVoucherTOP20);
        assert('Scenario 4B: 2/4 displays 50% score', result4B.scoreText);

        // Reset Quiz again
        await page.evaluate(() => {
            const resetBtn = Array.from(document.querySelectorAll('#kr-quiz button')).find(b => b.textContent.includes('Làm lại'));
            if (resetBtn) resetBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        // Test Scenario 4C: Score 0/4 (0%)
        console.log('Testing Scenario 4C: Score 0/4 (All Incorrect)...');
        await page.evaluate(() => {
            // Answer all questions WRONG: Q0 wrong (0), Q1 wrong (0), Q2 wrong (0), Q3 wrong (0)
            const chosenIndices = [0, 0, 0, 0];
            const questionBlocks = document.querySelectorAll('#kr-quiz .space-y-6 > div');
            questionBlocks.forEach((qBlock, qIdx) => {
                const buttons = qBlock.querySelectorAll('button');
                const targetBtn = buttons[chosenIndices[qIdx]];
                if (targetBtn) targetBtn.click();
            });
        });
        await new Promise(r => setTimeout(r, 600));

        const result4C = await page.evaluate(() => {
            const text = document.getElementById('kr-quiz')?.innerText || '';
            return {
                isStarter: text.includes('KHỞI ĐẦU - PHÙ HỢP LỚP SƠ CẤP 1A'),
                hasVoucherSTARTER: text.includes('KOREA-STARTER'),
                scoreText: text.includes('0/4') && text.includes('0%')
            };
        });
        assert('Scenario 4C: 0/4 produces Starter Rating', result4C.isStarter);
        assert('Scenario 4C: 0/4 gives KOREA-STARTER voucher', result4C.hasVoucherSTARTER);
        assert('Scenario 4C: 0/4 displays 0% score', result4C.scoreText);

        // Audit Check 5: Mobile Drawer Opening & Navigation
        console.log('\n--- Check 4: Mobile Drawer Verification ---');
        const drawerOpened = await page.evaluate(() => {
            const menuBtn = document.querySelector('button[title="Mở menu tiếng Hàn"]');
            if (menuBtn) {
                menuBtn.click();
                return true;
            }
            return false;
        });
        assert('Mobile hamburger button found and clicked', drawerOpened);
        await new Promise(r => setTimeout(r, 500));

        const drawerVisible = await page.evaluate(() => {
            const text = document.body.innerText;
            return text.includes('MENU MẪU WEB') || text.includes('Khóa Học SNU Tiêu Biểu');
        });
        assert('Mobile drawer opened and displays Korean navigation items', drawerVisible);

        // Click a link inside drawer to verify it closes
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const courseNav = btns.find(b => b.textContent.includes('Khóa Học SNU Tiêu Biểu'));
            if (courseNav) courseNav.click();
        });
        await new Promise(r => setTimeout(r, 500));

        // Audit Check 6: Console and Page Errors
        assert('Zero console / page runtime errors', errors.length === 0, `Errors: ${JSON.stringify(errors)}`);

    } catch (e) {
        console.error('Audit execution error:', e);
        assert('Audit run without exceptions', false, e.message);
    } finally {
        await browser.close();
    }

    console.log('\n========================================================================');
    console.log(`  AUDIT RESULTS: ${results.passed} PASSED, ${results.failed} FAILED`);
    console.log('========================================================================\n');
    return results;
}

runAuditorForensicChecks();
