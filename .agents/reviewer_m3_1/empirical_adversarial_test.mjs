// Adversarial stress-test script for Milestone 3 fallback simulators
import assert from 'node:assert';

console.log('=== RUNNING EMPIRICAL ADVERSARIAL STRESS-TESTS ===\n');

// -----------------------------------------------------------------------------
// 1. MAISON DE ROSE: Smart Size Advisor
// -----------------------------------------------------------------------------
console.log('--- 1. Testing Smart Size Advisor (Maison De Rose) ---');
const getRecommendedSize = (h, w) => {
    if (w <= 47 && h <= 158) {
        return {
            size: 'S',
            note: 'Vòng eo 60–64cm. Tôn dáng thanh thoát, chuẩn phom ôm nhẹ quý phái.',
            tag: 'Phù hợp người mảnh mai'
        };
    } else if (w <= 54 && h <= 165) {
        return {
            size: 'M',
            note: 'Vòng eo 65–70cm. Vừa vặn thoải mái, tôn chuẩn tỉ lệ vàng vòng 2 và vòng 3.',
            tag: 'Phom chuẩn Á Đông'
        };
    } else if (w <= 62 && h <= 170) {
        return {
            size: 'L',
            note: 'Vòng eo 71–76cm. Phom che khuyết điểm bụng dưới, thoải mái cử động cả ngày.',
            tag: 'Thoải mái & Thanh lịch'
        };
    } else {
        return {
            size: 'XL',
            note: 'Vòng eo 77–84cm. Phom suông đứng tạo cảm giác cao ráo, sang trọng và quý phái.',
            tag: 'Phom dáng che khuyết điểm'
        };
    }
};

const sizeTestCases = [
    { h: 150, w: 42, expected: 'S' },
    { h: 158, w: 47, expected: 'S' },
    { h: 159, w: 47, expected: 'M' },
    { h: 158, w: 48, expected: 'M' },
    { h: 165, w: 54, expected: 'M' },
    { h: 166, w: 54, expected: 'L' },
    { h: 165, w: 55, expected: 'L' },
    { h: 170, w: 62, expected: 'L' },
    { h: 171, w: 62, expected: 'XL' },
    { h: 170, w: 63, expected: 'XL' },
    { h: 175, w: 68, expected: 'XL' },
];

for (const tc of sizeTestCases) {
    const res = getRecommendedSize(tc.h, tc.w);
    assert.strictEqual(res.size, tc.expected, `Size mismatch at h=${tc.h}, w=${tc.w}`);
    assert(res.note && res.note.length > 0, `Empty note at h=${tc.h}, w=${tc.w}`);
    assert(res.tag && res.tag.length > 0, `Empty tag at h=${tc.h}, w=${tc.w}`);
}
console.log(`✓ Smart Size Advisor passed all ${sizeTestCases.length} boundary stress-test cases.\n`);

// -----------------------------------------------------------------------------
// 2. AURUM HAUTE JOAILLERIE: GIA 4Cs Valuation Lab
// -----------------------------------------------------------------------------
console.log('--- 2. Testing GIA 4Cs Valuation Lab (Aurum Haute Joaillerie) ---');
const getGiaEstimate = (carat, color, clarity) => {
    const caratBase = {
        '0.5': 35000000,
        '1.0': 95000000,
        '1.5': 195000000,
        '2.0': 380000000
    };
    const colorMult = {
        'D': 1.15,
        'E': 1.08,
        'F': 1.00
    };
    const clarityMult = {
        'VVS1': 1.20,
        'VS1': 1.10,
        'SI1': 1.00
    };

    const base = caratBase[carat] || 95000000;
    const cM = colorMult[color] || 1.15;
    const clM = clarityMult[clarity] || 1.20;
    return Math.round((base * cM * clM) / 100000) * 100000;
};

const carats = ['0.5', '1.0', '1.5', '2.0'];
const colors = ['D', 'E', 'F'];
const clarities = ['VVS1', 'VS1', 'SI1'];

