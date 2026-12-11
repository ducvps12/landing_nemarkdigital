import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function runDeepStressTest() {
    console.log('========================================================================');
    console.log(' CHALLENGER RECHECK: TARGETED DEEP STRESS TEST ON MOBILE FRAMES');
    console.log(' Target 1: Luxury Jewelry (#jewelry-flagship)');
    console.log(' Target 2: Sports Balls (#sport-products)');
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
    let totalPassed = 0;
    let totalFailed = 0;
    const failures = [];

    function assert(name, condition, details = '') {
        if (condition) {
            console.log(`  [PASS] ${name}${details ? ' — ' + details : ''}`);
            totalPassed++;
        } else {
            console.error(`  [FAIL] ${name}${details ? ' — ' + details : ''}`);
            totalFailed++;
            failures.push({ name, details });
        }
    }

    try {
        // ========================================================================
        // TEST 1: Luxury Jewelry (#jewelry-flagship)
        // ========================================================================
        console.log('\n--- 1. Testing Luxury Jewelry (#jewelry-flagship) ---');
        await page.setViewport({ width: 1440, height: 900 });
        await page.goto(`${BASE_URL}/mau-website/website-trang-suc-cao-cap`, { waitUntil: 'networkidle2' });

        // Open preview modal
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO'));
            if (demoBtn) demoBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Switch to Web Tuong Tac
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
            if (interBtn) interBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Switch to Mobile device frame
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Audit #jewelry-flagship on initial render
        let audit = await page.evaluate(() => {
            const sec = document.getElementById('jewelry-flagship');
            const container = document.querySelector('div.overflow-x-hidden.overflow-y-auto');
            if (!sec || !container) return { found: false };

            const secRect = sec.getBoundingClientRect();
            const overflowingChildren = [];
            sec.querySelectorAll('*').forEach(el => {
                const r = el.getBoundingClientRect();
                const style = window.getComputedStyle(el);
                if (style.overflowX !== 'hidden' && style.overflow !== 'hidden') {
                    if (el.scrollWidth > el.clientWidth + 1) {
                        overflowingChildren.push({
                            tag: el.tagName,
                            className: el.className?.toString().slice(0, 40),
                            scrollWidth: el.scrollWidth,
                            clientWidth: el.clientWidth,
                            diff: el.scrollWidth - el.clientWidth
                        });
                    }
                }
            });

            return {
                found: true,
                secClientWidth: sec.clientWidth,
                secScrollWidth: sec.scrollWidth,
                containerClientWidth: container.clientWidth,
                containerScrollWidth: container.scrollWidth,
                secDiff: sec.scrollWidth - sec.clientWidth,
                containerDiff: container.scrollWidth - container.clientWidth,
                overflowingChildren
            };
        });

        assert('Jewelry mobile frame container width <= 414px', audit.found && audit.containerClientWidth <= 414, `Width: ${audit.containerClientWidth}px`);
        assert('Jewelry mobile frame container diff === 0px', audit.containerDiff === 0, `Diff: ${audit.containerDiff}px`);
        assert('Jewelry section #jewelry-flagship diff === 0px', audit.secDiff === 0, `Diff: ${audit.secDiff}px (scroll: ${audit.secScrollWidth}px, client: ${audit.secClientWidth}px)`);
        assert('Jewelry #jewelry-flagship zero overflowing children', audit.overflowingChildren.length === 0, `Found ${audit.overflowingChildren.length} items`);

        // Test clicking every filter tab in #jewelry-flagship
        const jewelryTabs = ['Nhẫn Nữ', 'Dây Chuyền', 'Lắc Tay & Bông Tai', 'Tất Cả'];
        for (const tabLabel of jewelryTabs) {
            await page.evaluate((label) => {
                const btns = Array.from(document.querySelectorAll('#jewelry-flagship button'));
                const target = btns.find(b => b.textContent.trim().includes(label));
                if (target) target.click();
            }, tabLabel);
            await new Promise(r => setTimeout(r, 400));

            const tabAudit = await page.evaluate(() => {
                const sec = document.getElementById('jewelry-flagship');
                return {
                    secClientWidth: sec.clientWidth,
                    secScrollWidth: sec.scrollWidth,
                    secDiff: sec.scrollWidth - sec.clientWidth
                };
            });
            assert(`Jewelry tab "${tabLabel}" has zero overflow`, tabAudit.secDiff <= 0, `Diff: ${tabAudit.secDiff}px`);
        }

        // Close modal
        await page.keyboard.press('Escape');
        await new Promise(r => setTimeout(r, 500));

        // ========================================================================
        // TEST 2: Sports Balls (#sport-products)
        // ========================================================================
        console.log('\n--- 2. Testing Sports Balls (#sport-products) ---');
        await page.goto(`${BASE_URL}/mau-website/website-ban-bong-the-thao`, { waitUntil: 'networkidle2' });

        // Open preview modal
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO'));
            if (demoBtn) demoBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Switch to Web Tuong Tac
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
            if (interBtn) interBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Switch to Mobile device frame
        await page.evaluate(() => {
            const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Audit #sport-products on initial render
        audit = await page.evaluate(() => {
            const sec = document.getElementById('sport-products');
            const container = document.querySelector('div.overflow-x-hidden.overflow-y-auto');
            if (!sec || !container) return { found: false };

            const overflowingChildren = [];
            sec.querySelectorAll('*').forEach(el => {
                const style = window.getComputedStyle(el);
                if (style.overflowX !== 'hidden' && style.overflow !== 'hidden') {
                    if (el.scrollWidth > el.clientWidth + 1) {
                        overflowingChildren.push({
                            tag: el.tagName,
                            className: el.className?.toString().slice(0, 40),
                            scrollWidth: el.scrollWidth,
                            clientWidth: el.clientWidth,
                            diff: el.scrollWidth - el.clientWidth
                        });
                    }
                }
            });

            return {
                found: true,
                secClientWidth: sec.clientWidth,
                secScrollWidth: sec.scrollWidth,
                containerClientWidth: container.clientWidth,
                containerScrollWidth: container.scrollWidth,
                secDiff: sec.scrollWidth - sec.clientWidth,
                containerDiff: container.scrollWidth - container.clientWidth,
                overflowingChildren
            };
        });

        assert('Sports Balls mobile frame container width <= 414px', audit.found && audit.containerClientWidth <= 414, `Width: ${audit.containerClientWidth}px`);
        assert('Sports Balls mobile frame container diff === 0px', audit.containerDiff === 0, `Diff: ${audit.containerDiff}px`);
        assert('Sports Balls section #sport-products diff === 0px', audit.secDiff === 0, `Diff: ${audit.secDiff}px (scroll: ${audit.secScrollWidth}px, client: ${audit.secClientWidth}px)`);
        assert('Sports Balls #sport-products zero overflowing children', audit.overflowingChildren.length === 0, `Found ${audit.overflowingChildren.length} items`);

        // Test clicking every filter tab in #sport-products
        const sportTabs = ['Bóng Đá', 'Bóng Rổ', 'Bóng Chuyền', 'Tất Cả'];
        for (const tabLabel of sportTabs) {
            await page.evaluate((label) => {
                const btns = Array.from(document.querySelectorAll('#sport-products button'));
                const target = btns.find(b => b.textContent.trim().includes(label));
                if (target) target.click();
            }, tabLabel);
            await new Promise(r => setTimeout(r, 400));

            const tabAudit = await page.evaluate(() => {
                const sec = document.getElementById('sport-products');
                return {
                    secClientWidth: sec.clientWidth,
                    secScrollWidth: sec.scrollWidth,
                    secDiff: sec.scrollWidth - sec.clientWidth
                };
            });
            assert(`Sports Balls tab "${tabLabel}" has zero overflow`, tabAudit.secDiff <= 0, `Diff: ${tabAudit.secDiff}px`);
        }

        // ========================================================================
        // TEST 3: Cross-Host Viewport Invariant Stress Test
        // Test that isMobileView maintains 0px overflow across various host viewports
        // ========================================================================
        console.log('\n--- 3. Testing Cross-Host Viewports on Mobile Frame ---');
        const testViewports = [
            { w: 360, h: 740, label: 'Samsung Galaxy' },
            { w: 390, h: 844, label: 'iPhone 13/14' },
            { w: 414, h: 896, label: 'iPhone XR / 11' },
            { w: 768, h: 1024, label: 'iPad Mini' },
            { w: 1024, h: 768, label: 'Small Laptop' },
            { w: 1920, h: 1080, label: 'Full HD Desktop' }
        ];

        for (const vp of testViewports) {
            await page.setViewport({ width: vp.w, height: vp.h });
            await new Promise(r => setTimeout(r, 300));

            const check = await page.evaluate(() => {
                const sec = document.getElementById('sport-products');
                const container = document.querySelector('div.overflow-x-hidden.overflow-y-auto');
                if (!sec || !container) return { found: false };
                return {
                    found: true,
                    secDiff: sec.scrollWidth - sec.clientWidth,
                    containerDiff: container.scrollWidth - container.clientWidth
                };
            });

            assert(`Sports Balls under ${vp.label} (${vp.w}x${vp.h}): section 0px overflow`, check.found && check.secDiff === 0, `Diff: ${check?.secDiff}px`);
            assert(`Sports Balls under ${vp.label} (${vp.w}x${vp.h}): container 0px overflow`, check.found && check.containerDiff === 0, `Diff: ${check?.containerDiff}px`);
        }

        console.log('\n========================================================================');
        console.log(`Deep Stress Test Complete: ${totalPassed} PASSED, ${totalFailed} FAILED`);
        console.log('========================================================================');

    } catch (err) {
        console.error('Test execution error:', err);
        totalFailed++;
    } finally {
        await browser.close();
        process.exit(totalFailed > 0 ? 1 : 0);
    }
}

runDeepStressTest();
