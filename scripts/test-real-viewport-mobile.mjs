import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function testPhysicalMobileViewport() {
    console.log('================================================================');
    console.log('  TESTING WITH NATIVE MOBILE VIEWPORT (390px x 844px)           ');
    console.log('================================================================\n');

    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    // Native iPhone 14 Pro / 15 dimensions
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });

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

    // Measure all sections when viewport is genuinely 390px
    const nativeMobileStats = await page.evaluate(() => {
        const sections = ['kr-hero', 'kr-courses', 'kr-topik', 'kr-quiz', 'kr-schedule', 'kr-duhoc'];
        const res = {};
        for (const id of sections) {
            const el = document.getElementById(id);
            if (el) {
                res[id] = {
                    clientWidth: el.clientWidth,
                    scrollWidth: el.scrollWidth,
                    overflow: el.scrollWidth > el.clientWidth + 2
                };
            }
        }
        // Also check if Hero grid is 1 column or 12 columns
        const heroGrid = document.querySelector('#kr-hero .grid');
        const cols = heroGrid ? window.getComputedStyle(heroGrid).gridTemplateColumns : 'none';
        return { sections: res, heroGridCols: cols };
    });

    console.log('Native 390px viewport measurements:');
    console.log(JSON.stringify(nativeMobileStats, null, 2));

    await browser.close();
}

testPhysicalMobileViewport();
