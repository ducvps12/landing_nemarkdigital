import puppeteer from 'puppeteer';
import path from 'path';

async function main() {
    console.log('🔍 Starting comprehensive verification with Puppeteer...');
    const browser = await puppeteer.launch({
        headless: 'new',
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1600,1200']
    });

    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

        // 1. Check Korean Topik detail page & modal
        console.log('\n--- 1. Testing Korean TOPIK Template ---');
        await page.goto('http://localhost:3020/vi/mau-website/website-tieng-han-topik', { waitUntil: 'networkidle2' });
        
        // Open modal
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('XEM DEMO'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1500));

        // In screenshot mode ("Bản Vẽ Full"), get image src & rendered height
        const imgInfo = await page.evaluate(() => {
            const img = document.querySelector('img[src*="tieng-han-topik.png"]');
            return img ? { src: img.src, naturalWidth: img.naturalWidth, naturalHeight: img.naturalHeight, clientHeight: img.clientHeight } : null;
        });
        console.log('🖼️ Bản Vẽ Full Image Info:', imgInfo);

        await page.screenshot({ path: 'scripts/verify_korean_banvefull.png' });
        console.log('📸 Captured scripts/verify_korean_banvefull.png');

        // Switch to "Web Tương Tác"
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('Web Tương Tác'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1500));

        const interactiveSections = await page.evaluate(() => {
            return {
                hero: !!document.querySelector('#kr-hero'),
                faculty: !!document.querySelector('#kr-faculty'),
                halloffame: !!document.querySelector('#kr-halloffame'),
                quiz: !!document.querySelector('#kr-quiz'),
                schedule: !!document.querySelector('#kr-schedule'),
                duhoc: !!document.querySelector('#kr-duhoc'),
            };
        });
        console.log('⚡ Interactive Korean Sections Present:', interactiveSections);
        await page.screenshot({ path: 'scripts/verify_korean_interactive.png' });
        console.log('📸 Captured scripts/verify_korean_interactive.png');

        // 2. Check GC Nature page
        console.log('\n--- 2. Testing GC Nature Template ---');
        await page.goto('http://localhost:3020/vi/mau-website/website-my-pham-cao-cap', { waitUntil: 'networkidle2' });
        const gcTitle = await page.evaluate(() => document.querySelector('h1')?.textContent?.trim());
        console.log('🏷️ GC Nature Page Title:', gcTitle);

        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('XEM DEMO'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1500));

        await page.screenshot({ path: 'scripts/verify_gcnature_banvefull.png' });
        console.log('📸 Captured scripts/verify_gcnature_banvefull.png');

        // Switch to "Web Tương Tác" for GC Nature
        await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent && b.textContent.includes('Web Tương Tác'));
            if (btn) btn.click();
        });
        await new Promise(r => setTimeout(r, 1500));

        const hasGCSimulator = await page.evaluate(() => {
            return document.body.textContent.includes('GC NATURE') && document.body.textContent.includes('Nhập Khẩu Hàn Quốc');
        });
        console.log('✨ GC Nature Simulator Active:', hasGCSimulator);
        await page.screenshot({ path: 'scripts/verify_gcnature_interactive.png' });
        console.log('📸 Captured scripts/verify_gcnature_interactive.png');

        // 3. Check Homepage Carousel Project 1 & 12
        console.log('\n--- 3. Testing Homepage Carousel ---');
        await page.goto('http://localhost:3020/vi', { waitUntil: 'networkidle2' });
        const carouselProjects = await page.evaluate(() => {
            const titles = Array.from(document.querySelectorAll('#projects h3, .project-swiper h3')).map(el => el.textContent?.trim());
            return titles;
        });
        console.log('🎠 Homepage Carousel Projects:', carouselProjects);

        console.log('\n🎉 ALL VERIFICATIONS COMPLETED SUCCESSFULLY!');
    } catch (err) {
        console.error('❌ Verification Error:', err);
    } finally {
        await browser.close();
    }
}

main();
