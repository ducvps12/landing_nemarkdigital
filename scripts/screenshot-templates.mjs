import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, '..', 'public', 'projects');

const templates = [
    {
        name: 'cosmetics',
        url: 'https://developer-developer.developer/',
        fallback: 'https://startbootstrap.github.io/startbootstrap-grayscale/'
    },
    {
        name: 'jewelry',
        url: 'https://startbootstrap.github.io/startbootstrap-agency/'
    },
    {
        name: 'sports',
        url: 'https://startbootstrap.github.io/startbootstrap-new-age/'
    },
    {
        name: 'coffee',
        url: 'https://startbootstrap.github.io/startbootstrap-creative/'
    },
    {
        name: 'smartlock',
        url: 'https://startbootstrap.github.io/startbootstrap-landing-page/'
    },
    {
        name: 'sim',
        url: 'https://startbootstrap.github.io/startbootstrap-freelancer/'
    },
    {
        name: 'elevator',
        url: 'https://startbootstrap.github.io/startbootstrap-one-page-wonder/'
    },
    {
        name: 'fashion',
        url: 'https://startbootstrap.github.io/startbootstrap-stylish-portfolio/'
    },
    {
        name: 'tarot',
        url: 'https://startbootstrap.github.io/startbootstrap-grayscale/'
    }
];

async function main() {
    console.log('Launching browser...');
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    for (const template of templates) {
        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 800 });

        try {
            console.log(`Capturing ${template.name}: ${template.url}`);
            await page.goto(template.url, { waitUntil: 'networkidle2', timeout: 15000 });

            // Wait for animations/images to load
            await new Promise(r => setTimeout(r, 2000));

            // Take a full-page screenshot
            const filepath = path.join(outputDir, `${template.name}.png`);
            await page.screenshot({
                path: filepath,
                fullPage: true,
                type: 'png'
            });

            console.log(`OK: ${template.name}.png`);
        } catch (err) {
            console.log(`FAIL: ${template.name} - ${err.message}`);

            // Try fallback URL if available
            if (template.fallback) {
                try {
                    console.log(`  Trying fallback: ${template.fallback}`);
                    await page.goto(template.fallback, { waitUntil: 'networkidle2', timeout: 15000 });
                    await new Promise(r => setTimeout(r, 2000));
                    const filepath = path.join(outputDir, `${template.name}.png`);
                    await page.screenshot({ path: filepath, fullPage: true, type: 'png' });
                    console.log(`  OK (fallback): ${template.name}.png`);
                } catch (e2) {
                    console.log(`  FAIL fallback: ${e2.message}`);
                }
            }
        }

        await page.close();
    }

    await browser.close();
    console.log('Done!');
}

main().catch(console.error);