let giaCombosTested = 0;
const giaCodes = new Set();

for (const c of carats) {
    for (const col of colors) {
        for (const cl of clarities) {
            const price = getGiaEstimate(c, col, cl);
            assert(price > 0 && !isNaN(price), `Invalid price for ${c}CT ${col} ${cl}`);
            assert.strictEqual(price % 100000, 0, `Price not rounded to 100k: ${price}`);

            const code = `GIA #2489${c.replace('.', '')}${cl.length}${col.charCodeAt(0)}`;
            assert(code.startsWith('GIA #2489'), `Malformed GIA code: ${code}`);
            giaCodes.add(code);
            giaCombosTested++;
        }
    }
}

// Check monotonicity across carats holding color/clarity fixed
for (const col of colors) {
    for (const cl of clarities) {
        const p05 = getGiaEstimate('0.5', col, cl);
        const p10 = getGiaEstimate('1.0', col, cl);
        const p15 = getGiaEstimate('1.5', col, cl);
        const p20 = getGiaEstimate('2.0', col, cl);
        assert(p05 < p10 && p10 < p15 && p15 < p20, `Monotonicity violation in carat: ${p05} < ${p10} < ${p15} < ${p20}`);
    }
}

// Check monotonicity across colors holding carat/clarity fixed
for (const c of carats) {
    for (const cl of clarities) {
        const pD = getGiaEstimate(c, 'D', cl);
        const pE = getGiaEstimate(c, 'E', cl);
        const pF = getGiaEstimate(c, 'F', cl);
        assert(pD > pE && pE > pF, `Monotonicity violation in color: ${pD} > ${pE} > ${pF}`);
    }
}

console.log(`✓ GIA 4Cs Valuation Lab passed all ${giaCombosTested} combinations & strict monotonicity checks.\n`);

// -----------------------------------------------------------------------------
// 3. NEMARK SIM VIP: Search, Filtering & 0% Installment
// -----------------------------------------------------------------------------
console.log('--- 3. Testing Central Live Search & 0% Installment (Nemark SIM VIP) ---');
const rawSimList = [
    {
        number: '0988.888.888',
        cleanNumber: '0988888888',
        carrier: 'Viettel',
        prefix: '098',
        type: 'luc-quy',
        typeLabel: 'Bát Quý 8 Đỉnh Cao Vượng Khí',
        sum: 72,
        price: 1850000000,
        destiny: 'Mệnh Thổ / Kim',
        tag: 'ULTRA-RARE',
        status: 'SẴN SÀNG SANG TÊN'
    },
    {
        number: '091.888.9999',
        cleanNumber: '0918889999',
        carrier: 'Vinaphone',
        prefix: '091',
        type: 'tu-quy',
        typeLabel: 'Tứ Quý 9 Phát Cửu Doanh Nhân',
        sum: 68,
        price: 450000000,
        destiny: 'Mệnh Hỏa / Mộc',
        tag: 'ULTRA-RARE',
        status: 'GIAO TẬN NƠI 24H'
    },
    {
        number: '0968.68.68.68',
        cleanNumber: '0968686868',
        carrier: 'Viettel',
        prefix: '096',
        type: 'loc-phat',
        typeLabel: 'Tứ Phát Lộc Song Hành Đại Cát',
        sum: 64,
        price: 680000000,
        destiny: 'Mệnh Kim / Thủy',
        tag: 'ULTRA-RARE',
        status: 'CHÍNH CHỦ 100%'
    },
    {
        number: '0909.999.888',
        cleanNumber: '0909999888',
        carrier: 'Mobifone',
        prefix: '090',
        type: 'tam-hoa',
        typeLabel: 'Tam Hoa Kép Phú Quý Vinh Hoa',
        sum: 60,
        price: 280000000,
        destiny: 'Mệnh Thủy / Kim',
        tag: 'EXCLUSIVE',
        status: 'ĐÃ KIỂM ĐỊNH'
    },
    {
        number: '0989.79.79.79',
        cleanNumber: '0989797979',
        carrier: 'Viettel',
        prefix: '098',
        type: 'than-tai',
        typeLabel: 'Thần Tài Đại Lộc Kinh Doanh',
        sum: 70,
        price: 295000000,
        destiny: 'Mệnh Thổ / Hỏa',
        tag: 'FORTUNE',
        status: 'CÓ SẴN'
    },
    {
        number: '0903.68.68.68',
        cleanNumber: '0903686868',
        carrier: 'Mobifone',
        prefix: '090',
        type: 'loc-phat',
        typeLabel: 'Lộc Phát Doanh Nhân Đỉnh Cao',
        sum: 58,
        price: 320000000,
        destiny: 'Mệnh Thổ / Kim',
        tag: 'HOT VIP',
        status: 'CÓ SẴN'
    },
    {
        number: '0918.666.888',
        cleanNumber: '0918666888',
        carrier: 'Vinaphone',
        prefix: '091',
        type: 'tam-hoa',
        typeLabel: 'Tam Hoa Phát Lộc Vững Bền',
        sum: 62,
        price: 195000000,
        destiny: 'Mệnh Kim / Thủy',
        tag: 'POPULAR',
        status: 'CÓ SẴN'
    },
    {
        number: '0977.88.99.00',
        cleanNumber: '0977889900',
        carrier: 'Viettel',
        prefix: '097',
        type: 'tien-don',
        typeLabel: 'Sảnh Tiến Doanh Nhân Đại Cát',
        sum: 58,
        price: 145000000,
        destiny: 'Mệnh Mộc / Hỏa',
        tag: 'VIP ASSET',
        status: 'CÓ SẴN'
    }
];

