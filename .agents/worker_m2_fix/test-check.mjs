import puppeteer from 'puppeteer';

async function check() {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3020/mau-website/website-tieng-han-topik', { waitUntil: 'networkidle2' });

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

    await page.evaluate(() => {
        const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    const info = await page.evaluate(() => {
        const g = document.querySelector('#kr-hero .grid');
        const leftCol = g ? g.children[0] : null;
        const rightCol = g ? g.children[1] : null;
        return {
            gridClass: g?.className,
            leftClass: leftCol?.className,
            rightClass: rightCol?.className,
            gridRect: g?.getBoundingClientRect(),
            leftRect: leftCol?.getBoundingClientRect(),
            rightRect: rightCol?.getBoundingClientRect()
        };
    });
    console.log('Result:', JSON.stringify(info, null, 2));
    await browser.close();
}

check();
