import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs';

async function main() {
    console.log('🚀 Starting browser to capture full Korean Academy simulator...');
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1600,1200']
    });

    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

        console.log('🌐 Navigating to http://localhost:3020/vi/mau-website/website-tieng-han-topik...');
        await page.goto('http://localhost:3020/vi/mau-website/website-tieng-han-topik', {
            waitUntil: 'networkidle2',
            timeout: 30000
        });

        console.log('🔍 Finding and clicking preview modal button...');
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            const btn = buttons.find(b => b.textContent && (b.textContent.includes('XEM DEMO') || b.textContent.includes('Xem Demo')));
            if (btn) btn.click();
        });

        await new Promise(r => setTimeout(r, 1500));

        console.log('🔄 Switching to "Web Tương Tác" tab...');
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('button'));
            const btn = buttons.find(b => b.textContent && b.textContent.includes('Web Tương Tác'));
            if (btn) btn.click();
        });

        await new Promise(r => setTimeout(r, 2000));

        const hasSimulator = await page.evaluate(() => {
            return !!document.querySelector('#kr-hero');
        });
        console.log('🎯 Has KR Hero section:', hasSimulator);

        if (!hasSimulator) {
            console.error('❌ Could not find #kr-hero in modal!');
            return;
        }

        const dims = await page.evaluate(() => {
            const hero = document.querySelector('#kr-hero');
            const sim = hero ? hero.parentElement : null;
            if (!sim) return null;
            
            // Expand all parents
            let parent = sim;
            while (parent && parent !== document.body) {
                parent.style.overflow = 'visible';
                parent.style.maxHeight = 'none';
                parent.style.height = 'auto';
                parent = parent.parentElement;
            }
            const rect = sim.getBoundingClientRect();
            return {
                width: rect.width,
                height: rect.height,
                scrollHeight: sim.scrollHeight
            };
        });

        console.log('📏 Simulator dimensions after expansion:', dims);
        await new Promise(r => setTimeout(r, 1500));

        const simElement = await page.$('#kr-hero');
        const rootElement = await page.evaluateHandle(el => el.parentElement, simElement);

        const targetFile = path.resolve('public/projects/tieng-han-topik.png');
        console.log('📸 Taking crisp screenshot of the full Korean Academy UI...');
        
        await rootElement.screenshot({
            path: targetFile,
            type: 'png'
        });

        const stats = fs.statSync(targetFile);
        console.log(`✅ Saved ${targetFile}! Size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);

    } catch (err) {
        console.error('❌ Error during capture:', err);
    } finally {
        await browser.close();
    }
}

main();