const filterSims = (simSearch, simCarrier, simPrefix, simType) => {
    return rawSimList.filter(sim => {
        if (simSearch.trim()) {
            const term = simSearch.trim().replace(/[^0-9]/g, '');
            if (term && !sim.cleanNumber.includes(term)) return false;
            if (!term && !sim.number.toLowerCase().includes(simSearch.trim().toLowerCase())) return false;
        }
        if (simCarrier !== 'all' && sim.carrier.toLowerCase() !== simCarrier.toLowerCase()) return false;
        if (simPrefix !== 'all' && !sim.cleanNumber.startsWith(simPrefix)) return false;
        if (simType !== 'all') {
            if (simType === 'menh-kim' && !sim.destiny.includes('Kim')) return false;
            if (simType === 'menh-tho' && !sim.destiny.includes('Thổ')) return false;
            if (simType === 'menh-thuy' && !sim.destiny.includes('Thủy')) return false;
            if (['luc-quy', 'tu-quy', 'loc-phat', 'than-tai'].includes(simType) && sim.type !== simType) return false;
        }
        return true;
    });
};

// Search tests
assert.strictEqual(filterSims('8888', 'all', 'all', 'all').length, 1);
assert.strictEqual(filterSims('6868', 'all', 'all', 'all').length, 2);
assert.strictEqual(filterSims('7979', 'all', 'all', 'all').length, 1);
assert.strictEqual(filterSims('', 'viettel', 'all', 'all').length, 4);
assert.strictEqual(filterSims('', 'vinaphone', 'all', 'all').length, 2);
assert.strictEqual(filterSims('', 'mobifone', 'all', 'all').length, 2);
assert.strictEqual(filterSims('', 'all', '098', 'all').length, 2);
assert.strictEqual(filterSims('', 'all', 'all', 'menh-kim').length, 5);

// Installment tests
const prepayPercents = [20, 30, 50];
const monthsList = [6, 12, 24, 36];

