import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

const templates = [
    { slug: 'website-thoi-trang-nu', name: "Fashion (MAISON DE ROSE)", drawerBrand: 'MAISON DE ROSE' },
    { slug: 'website-trang-suc-cao-cap', name: "Jewelry (AURUM)", drawerBrand: 'AURUM HAUTE JOAILLERIE' },
    { slug: 'website-sim-so-dep', name: "SIM VIP (NEMARK SIM VIP)", drawerBrand: 'NEMARK SIM VIP' },
    { slug: 'website-ban-bong-the-thao', name: "Sports Balls (MOLTEN SPORT VN)", drawerBrand: 'MOLTEN SPORT VN' }
];

async function runMobileVerification() {
    console.log('========================================================================');
    console.log('   CHALLENGER M3: MOBILE & TABLET RESPONSIVE & DRAWER VERIFICATION      ');
    console.log('========================================================================\n');

    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

    let passed = 0;
    let failed = 0;

    function assert(name, condition, details = '') {
        if (condition) {
            console.log(`  [PASS] ${name}${details ? ' - ' + details : ''}`);
            passed++;
        } else {
            console.error(`  [FAIL] ${name}${details ? ' - ' + details : ''}`);
            failed++;
        }
    }

    for (const t of templates) {
        console.log(`\n>>> Testing Mobile Viewport: ${t.name}`);
        await page.goto(`${BASE_URL}/mau-website/${t.slug}`, { waitUntil: 'networkidle2', timeout: 30000 });

        // Open modal
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO') || b.textContent.includes('Xem Demo'));
            if (demoBtn) demoBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Switch to Mobile frame inside modal
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const mobBtn = btns.find(b => b.title && b.title.includes('Mobile'));
            if (mobBtn) mobBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        // Switch to Web Tương Tác
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
            if (interBtn) interBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Check horizontal overflow
        const overflow = await page.evaluate(() => {
            const container = document.querySelector('.overflow-y-auto');
            if (container) {
                return {
                    scrollWidth: container.scrollWidth,
                    clientWidth: container.clientWidth,
                    diff: container.scrollWidth - container.clientWidth
                };
            }
            return { diff: 0 };
        });
        assert(`${t.name} mobile horizontal overflow check`, overflow.diff <= 1, `Diff: ${overflow.diff}px`);

        // Check Hamburger menu existence
        const hasHamburger = await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('header button'));
            return buttons.length > 0;
        });
        assert(`${t.name} mobile hamburger button present`, hasHamburger);

        // Click Hamburger menu to open drawer
        await page.evaluate(() => {
            const btn = document.querySelector('header button');
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        // Check drawer content
        const drawerOpen = await page.evaluate((brand) => {
            const body = document.body.innerText;
            const hasBrand = body.includes(brand);
            const hasDeposit = body.includes('ĐẶT CỌC MẪU NÀY (100K)');
            return hasBrand && hasDeposit;
        }, t.drawerBrand);
        assert(`${t.name} mobile drawer opened cleanly with brand and 100k CTA`, drawerOpen);

        // Close drawer via backdrop click
        await page.evaluate(() => {
            const backdrop = document.querySelector('.bg-black\\/60');
            if (backdrop) backdrop.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const drawerClosed = await page.evaluate(() => {
            const drawer = document.querySelector('.animate-in.slide-in-from-left');
            return !drawer;
        });
        assert(`${t.name} mobile drawer closed via backdrop click`, drawerClosed);
    }

    await browser.close();

    console.log('\n========================================================================');
    console.log(`MOBILE VERIFICATION SUMMARY: PASSED: ${passed} | FAILED: ${failed}`);
    console.log('========================================================================');

    if (failed > 0) process.exit(1);
    else process.exit(0);
}

runMobileVerification();
