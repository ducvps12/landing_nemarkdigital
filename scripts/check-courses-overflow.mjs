import puppeteer from 'puppeteer';

async function checkCoursesOverflow() {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto('http://localhost:3020/mau-website/website-tieng-han-topik', { waitUntil: 'networkidle2' });

    // Open modal & interactive
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    const overflowDetails = await page.evaluate(() => {
        const sec = document.getElementById('kr-courses');
        const elements = Array.from(sec.querySelectorAll('*'));
        const secWidth = sec.clientWidth;
        const over = [];
        for (const el of elements) {
            if (el.scrollWidth > secWidth + 2 || el.offsetWidth > secWidth + 2) {
                over.push({
                    tag: el.tagName,
                    classes: el.className,
                    text: el.textContent?.trim().substring(0, 40),
                    scrollWidth: el.scrollWidth,
                    offsetWidth: el.offsetWidth,
                    clientWidth: el.clientWidth,
                    secWidth
                });
            }
        }
        return over;
    });

    console.log('Courses overflowing elements:', JSON.stringify(overflowDetails, null, 2));
    await browser.close();
}

checkCoursesOverflow();
