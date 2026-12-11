import puppeteer from 'puppeteer';

async function diagnoseInteractions() {
    const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    console.log('=== Diagnosing Fashion Size Advisor ===');
    await page.goto('http://localhost:3020/mau-website/website-thoi-trang-nu', { waitUntil: 'networkidle2' });
    // Open modal & interactive
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 600));

    // Check Fashion slider with native value setter
    const fashionRes = await page.evaluate(() => {
        const advisor = document.querySelector('#fashion-size-advisor');
        const beforeText = advisor ? advisor.innerText : 'null';
        const inputs = Array.from(document.querySelectorAll('#fashion-size-advisor input[type="range"]'));
        if (inputs.length < 2) return { error: 'sliders not found', count: inputs.length };

        // Set value via native value setter
        const setRangeValue = (input, val) => {
            const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
            nativeInputValueSetter.call(input, val);
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        };

        setRangeValue(inputs[0], 172); // Height
        setRangeValue(inputs[1], 65);  // Weight

        return {
            beforeText: beforeText.slice(0, 100),
            slider0Val: inputs[0].value,
            slider1Val: inputs[1].value
        };
    });
    console.log('Fashion Slider Step 1:', fashionRes);
    await new Promise(r => setTimeout(r, 600));

    const fashionAfter = await page.evaluate(() => {
        const advisor = document.querySelector('#fashion-size-advisor');
        return advisor ? advisor.innerText : 'null';
    });
    console.log('Fashion Advisor After:', fashionAfter);

    console.log('\n=== Diagnosing SIM Live Search ===');
    await page.goto('http://localhost:3020/mau-website/website-sim-so-dep', { waitUntil: 'networkidle2' });
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('XEM DEMO'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 600));
    await page.evaluate(() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('Web Tương Tác'));
        if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 600));

    const simSearchRes = await page.evaluate(() => {
        const input = document.querySelector('#sim-search-engine input[type="text"]');
        if (!input) return 'search input not found';

        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        nativeInputValueSetter.call(input, '8888');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));

        return { inputVal: input.value };
    });
    console.log('SIM Search input set:', simSearchRes);
    await new Promise(r => setTimeout(r, 600));

    const simCountAfter = await page.evaluate(() => {
        const cards = document.querySelectorAll('#sim-showcase .grid > div');
        const text = document.querySelector('#sim-search-engine')?.innerText || '';
        return {
            cardCount: cards.length,
            searchEngineText: text
        };
    });
    console.log('SIM Count After 8888:', simCountAfter);

    await browser.close();
}

diagnoseInteractions();
