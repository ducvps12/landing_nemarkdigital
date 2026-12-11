import puppeteer from 'puppeteer';

async function checkHeroGrid() {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto('http://localhost:3020/mau-website/website-tieng-han-topik', { waitUntil: 'networkidle2' });

    // Open modal
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    // Switch to interactive
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    // Switch to Mobile
    await page.evaluate(() => {
        const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    const gridInfo = await page.evaluate(() => {
        const heroGrid = document.querySelector('#kr-hero .grid');
        const leftCol = heroGrid.children[0];
        const rightCol = heroGrid.children[1];
        const rectL = leftCol.getBoundingClientRect();
        const rectR = rightCol.getBoundingClientRect();
        const rectG = heroGrid.getBoundingClientRect();
        return {
            heroGridWidth: rectG.width,
            heroGridScrollWidth: heroGrid.scrollWidth,
            leftColWidth: rectL.width,
            leftColLeft: rectL.left,
            leftColRight: rectL.right,
            rightColWidth: rectR.width,
            rightColLeft: rectR.left,
            rightColRight: rectR.right
        };
    });

    console.log('Hero Grid dimensions on Mobile:', JSON.stringify(gridInfo, null, 2));
    await browser.close();
}

checkHeroGrid();
