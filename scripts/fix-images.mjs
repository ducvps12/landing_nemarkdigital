import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, '..', 'public', 'projects');

// These are the 3 mismatched projects that need correct images:
// #6: "Website Cho Thuê - Mua Bán SIM Số Đẹp" — currently shows "website-ban-yen" (bird's nest)
// #7: "Website Thiết Bị Thang Máy" — currently shows sonatural.png (cosmetics)
// #8: "Website Khóa Học Taro" — currently shows website-trang-suc (jewelry)

const templates = [
    {
        name: 'sim-so-dep',
        // A telecom/SIM selling site - use a professional SIM/telecom template
        url: 'https://simsodep.com/',
        fallback: 'https://startbootstrap.github.io/startbootstrap-sb-admin-2/',
        description: 'Website SIM Số Đẹp'
    },
    {
        name: 'thiet-bi-thang-may',
        // K-TECH's automation/industrial equipment demo
        url: 'https://monacotech.com.vn/',
        fallback: 'https://startbootstrap.github.io/startbootstrap-business-casual/',
        description: 'Website Thiết Bị Thang Máy / Tự Động Hóa'
    },
    {
        name: 'khoa-hoc-taro',
        // K-TECH's education/academy demo - close to "Khóa học" concept
        url: 'https://dalaliacademy.vn/',
        fallback: 'https://startbootstrap.github.io/startbootstrap-modern-business/',
        description: 'Website Khóa Học / Đào Tạo'
    },
];

async function main() {
    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-web-security']
    });

    for (const template of templates) {
        const page = await browser.newPage();
        await page.setViewport({ width: 1280, height: 800 });

        try {
            console.log(`Capturing ${template.name}: ${template.url}`);
            await page.goto(template.url, { waitUntil: 'networkidle2', timeout: 20000 });
            await new Promise(r => setTimeout(r, 3000)); // Wait for images/animations

            const filepath = path.join(outputDir, `${template.name}.png`);
            await page.screenshot({ path: filepath, fullPage: true, type: 'png' });

            const stats = await import('fs').then(fs => fs.statSync(filepath));
            console.log(`OK: ${template.name}.png (${(stats.size / 1024).toFixed(0)} KB)`);
        } catch (err) {
            console.log(`FAIL primary for ${template.name}: ${err.message}`);
            if (template.fallback) {
                try {
                    console.log(`Trying fallback: ${template.fallback}`);
                    await page.goto(template.fallback, { waitUntil: 'networkidle2', timeout: 15000 });
                    await new Promise(r => setTimeout(r, 2000));

                    const filepath = path.join(outputDir, `${template.name}.png`);
                    await page.screenshot({ path: filepath, fullPage: true, type: 'png' });

                    const stats = await import('fs').then(fs => fs.statSync(filepath));
                    console.log(`OK (fallback): ${template.name}.png (${(stats.size / 1024).toFixed(0)} KB)`);
                } catch (err2) {
                    console.log(`FAIL fallback for ${template.name}: ${err2.message}`);
                }
            }
        }
        await page.close();
    }

    await browser.close();
    console.log('Done!');
}

main().catch(console.error);
