import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function captureScreenshots() {
    console.log('📸 Bắt đầu chụp ảnh UI showcase cho dự án...');

    const outputDir = path.resolve(__dirname, '..', 'screenshots');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const browser = await puppeteer.launch({
        headless: true,
        executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-gpu',
            '--window-size=1440,900'
        ]
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

    try {
        // 1. Trang chủ - Hero Section
        console.log('🖼️  1. Chụp Trang chủ Hero...');
        await page.goto('http://localhost:3020/', { waitUntil: 'networkidle2', timeout: 30000 });
        await new Promise(r => setTimeout(r, 2000));
        await page.screenshot({ path: path.join(outputDir, '01_trang_chu_hero.png') });

        // 2. Trang chủ - Dự án tiêu biểu
        console.log('🖼️  2. Chụp Section 1000+ Dự án tiêu biểu...');
        await page.evaluate(() => {
            const el = document.querySelector('#project') || document.querySelector('section');
            if (el) el.scrollIntoView({ behavior: 'instant' });
        });
        await new Promise(r => setTimeout(r, 1500));
        await page.screenshot({ path: path.join(outputDir, '02_trang_chu_du_an_tieu_bieu.png') });

        // 3. Kho mẫu website
        console.log('🖼️  3. Chụp Kho mẫu website /mau-website...');
        await page.goto('http://localhost:3020/mau-website', { waitUntil: 'networkidle2', timeout: 30000 });
        await new Promise(r => setTimeout(r, 2000));
        await page.screenshot({ path: path.join(outputDir, '03_kho_mau_website.png') });

        // 4. Chi tiết mẫu website
        console.log('🖼️  4. Chụp Chi tiết mẫu website...');
        await page.goto('http://localhost:3020/mau-website/website-my-pham-cao-cap', { waitUntil: 'networkidle2', timeout: 30000 });
        await new Promise(r => setTimeout(r, 2000));
        await page.screenshot({ path: path.join(outputDir, '04_chi_tiet_mau_website.png') });

        // 5. Đăng nhập Admin
        console.log('🖼️  5. Chụp Trang đăng nhập Admin /admin/login...');
        await page.goto('http://localhost:3020/admin/login', { waitUntil: 'networkidle2', timeout: 30000 });
        await new Promise(r => setTimeout(r, 1500));
        await page.screenshot({ path: path.join(outputDir, '05_admin_login.png') });

        // Thực hiện đăng nhập để vào Admin Panel
        console.log('🔑 Đang đăng nhập tài khoản admin...');
        const loginInputs = await page.$$('input');
        if (loginInputs.length >= 2) {
            await loginInputs[0].type('admin');
            await loginInputs[1].type('admin123');
            const submitBtn = await page.$('button[type="submit"]');
            if (submitBtn) {
                await Promise.all([
                    page.waitForNavigation({ waitUntil: 'networkidle2', timeout: 15000 }).catch(() => {}),
                    submitBtn.click()
                ]);
            }
        }

        // 6. Admin CRM - Tab Mẫu website
        console.log('🖼️  6. Chụp Admin CRM Mẫu website /admin/portfolio...');
        await page.goto('http://localhost:3020/admin/portfolio', { waitUntil: 'networkidle2', timeout: 30000 });
        await new Promise(r => setTimeout(r, 2000));
        await page.screenshot({ path: path.join(outputDir, '06_admin_crm_mau_website.png') });

        // 7. Admin CRM - Tab Danh mục
        console.log('🖼️  7. Chụp Admin CRM Tab Danh mục...');
        const buttons = await page.$$('button');
        for (const btn of buttons) {
            const text = await page.evaluate(el => el.textContent, btn);
            if (text && text.includes('Danh mục Ngành nghề')) {
                await btn.click();
                await new Promise(r => setTimeout(r, 1000));
                break;
            }
        }
        await page.screenshot({ path: path.join(outputDir, '07_admin_crm_danh_muc.png') });

        // 8. Dịch vụ thiết kế web
        console.log('🖼️  8. Chụp Dịch vụ thiết kế web...');
        await page.goto('http://localhost:3020/dich-vu/thiet-ke-website', { waitUntil: 'networkidle2', timeout: 30000 });
        await new Promise(r => setTimeout(r, 2000));
        await page.screenshot({ path: path.join(outputDir, '08_dich_vu_thiet_ke_web.png') });

        console.log('🎉 Hoàn tất chụp toàn bộ ảnh UI!');
    } catch (err) {
        console.error('Lỗi khi chụp ảnh:', err);
    } finally {
        await browser.close();
    }
}

captureScreenshots();
