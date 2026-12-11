import puppeteer from 'puppeteer';

async function check() {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('http://localhost:3020/mau-website/website-trang-suc-cao-cap', { waitUntil: 'networkidle2' });
    
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const demo = btns.find(x => x.textContent.includes('XEM DEMO'));
        if (demo) demo.click();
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

    const jItems = await page.evaluate(() => {
        const sec = document.getElementById('jewelry-flagship');
        const list = [];
        sec.querySelectorAll('*').forEach(el => {
            const style = window.getComputedStyle(el);
            if (style.overflowX !== 'hidden' && style.overflow !== 'hidden') {
                if (el.scrollWidth > el.clientWidth + 1) {
                    list.push({
                        tag: el.tagName,
                        className: el.className ? el.className.toString() : '',
                        scrollWidth: el.scrollWidth,
                        clientWidth: el.clientWidth,
                        diff: el.scrollWidth - el.clientWidth,
                        text: el.innerText ? el.innerText.slice(0, 30) : ''
                    });
                }
            }
        });
        return list;
    });

    console.log('Jewelry overflowing items:', JSON.stringify(jItems, null, 2));

    await page.goto('http://localhost:3020/mau-website/website-ban-bong-the-thao', { waitUntil: 'networkidle2' });
    await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const demo = btns.find(x => x.textContent.includes('XEM DEMO'));
        if (demo) demo.click();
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

    const sItems = await page.evaluate(() => {
        const sec = document.getElementById('sport-products');
        const list = [];
        sec.querySelectorAll('*').forEach(el => {
            const style = window.getComputedStyle(el);
            if (style.overflowX !== 'hidden' && style.overflow !== 'hidden') {
                if (el.scrollWidth > el.clientWidth + 1) {
                    list.push({
                        tag: el.tagName,
                        className: el.className ? el.className.toString() : '',
                        scrollWidth: el.scrollWidth,
                        clientWidth: el.clientWidth,
                        diff: el.scrollWidth - el.clientWidth,
                        text: el.innerText ? el.innerText.slice(0, 30) : ''
                    });
                }
            }
        });
        return list;
    });

    console.log('Sports Balls overflowing items:', JSON.stringify(sItems, null, 2));

    await browser.close();
}

check();
