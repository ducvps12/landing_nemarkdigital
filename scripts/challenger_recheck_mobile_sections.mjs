import puppeteer from 'puppeteer';

const BASE_URL = 'http://localhost:3020';

async function runMobileRecheck() {
    console.log('========================================================================');
    console.log('  CHALLENGER RECHECK: MOBILE RESPONSIVENESS & ZERO OVERFLOW VERIFICATION');
    console.log('========================================================================\n');

    const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('console', msg => {
        if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto(`${BASE_URL}/mau-website/website-tieng-han-topik`, { waitUntil: 'networkidle2' });

    // Open DevicePreviewModal
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO') || b.textContent.includes('Xem Demo'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 1000));

    // Switch to interactive mode
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 1000));

    // Switch to Mobile
    await page.evaluate(() => {
        const btn = document.querySelector('button[title="Màn hình iPhone / Mobile"]');
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 1000));

    console.log('--- 1. Section-by-Section Overflow Audit on Mobile Simulator ---');
    const sectionsAudit = await page.evaluate(() => {
        const sectionIds = ['kr-hero', 'kr-courses', 'kr-topik', 'kr-quiz', 'kr-schedule', 'kr-duhoc'];
        const results = {};

        for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (el) {
                results[id] = {
                    clientWidth: el.clientWidth,
                    scrollWidth: el.scrollWidth,
                    overflow: el.scrollWidth > el.clientWidth,
                    diff: el.scrollWidth - el.clientWidth
                };
            } else {
                results[id] = { error: 'NOT_FOUND' };
            }
        }

        // Check footer inside simulator
        const footer = document.querySelector('#kr-duhoc + footer') || document.querySelector('footer');
        if (footer) {
            results['footer'] = {
                clientWidth: footer.clientWidth,
                scrollWidth: footer.scrollWidth,
                overflow: footer.scrollWidth > footer.clientWidth,
                diff: footer.scrollWidth - footer.clientWidth
            };
        }

        return results;
    });

    console.log(JSON.stringify(sectionsAudit, null, 2));

    let allSectionsNoOverflow = true;
    for (const [sec, data] of Object.entries(sectionsAudit)) {
        if (data.overflow) {
            console.error(`  [FAIL] Section #${sec} has horizontal overflow: +${data.diff}px (scrollWidth: ${data.scrollWidth}, clientWidth: ${data.clientWidth})`);
            allSectionsNoOverflow = false;
        } else {
            console.log(`  [PASS] Section #${sec} zero horizontal overflow (clientWidth: ${data.clientWidth}, scrollWidth: ${data.scrollWidth})`);
        }
    }

    console.log('\n--- 2. Hero Section Layout Audit on Mobile Simulator ---');
    const heroDetails = await page.evaluate(() => {
        const hero = document.getElementById('kr-hero');
        const heroGrid = hero.querySelector('.grid');
        const leftCol = heroGrid.children[0];
        const rightCol = heroGrid.children[1];
        const badge = hero.querySelector('.inline-flex');

        const rectGrid = heroGrid.getBoundingClientRect();
        const rectL = leftCol.getBoundingClientRect();
        const rectR = rightCol.getBoundingClientRect();
        const rectBadge = badge.getBoundingClientRect();

        return {
            gridWidth: rectGrid.width,
            gridScrollWidth: heroGrid.scrollWidth,
            leftColWidth: rectL.width,
            leftColTop: rectL.top,
            leftColLeft: rectL.left,
            rightColWidth: rectR.width,
            rightColTop: rectR.top,
            rightColLeft: rectR.left,
            badgeWidth: rectBadge.width,
            badgeScrollWidth: badge.scrollWidth,
            isStackedVertically: rectR.top >= rectL.bottom - 5,
            isFullWidth: Math.abs(rectL.width - rectGrid.width) < 5 && Math.abs(rectR.width - rectGrid.width) < 5
        };
    });

    console.log(JSON.stringify(heroDetails, null, 2));
    console.log(`  [${heroDetails.isStackedVertically ? 'PASS' : 'FAIL'}] Hero columns stacked vertically (Left col top: ${heroDetails.leftColTop}, Right col top: ${heroDetails.rightColTop})`);
    console.log(`  [${heroDetails.isFullWidth ? 'PASS' : 'FAIL'}] Hero columns take full width (Grid: ${heroDetails.gridWidth}px, Left: ${heroDetails.leftColWidth}px, Right: ${heroDetails.rightColWidth}px)`);

    console.log('\n--- 3. TOPIK Section Layout Audit on Mobile Simulator ---');
    const topikDetails = await page.evaluate(() => {
        const topik = document.getElementById('kr-topik');
        const grid = topik.querySelector('.grid');
        const cols = window.getComputedStyle(grid).gridTemplateColumns.split(' ').length;
        return {
            gridWidth: grid.clientWidth,
            gridScrollWidth: grid.scrollWidth,
            columnCount: cols
        };
    });
    console.log(JSON.stringify(topikDetails, null, 2));
    console.log(`  [${topikDetails.columnCount === 1 ? 'PASS' : 'FAIL'}] TOPIK section is single column on mobile (Columns: ${topikDetails.columnCount})`);

    console.log('\n--- 4. Du Học Section Layout Audit on Mobile Simulator ---');
    const duhocDetails = await page.evaluate(() => {
        const duhoc = document.getElementById('kr-duhoc');
        const flexContainer = duhoc.children[0];
        const flexDir = window.getComputedStyle(flexContainer).flexDirection;
        return {
            clientWidth: duhoc.clientWidth,
            scrollWidth: duhoc.scrollWidth,
            flexDirection: flexDir
        };
    });
    console.log(JSON.stringify(duhocDetails, null, 2));
    console.log(`  [${duhocDetails.flexDirection === 'column' ? 'PASS' : 'FAIL'}] Du Học section is column layout on mobile (flexDirection: ${duhocDetails.flexDirection})`);

    console.log('\n--- 5. Footer Layout Audit on Mobile Simulator ---');
    const footerDetails = await page.evaluate(() => {
        const footer = document.querySelector('#kr-duhoc + footer') || document.querySelector('footer');
        const grid = footer.querySelector('.grid');
        const cols = window.getComputedStyle(grid).gridTemplateColumns.split(' ').length;
        return {
            clientWidth: footer.clientWidth,
            scrollWidth: footer.scrollWidth,
            columnCount: cols
        };
    });
    console.log(JSON.stringify(footerDetails, null, 2));
    console.log(`  [${footerDetails.columnCount === 1 ? 'PASS' : 'FAIL'}] Footer is single column on mobile (Columns: ${footerDetails.columnCount})`);

    console.log('\n--- 6. Topbar & Header Mobile Display Audit ---');
    const topbarDetails = await page.evaluate(() => {
        const topbar = document.querySelector('#kr-hero').parentElement.children[1] || document.querySelector('.bg-\\[\\#080E1A\\]');
        const fullText = topbar ? topbar.innerText : '';
        const hasSlogan = fullText.includes('GIÁO TRÌNH SNU');
        const hasBranches = fullText.includes('Seoul (Gangnam)');
        return {
            topbarText: fullText,
            sloganHidden: !hasSlogan,
            branchesHidden: !hasBranches
        };
    });
    console.log(JSON.stringify(topbarDetails, null, 2));
    console.log(`  [${topbarDetails.sloganHidden ? 'PASS' : 'FAIL'}] Topbar long slogan hidden on mobile: ${topbarDetails.sloganHidden}`);
    console.log(`  [${topbarDetails.branchesHidden ? 'PASS' : 'FAIL'}] Topbar branches hidden on mobile: ${topbarDetails.branchesHidden}`);

    console.log('\n--- 7. Tablet Mode Audit ---');
    await page.evaluate(() => {
        const btn = document.querySelector('button[title="Màn hình Tablet / iPad"]');
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    const tabletAudit = await page.evaluate(() => {
        const sections = ['kr-hero', 'kr-courses', 'kr-topik', 'kr-quiz', 'kr-schedule', 'kr-duhoc'];
        const res = {};
        for (const id of sections) {
            const el = document.getElementById(id);
            if (el) {
                res[id] = {
                    clientWidth: el.clientWidth,
                    scrollWidth: el.scrollWidth,
                    overflow: el.scrollWidth > el.clientWidth
                };
            }
        }
        return res;
    });
    console.log(JSON.stringify(tabletAudit, null, 2));

    console.log('\n--- 8. Desktop Mode Audit ---');
    await page.evaluate(() => {
        const btn = document.querySelector('button[title="Màn hình PC / Desktop"]');
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    const desktopAudit = await page.evaluate(() => {
        const sections = ['kr-hero', 'kr-courses', 'kr-topik', 'kr-quiz', 'kr-schedule', 'kr-duhoc'];
        const res = {};
        for (const id of sections) {
            const el = document.getElementById(id);
            if (el) {
                res[id] = {
                    clientWidth: el.clientWidth,
                    scrollWidth: el.scrollWidth,
                    overflow: el.scrollWidth > el.clientWidth
                };
            }
        }
        return res;
    });
    console.log(JSON.stringify(desktopAudit, null, 2));

    console.log('\n========================================================================');
    console.log(`ERRORS ENCOUNTERED: ${errors.length}`);
    console.log('========================================================================');

    await browser.close();
}

runMobileRecheck();
