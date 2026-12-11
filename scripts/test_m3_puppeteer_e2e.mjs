import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function runEmpiricalM3Verification() {
    console.log('========================================================================');
    console.log('   CHALLENGER M3: RIGOROUS EMPIRICAL E2E VERIFICATION ACROSS 4 TEMPLATES ');
    console.log('========================================================================\n');

    const browser = await puppeteer.launch({
        headless: true,
        args: [
            '--no-sandbox',
            '--disable-setuid-sandbox',
            '--disable-dev-shm-usage',
            '--window-size=1920,1080'
        ]
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    const errors = [];
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push(`Console: ${msg.text()}`);
    });
    page.on('pageerror', err => {
        errors.push(`PageError: ${err.message}`);
    });

    let passed = 0;
    let failed = 0;

    function assert(name, condition, details = '') {
        if (condition) {
            console.log(`  [PASS] ${name}${details ? ' - ' + details : ''}`);
            passed++;
        } else {
            console.error(`  [FAIL] ${name}${details ? ' - ' + details : ''}`);
            failed++;
        }
    }

    async function openModalAndSwitchInteractive() {
        // Click XEM DEMO
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const demoBtn = btns.find(b => b.textContent.includes('XEM DEMO') || b.textContent.includes('Xem Demo'));
            if (demoBtn) demoBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));

        // Click Web Tương Tác
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const interBtn = btns.find(b => b.textContent.includes('Web Tương Tác'));
            if (interBtn) interBtn.click();
        });
        await new Promise(r => setTimeout(r, 600));
    }

    try {
        // =====================================================================
        // TEST SUITE 1: WOMEN'S FASHION (MAISON DE ROSE)
        // =====================================================================
        console.log('>>> 1. TESTING WOMEN\'S FASHION (website-thoi-trang-nu)');
        await page.goto(`${BASE_URL}/mau-website/website-thoi-trang-nu`, { waitUntil: 'networkidle2', timeout: 30000 });
        await openModalAndSwitchInteractive();

        const fashionCheck = await page.evaluate(() => {
            const body = document.body.innerText;
            const hasBrand = body.includes('MAISON DE ROSE');
            const hasGeneric = body.includes('Gói Tiêu Chuẩn 3.900.000 đ');
            const hasAdvisor = body.includes('Smart Size & Silhouette Advisor');
            return { hasBrand, hasGeneric, hasAdvisor };
        });

        assert('Fashion genuine brand displayed', fashionCheck.hasBrand);
        assert('Fashion generic fallback NOT displayed', !fashionCheck.hasGeneric);
        assert('Fashion size advisor displayed', fashionCheck.hasAdvisor);

        // Test category filtering in #fashion-bestsellers
        const fashionCategoryFilter = await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#fashion-bestsellers button'));
            const dressBtn = buttons.find(b => b.textContent.trim().includes('Đầm Dạ Hội'));
            if (dressBtn) {
                dressBtn.click();
                return true;
            }
            return false;
        });
        assert('Fashion clicked Đầm Dạ Hội tab', fashionCategoryFilter);
        await new Promise(r => setTimeout(r, 300));

        const dressCount = await page.evaluate(() => {
            const container = document.querySelector('#fashion-bestsellers [class*="grid"]');
            return container ? container.children.length : 0;
        });
        assert('Fashion filtered to 2 dress items', dressCount === 2, `Count: ${dressCount}`);

        // Reset to all
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#fashion-bestsellers button'));
            const allBtn = buttons.find(b => b.textContent.trim().includes('Tất Cả'));
            if (allBtn) allBtn.click();
        });
        await new Promise(r => setTimeout(r, 300));

        // Test Slider Calculations
        // Test Size S: h=152, w=44
        const sizeSResult = await page.evaluate(() => {
            const inputs = Array.from(document.querySelectorAll('input[type="range"]'));
            if (inputs.length < 2) return null;
            const hSlider = inputs[0];
            const wSlider = inputs[1];

            // Set height 152
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(hSlider, '152');
            hSlider.dispatchEvent(new Event('input', { bubbles: true }));
            hSlider.dispatchEvent(new Event('change', { bubbles: true }));

            // Set weight 44
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(wSlider, '44');
            wSlider.dispatchEvent(new Event('input', { bubbles: true }));
            wSlider.dispatchEvent(new Event('change', { bubbles: true }));

            return true;
        });
        assert('Fashion sliders adjusted for Size S', sizeSResult);
        await new Promise(r => setTimeout(r, 400));

        const textAfterS = await page.evaluate(() => document.body.innerText);
        assert('Fashion Size S correctly calculated & displayed', textAfterS.includes('SIZE S') && textAfterS.includes('152cm / 44kg'));

        // Test Size M: h=162, w=50
        await page.evaluate(() => {
            const inputs = Array.from(document.querySelectorAll('input[type="range"]'));
            const hSlider = inputs[0];
            const wSlider = inputs[1];
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(hSlider, '162');
            hSlider.dispatchEvent(new Event('input', { bubbles: true }));
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(wSlider, '50');
            wSlider.dispatchEvent(new Event('input', { bubbles: true }));
        });
        await new Promise(r => setTimeout(r, 400));
        const textAfterM = await page.evaluate(() => document.body.innerText);
        assert('Fashion Size M correctly calculated & displayed', textAfterM.includes('SIZE M') && textAfterM.includes('162cm / 50kg'));

        // Test Size L: h=168, w=60
        await page.evaluate(() => {
            const inputs = Array.from(document.querySelectorAll('input[type="range"]'));
            const hSlider = inputs[0];
            const wSlider = inputs[1];
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(hSlider, '168');
            hSlider.dispatchEvent(new Event('input', { bubbles: true }));
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(wSlider, '60');
            wSlider.dispatchEvent(new Event('input', { bubbles: true }));
        });
        await new Promise(r => setTimeout(r, 400));
        const textAfterL = await page.evaluate(() => document.body.innerText);
        assert('Fashion Size L correctly calculated & displayed', textAfterL.includes('SIZE L') && textAfterL.includes('168cm / 60kg'));

        // Test Size XL: h=173, w=66
        await page.evaluate(() => {
            const inputs = Array.from(document.querySelectorAll('input[type="range"]'));
            const hSlider = inputs[0];
            const wSlider = inputs[1];
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(hSlider, '173');
            hSlider.dispatchEvent(new Event('input', { bubbles: true }));
            Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(wSlider, '66');
            wSlider.dispatchEvent(new Event('input', { bubbles: true }));
        });
        await new Promise(r => setTimeout(r, 400));
        const textAfterXL = await page.evaluate(() => document.body.innerText);
        assert('Fashion Size XL correctly calculated & displayed', textAfterXL.includes('SIZE XL') && textAfterXL.includes('173cm / 66kg'));

        // Click "CHỌN SIZE NÀY ĐỂ MUA SẮM"
        const selectSizeBtnClicked = await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const btn = btns.find(b => b.textContent.includes('CHỌN SIZE NÀY'));
            if (btn) {
                btn.click();
                return true;
            }
            return false;
        });
        assert('Fashion size action button clicked', selectSizeBtnClicked);
        await new Promise(r => setTimeout(r, 600));

        const modalOrToastFashion = await page.evaluate(() => {
            const body = document.body.innerText;
            const hasDeposit = body.includes('100.000') || body.includes('Đặt cọc') || body.includes('VietQR') || body.includes('Xác nhận đặt cọc');
            const hasToast = body.includes('Đã chọn Size XL');
            return { hasDeposit, hasToast };
        });
        assert('Fashion triggers CTA callback or toast', modalOrToastFashion.hasDeposit || modalOrToastFashion.hasToast);

        // =====================================================================
        // TEST SUITE 2: LUXURY JEWELRY (AURUM HAUTE JOAILLERIE)
        // =====================================================================
        console.log('\n>>> 2. TESTING LUXURY JEWELRY (website-trang-suc-cao-cap)');
        await page.goto(`${BASE_URL}/mau-website/website-trang-suc-cao-cap`, { waitUntil: 'networkidle2', timeout: 30000 });
        await openModalAndSwitchInteractive();

        const jewelryCheck = await page.evaluate(() => {
            const body = document.body.innerText;
            const hasBrand = body.includes('AURUM') && body.includes('Haute Joaillerie');
            const hasGeneric = body.includes('Gói Tiêu Chuẩn 3.900.000 đ');
            const hasLab = body.includes('GIA 4Cs Valuation Lab & Laser Inscription');
            return { hasBrand, hasGeneric, hasLab };
        });

        assert('Jewelry genuine brand displayed', jewelryCheck.hasBrand);
        assert('Jewelry generic fallback NOT displayed', !jewelryCheck.hasGeneric);
        assert('Jewelry GIA 4Cs Lab displayed', jewelryCheck.hasLab);

        // Check initial 1.0 CT, VVS1, D valuation (131.100.000 đ)
        const initialGia = await page.evaluate(() => {
            const body = document.body.innerText;
            return body.includes('131.100.000 đ') && body.includes('GIA #248910468');
        });
        assert('Jewelry default 1.0CT/VVS1/D valuation (131.100.000 đ)', initialGia);

        // Switch Carat to 0.5 CT, Clarity to SI1, Color to Nước F
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#jewelry-gia-lab button'));
            const c05 = buttons.find(b => b.textContent.trim() === '0.5 CT');
            const clSI1 = buttons.find(b => b.textContent.trim() === 'SI1');
            const colF = buttons.find(b => b.textContent.trim() === 'Nước F');
            if (c05) c05.click();
            if (clSI1) clSI1.click();
            if (colF) colF.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const minGiaVal = await page.evaluate(() => {
            const body = document.body.innerText;
            return body.includes('35.000.000 đ');
        });
        assert('Jewelry 0.5CT/SI1/F valuation matches (35.000.000 đ)', minGiaVal);

        // Switch Carat to 2.0 CT, Clarity to VVS1, Color to Nước D
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#jewelry-gia-lab button'));
            const c20 = buttons.find(b => b.textContent.trim() === '2.0 CT');
            const clVVS1 = buttons.find(b => b.textContent.trim() === 'VVS1');
            const colD = buttons.find(b => b.textContent.trim() === 'Nước D');
            if (c20) c20.click();
            if (clVVS1) clVVS1.click();
            if (colD) colD.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const maxGiaVal = await page.evaluate(() => {
            const body = document.body.innerText;
            return body.includes('524.400.000 đ');
        });
        assert('Jewelry 2.0CT/VVS1/D valuation matches (524.400.000 đ)', maxGiaVal);

        // Test Laser Inscription verification animation
        console.log('  Testing GIA laser verification animation...');
        const verifyBtnFound = await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#jewelry-gia-lab button'));
            const vBtn = buttons.find(b => b.textContent.includes('Xác Thực Mã Khắc Laser'));
            if (vBtn) {
                vBtn.click();
                return true;
            }
            return false;
        });
        assert('Jewelry clicked laser verification button', verifyBtnFound);

        // Check if scanning overlay is active immediately
        await new Promise(r => setTimeout(r, 200));
        const isScanning = await page.evaluate(() => {
            return document.body.innerText.includes('ĐANG QUÉT MÃ KHẮC LASER VI MÔ...');
        });
        assert('Jewelry laser scanning animation active', isScanning);

        // Wait for 900ms timer to finish
        await new Promise(r => setTimeout(r, 1100));

        const isVerified = await page.evaluate(() => {
            const body = document.body.innerText;
            return body.includes('Xác thực khớp 100% cơ sở dữ liệu GIA toàn cầu');
        });
        assert('Jewelry laser verification completed with GIA registry confirmation', isVerified);

        // Changing carat resets verification
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#jewelry-gia-lab button'));
            const c15 = buttons.find(b => b.textContent.trim() === '1.5 CT');
            if (c15) c15.click();
        });
        await new Promise(r => setTimeout(r, 300));
        const isResetAfterChange = await page.evaluate(() => {
            const body = document.body.innerText;
            return !body.includes('Xác thực khớp 100% cơ sở dữ liệu GIA toàn cầu') && body.includes('Xác Thực Mã Khắc Laser');
        });
        assert('Jewelry verification correctly resets when attributes change', isResetAfterChange);

        // =====================================================================
        // TEST SUITE 3: NEMARK SIM VIP
        // =====================================================================
        console.log('\n>>> 3. TESTING NEMARK SIM VIP (website-sim-so-dep)');
        await page.goto(`${BASE_URL}/mau-website/website-sim-so-dep`, { waitUntil: 'networkidle2', timeout: 30000 });
        await openModalAndSwitchInteractive();

        const simCheck = await page.evaluate(() => {
            const body = document.body.innerText;
            const hasBrand = body.includes('NEMARK SIM VIP');
            const hasGeneric = body.includes('Gói Tiêu Chuẩn 3.900.000 đ');
            const hasSearch = body.includes('Central Live Search & Multi-Filter Engine');
            const hasInstallment = body.includes('Dự Toán Trả Góp 0% Lãi Suất');
            return { hasBrand, hasGeneric, hasSearch, hasInstallment };
        });

        assert('SIM VIP genuine brand displayed', simCheck.hasBrand);
        assert('SIM VIP generic fallback NOT displayed', !simCheck.hasGeneric);
        assert('SIM VIP live search engine displayed', simCheck.hasSearch);
        assert('SIM VIP installment estimator displayed', simCheck.hasInstallment);

        // Test Regex Digit Search "8888" via native typing
        const searchInput = await page.$('#sim-search-engine input[type="text"]');
        if (searchInput) {
            await searchInput.click({ clickCount: 3 });
            await searchInput.press('Backspace');
            await searchInput.type('8888');
        }
        await new Promise(r => setTimeout(r, 400));

        const simSearch8888 = await page.evaluate(() => {
            const body = document.body.innerText;
            const countMatch = body.includes('Tìm thấy: 1 sim VIP phù hợp');
            const hasNumber = body.includes('0988.888.888');
            return countMatch && hasNumber;
        });
        assert('SIM VIP search "8888" yields 1 match (0988.888.888)', simSearch8888);

        // Test search "6868"
        if (searchInput) {
            await searchInput.click({ clickCount: 3 });
            await searchInput.press('Backspace');
            await searchInput.type('6868');
        }
        await new Promise(r => setTimeout(r, 400));

        const simSearch6868 = await page.evaluate(() => {
            const body = document.body.innerText;
            const countMatch = body.includes('Tìm thấy: 2 sim VIP phù hợp');
            const hasNum1 = body.includes('0968.68.68.68');
            const hasNum2 = body.includes('0903.68.68.68');
            return countMatch && hasNum1 && hasNum2;
        });
        assert('SIM VIP search "6868" yields 2 matches (0968.68.68.68 & 0903.68.68.68)', simSearch6868);

        // Clear search
        if (searchInput) {
            await searchInput.click({ clickCount: 3 });
            await searchInput.press('Backspace');
        }
        await new Promise(r => setTimeout(r, 300));

        // Test Carrier Filter: Viettel
        await page.evaluate(() => {
            const selects = Array.from(document.querySelectorAll('#sim-search-engine select'));
            const carrierSel = selects[0];
            if (carrierSel) {
                carrierSel.value = 'viettel';
                carrierSel.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
        await new Promise(r => setTimeout(r, 400));

        const viettelFilter = await page.evaluate(() => {
            const body = document.body.innerText;
            return body.includes('Tìm thấy: 4 sim VIP phù hợp');
        });
        assert('SIM VIP carrier filter "Viettel" returns 4 VIP cards', viettelFilter);

        // Test Carrier Filter: Vinaphone
        await page.evaluate(() => {
            const selects = Array.from(document.querySelectorAll('#sim-search-engine select'));
            const carrierSel = selects[0];
            carrierSel.value = 'vinaphone';
            carrierSel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await new Promise(r => setTimeout(r, 400));

        const vinaFilter = await page.evaluate(() => {
            const body = document.body.innerText;
            return body.includes('Tìm thấy: 2 sim VIP phù hợp');
        });
        assert('SIM VIP carrier filter "Vinaphone" returns 2 VIP cards', vinaFilter);

        // Reset carrier filter
        await page.evaluate(() => {
            const selects = Array.from(document.querySelectorAll('#sim-search-engine select'));
            const carrierSel = selects[0];
            carrierSel.value = 'all';
            carrierSel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await new Promise(r => setTimeout(r, 300));

        // Test Prefix Filter: 098
        await page.evaluate(() => {
            const selects = Array.from(document.querySelectorAll('#sim-search-engine select'));
            const prefixSel = selects[1];
            if (prefixSel) {
                prefixSel.value = '098';
                prefixSel.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
        await new Promise(r => setTimeout(r, 400));

        const prefixFilter = await page.evaluate(() => {
            const body = document.body.innerText;
            return body.includes('Tìm thấy: 2 sim VIP phù hợp');
        });
        assert('SIM VIP prefix filter "098" returns 2 vintage numbers', prefixFilter);

        // Reset prefix filter
        await page.evaluate(() => {
            const selects = Array.from(document.querySelectorAll('#sim-search-engine select'));
            const prefixSel = selects[1];
            prefixSel.value = 'all';
            prefixSel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        await new Promise(r => setTimeout(r, 300));

        // Test Installment Calculator
        // Click "Tính Trả Góp" on '0968.68.68.68' (680.000.000 đ)
        await page.evaluate(() => {
            const cards = Array.from(document.querySelectorAll('#sim-showcase [class*="rounded-2xl border"]'));
            const targetCard = cards.find(c => c.innerText.includes('0968.68.68.68'));
            if (targetCard) {
                const calcBtn = Array.from(targetCard.querySelectorAll('button')).find(b => b.textContent.includes('Tính Trả Góp'));
                if (calcBtn) calcBtn.click();
            }
        });
        await new Promise(r => setTimeout(r, 500));

        const simSelectedInCalc = await page.evaluate(() => {
            const calcSec = document.querySelector('#sim-installment');
            if (!calcSec) return false;
            const text = calcSec.innerText;
            return text.includes('0968.68.68.68') && text.includes('680.000.000 đ');
        });
        assert('SIM 0968.68.68.68 transferred to 0% Installment Estimator', simSelectedInCalc);

        // Select 20% prepay and 24 months
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#sim-installment button'));
            const p20 = buttons.find(b => b.textContent.trim() === '20%');
            const m24 = buttons.find(b => b.textContent.trim() === '24 tháng');
            if (p20) p20.click();
            if (m24) m24.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const installmentResult = await page.evaluate(() => {
            const text = document.querySelector('#sim-installment').innerText;
            // 680M * 20% = 136M; loan = 544M; 544M / 24 = 22.666.667 đ
            const hasPrepay = text.includes('136.000.000 đ');
            const hasLoan = text.includes('544.000.000 đ');
            const hasMonthly = text.includes('22.666.667 đ');
            return { hasPrepay, hasLoan, hasMonthly };
        });
        assert('SIM installment prepay (20% = 136M) verified', installmentResult.hasPrepay);
        assert('SIM installment loan (544M) verified', installmentResult.hasLoan);
        assert('SIM installment monthly (22.666.667 đ) verified', installmentResult.hasMonthly);

        // =====================================================================
        // TEST SUITE 4: MOLTEN SPORT VN (SPORTS BALLS)
        // =====================================================================
        console.log('\n>>> 4. TESTING SPORTS BALLS (website-ban-bong-the-thao)');
        await page.goto(`${BASE_URL}/mau-website/website-ban-bong-the-thao`, { waitUntil: 'networkidle2', timeout: 30000 });
        await openModalAndSwitchInteractive();

        const ballCheck = await page.evaluate(() => {
            const body = document.body.innerText;
            const hasBrand = body.includes('MOLTEN SPORT VN');
            const hasGeneric = body.includes('Gói Tiêu Chuẩn 3.900.000 đ');
            const hasBounceLab = body.includes('Ball Pressure & Rebound Bounce Simulator');
            return { hasBrand, hasGeneric, hasBounceLab };
        });

        assert('Sports Balls genuine brand displayed', ballCheck.hasBrand);
        assert('Sports Balls generic fallback NOT displayed', !ballCheck.hasGeneric);
        assert('Sports Balls bounce simulator displayed', ballCheck.hasBounceLab);

        // Test Default Football (0.8 Bar, 140cm, FIFA QUALITY PRO)
        const defaultBallTest = await page.evaluate(() => {
            const text = document.querySelector('#sport-pressure-lab').innerText;
            return text.includes('140 cm') && text.includes('FIFA QUALITY PRO');
        });
        assert('Sports Balls default football evaluation (140cm, FIFA QUALITY PRO)', defaultBallTest);

        // Test Slider Under-pressure (0.50 Bar) -> 88 cm & ÁP SUẤT QUÁ MỀM
        await page.evaluate(() => {
            const slider = document.querySelector('#sport-pressure-lab input[type="range"]');
            if (slider) {
                Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(slider, '0.5');
                slider.dispatchEvent(new Event('input', { bubbles: true }));
                slider.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
        await new Promise(r => setTimeout(r, 400));

        const underPressure = await page.evaluate(() => {
            const text = document.querySelector('#sport-pressure-lab').innerText;
            return text.includes('88 cm') && text.includes('ÁP SUẤT QUÁ MỀM');
        });
        assert('Sports Balls under-pressure warning (88cm, ÁP SUẤT QUÁ MỀM)', underPressure);

        // Test Slider Over-pressure (1.10 Bar) -> 193 cm & ÁP SUẤT QUÁ CĂNG
        await page.evaluate(() => {
            const slider = document.querySelector('#sport-pressure-lab input[type="range"]');
            if (slider) {
                Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set.call(slider, '1.1');
                slider.dispatchEvent(new Event('input', { bubbles: true }));
                slider.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
        await new Promise(r => setTimeout(r, 400));

        const overPressure = await page.evaluate(() => {
            const text = document.querySelector('#sport-pressure-lab').innerText;
            return text.includes('193 cm') && text.includes('ÁP SUẤT QUÁ CĂNG');
        });
        assert('Sports Balls over-pressure danger (193cm, ÁP SUẤT QUÁ CĂNG)', overPressure);

        // Switch Ball to "Bóng Rổ Số 7" (Basketball, standard 0.62 Bar -> 127 cm & FIBA APPROVED)
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#sport-pressure-lab button'));
            const bBtn = buttons.find(b => b.textContent.includes('Bóng Rổ Số 7'));
            if (bBtn) bBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const basketballEval = await page.evaluate(() => {
            const text = document.querySelector('#sport-pressure-lab').innerText;
            return text.includes('127 cm') && text.includes('FIBA APPROVED');
        });
        assert('Sports Balls basketball switch (0.62 Bar, 127cm, FIBA APPROVED)', basketballEval);

        // Switch Ball to "Bóng Chuyền Số 5" (Volleyball, standard 0.32 Bar -> 67 cm)
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#sport-pressure-lab button'));
            const vBtn = buttons.find(b => b.textContent.includes('Bóng Chuyền Số 5'));
            if (vBtn) vBtn.click();
        });
        await new Promise(r => setTimeout(r, 400));

        const volleyballEval = await page.evaluate(() => {
            const text = document.querySelector('#sport-pressure-lab').innerText;
            return text.includes('67 cm');
        });
        assert('Sports Balls volleyball switch (67cm)', volleyballEval);

        // Test Bounce Chamber simulation button and animation
        console.log('  Testing Bounce Chamber simulation animation...');
        const bounceBtnClicked = await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#sport-pressure-lab button'));
            const btn = buttons.find(b => b.textContent.includes('Thử Độ Nảy & Áp Suất'));
            if (btn) {
                btn.click();
                return true;
            }
            return false;
        });
        assert('Sports Balls clicked "Thử Độ Nảy & Áp Suất" button', bounceBtnClicked);

        // Check if bounce animation is active immediately
        await new Promise(r => setTimeout(r, 200));
        const isBouncing = await page.evaluate(() => {
            const ballEl = document.querySelector('#sport-pressure-lab .animate-bounce');
            const btn = Array.from(document.querySelectorAll('#sport-pressure-lab button')).find(b => b.textContent.includes('Đang Đo Độ Nảy'));
            return !!ballEl && !!btn;
        });
        assert('Sports Balls physics bounce animation & indicator active', isBouncing);

        // Wait for 800ms timer to finish
        await new Promise(r => setTimeout(r, 1000));
        const bounceFinished = await page.evaluate(() => {
            const btn = Array.from(document.querySelectorAll('#sport-pressure-lab button')).find(b => b.textContent.includes('Thử Độ Nảy & Áp Suất'));
            return !!btn;
        });
        assert('Sports Balls bounce simulation finished cleanly', bounceFinished);

        // Test ball catalog filter tabs: Football, Basketball, Volleyball
        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#sport-products button'));
            const fTab = buttons.find(b => b.textContent.trim().includes('Bóng Đá'));
            if (fTab) fTab.click();
        });
        await new Promise(r => setTimeout(r, 300));
        const footballCount = await page.evaluate(() => {
            const container = document.querySelector('#sport-products [class*="grid"]');
            return container ? container.children.length : 0;
        });
        assert('Sports Balls catalog filtered to 2 footballs', footballCount === 2, `Count: ${footballCount}`);

        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#sport-products button'));
            const bTab = buttons.find(b => b.textContent.trim().includes('Bóng Rổ'));
            if (bTab) bTab.click();
        });
        await new Promise(r => setTimeout(r, 300));
        const basketballCount = await page.evaluate(() => {
            const container = document.querySelector('#sport-products [class*="grid"]');
            return container ? container.children.length : 0;
        });
        assert('Sports Balls catalog filtered to 2 basketballs', basketballCount === 2, `Count: ${basketballCount}`);

        await page.evaluate(() => {
            const buttons = Array.from(document.querySelectorAll('#sport-products button'));
            const vTab = buttons.find(b => b.textContent.trim().includes('Bóng Chuyền'));
            if (vTab) vTab.click();
        });
        await new Promise(r => setTimeout(r, 300));
        const volleyballCount = await page.evaluate(() => {
            const container = document.querySelector('#sport-products [class*="grid"]');
            return container ? container.children.length : 0;
        });
        assert('Sports Balls catalog filtered to 2 volleyballs', volleyballCount === 2, `Count: ${volleyballCount}`);

    } catch (err) {
        console.error('Fatal execution error during Puppeteer tests:', err);
        failed++;
    } finally {
        await browser.close();
    }

    console.log('\n========================================================================');
    console.log(`PUPPETEER TEST SUMMARY: PASSED: ${passed} | FAILED: ${failed} | ERRORS: ${errors.length}`);
    if (errors.length > 0) {
        console.log('Errors caught during run:');
        errors.forEach(e => console.log(' - ' + e));
    }
    console.log('========================================================================');

    if (failed > 0 || errors.length > 0) {
        process.exit(1);
    } else {
        process.exit(0);
    }
}

runEmpiricalM3Verification();
