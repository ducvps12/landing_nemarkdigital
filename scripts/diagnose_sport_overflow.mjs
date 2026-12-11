import puppeteer from 'puppeteer';

async function diagnose() {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3020/mau-website/website-ban-bong-the-thao', { waitUntil: 'networkidle2' });

    // Open modal
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 600));

    // Interactive
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 600));

    // Mobile device frame
    await page.evaluate(() => {
        const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 600));

    const result = await page.evaluate(() => {
        const sec = document.getElementById('sport-products');
        if (!sec) return 'sec not found';
        const secRect = sec.getBoundingClientRect();
        const overflows = [];
        sec.querySelectorAll('*').forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.right > secRect.right + 1 || el.offsetWidth > sec.clientWidth + 1) {
                overflows.push({
                    tag: el.tagName,
                    className: el.className ? el.className.toString() : '',
                    id: el.id,
                    offsetWidth: el.offsetWidth,
                    scrollWidth: el.scrollWidth,
                    clientWidth: el.clientWidth,
                    rectRight: r.right,
                    secRight: secRect.right,
                    diff: r.right - secRect.right,
                    text: el.innerText ? el.innerText.slice(0, 40).replace(/\n/g, ' ') : ''
                });
            }
        });
        return {
            secScroll: sec.scrollWidth,
            secClient: sec.clientWidth,
            overflows
        };
    });

    console.log(JSON.stringify(result, null, 2));
    await browser.close();
}

diagnose();