for (const sim of rawSimList) {
    for (const pct of prepayPercents) {
        for (const m of monthsList) {
            const prepay = Math.round((sim.price * pct) / 100);
            const loan = sim.price - prepay;
            const monthly = Math.round(loan / m);

            assert(prepay > 0, 'Prepay should be positive');
            assert(loan > 0, 'Loan should be positive');
            assert(monthly > 0, 'Monthly installment should be positive');
            assert.strictEqual(prepay + loan, sim.price, 'Prepay + Loan != Price');
            assert(Math.abs(monthly * m - loan) < m, 'Rounding delta too large');
        }
    }
}
console.log(`✓ SIM VIP search, carrier/prefix/feng-shui filters & 0% installment passed all checks.\n`);

// -----------------------------------------------------------------------------
// 4. MOLTEN SPORT VN: Ball Pressure & Rebound Bounce Simulator
// -----------------------------------------------------------------------------
console.log('--- 4. Testing Ball Pressure & Rebound Bounce Simulator (Molten Sport VN) ---');
const calculateBounce = (cat, p) => {
    let height = 0;
    let status = '';
    let type = 'success';

    if (cat === 'football') {
        height = Math.round(p * 175);
        if (p < 0.68) {
            status = `⚠️ ÁP SUẤT QUÁ MỀM (${height}cm)`;
            type = 'warning';
        } else if (p <= 0.92) {
            status = `✅ ĐẠT TIÊU CHUẨN FIFA QUALITY PRO (${height}cm)`;
            type = 'success';
        } else {
            status = `⚠️ ÁP SUẤT QUÁ CĂNG (${height}cm)`;
            type = 'danger';
        }
    } else if (cat === 'basketball') {
        height = Math.round(p * 205);
        if (p < 0.55) {
            status = `⚠️ ÁP SUẤT QUÁ MỀM (${height}cm)`;
            type = 'warning';
        } else if (p <= 0.72) {
            status = `✅ ĐẠT TIÊU CHUẨN FIBA APPROVED (${height}cm)`;
            type = 'success';
        } else {
            status = `⚠️ ÁP SUẤT QUÁ CĂNG (${height}cm)`;
            type = 'danger';
        }
    } else {
        height = Math.round(p * 210);
        if (p < 0.58) {
            status = `⚠️ ÁP SUẤT QUÁ MỀM (${height}cm)`;
            type = 'warning';
        } else if (p <= 0.80) {
            status = `✅ ĐẠT TIÊU CHUẨN FIVB / OLYMPIC (${height}cm)`;
            type = 'success';
        } else {
            status = `⚠️ ÁP SUẤT QUÁ CĂNG (${height}cm)`;
            type = 'danger';
        }
    }

    return { height, status, type };
};

const sports = ['football', 'basketball', 'volleyball'];
for (const sp of sports) {
    for (let p = 0.4; p <= 1.2; p += 0.02) {
        const res = calculateBounce(sp, p);
        assert(res.height > 0, `Height must be > 0: ${res.height}`);
        assert(['success', 'warning', 'danger'].includes(res.type), `Invalid type: ${res.type}`);
        assert(res.status.length > 0, 'Status must not be empty');
    }
}

// Verify nominal values
assert.strictEqual(calculateBounce('football', 0.8).type, 'success');
assert.strictEqual(calculateBounce('football', 0.5).type, 'warning');
assert.strictEqual(calculateBounce('football', 1.1).type, 'danger');

assert.strictEqual(calculateBounce('basketball', 0.62).type, 'success');
assert.strictEqual(calculateBounce('basketball', 0.45).type, 'warning');
assert.strictEqual(calculateBounce('basketball', 1.0).type, 'danger');

assert.strictEqual(calculateBounce('volleyball', 0.7).type, 'success');
assert.strictEqual(calculateBounce('volleyball', 0.45).type, 'warning');
assert.strictEqual(calculateBounce('volleyball', 0.95).type, 'danger');

console.log(`✓ Molten Sports Ball Pressure & Bounce passed all range sweeps and standards checks.\n`);

console.log('=== ALL ADVERSARIAL STRESS-TESTS PASSED (0 ERRORS) ===');
