import puppeteer from 'puppeteer';

async function capture() {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    // Sports balls
    await page.goto('http://localhost:3020/mau-website/website-ban-bong-the-thao', { waitUntil: 'networkidle2' });
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const b = btns.find(x => x.textContent.includes('XEM DEMO'));
        if (b) b.click();
    });
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const b = btns.find(x => x.textContent.includes('Web Tương Tác'));
        if (b) b.click();
    });
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
        const b = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
        if (b) b.click();
    });
    await new Promise(r => setTimeout(r, 600));
    const elS = await page.$('#sport-products');
    if (elS) {
        await elS.screenshot({ path: 'scripts/sport_products_mobile.png' });
    }

    // Jewelry
    await page.goto('http://localhost:3020/mau-website/website-trang-suc-cao-cap', { waitUntil: 'networkidle2' });
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const b = btns.find(x => x.textContent.includes('XEM DEMO'));
        if (b) b.click();
    });
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const b = btns.find(x => x.textContent.includes('Web Tương Tác'));
        if (b) b.click();
    });
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
        const b = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
        if (b) b.click();
    });
    await new Promise(r => setTimeout(r, 600));
    const elJ = await page.$('#jewelry-flagship');
    if (elJ) {
        await elJ.screenshot({ path: 'scripts/jewelry_flagship_mobile.png' });
    }

    await browser.close();
    console.log('Screenshots saved!');
}

capture();
