import puppeteer from 'puppeteer';

async function captureGCNature() {
    console.log('Launching browser to capture https://gcnature.com.vn/ ...');
    const browser = await puppeteer.launch({ 
        headless: true, 
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1440,900'] 
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

    try {
        console.log('Navigating with domcontentloaded...');
        await page.goto('https://gcnature.com.vn/', { waitUntil: 'domcontentloaded', timeout: 30000 });
        console.log('DOM Content Loaded!');

        // Wait for images to load
        await new Promise(r => setTimeout(r, 6000));

        // Scroll down gradually to trigger lazy-loaded images
        await page.evaluate(async () => {
            await new Promise((resolve) => {
                let totalHeight = 0;
                const distance = 400;
                const timer = setInterval(() => {
                    const scrollHeight = document.body.scrollHeight;
                    window.scrollBy(0, distance);
                    totalHeight += distance;

                    if (totalHeight >= scrollHeight || totalHeight > 8000) {
                        clearInterval(timer);
                        window.scrollTo(0, 0);
                        resolve();
                    }
                }, 100);
            });
        });

        // Wait another 3s after scrolling to top
        await new Promise(r => setTimeout(r, 3000));

        // 1. Capture Full Page
        await page.screenshot({ path: 'public/projects/gcnature-full.png', fullPage: true });
        console.log('Saved: public/projects/gcnature-full.png');

        // 2. Capture Hero / 3:4 Showcase Mockup for Project Carousel
        await page.setViewport({ width: 1440, height: 1080, deviceScaleFactor: 2 });
        await page.screenshot({ 
            path: 'public/projects/mockup-gcnature.png', 
            clip: { x: 0, y: 0, width: 1440, height: 1080 } 
        });
        console.log('Saved: public/projects/mockup-gcnature.png');

        // 3. Extract page title and text structure
        const pageData = await page.evaluate(() => {
            return {
                title: document.title,
                headlines: Array.from(document.querySelectorAll('h1, h2, h3')).map(h => h.innerText.trim()).filter(Boolean)
            };
        });
        console.log('Page Title:', pageData.title);
        console.log('Headlines:', pageData.headlines);

    } catch (err) {
        console.error('Error during capture:', err);
    } finally {
        await browser.close();
    }
}
captureGCNature();
