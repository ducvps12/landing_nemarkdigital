// scripts/test_m3_computational_engines.mjs
// Rigorous Stress Test Harness for M3 Computational Engines

let passed = 0;
let failed = 0;

function assert(name, condition, details = '') {
    if (condition) {
        console.log(`[PASS] ${name}${details ? ' :: ' + details : ''}`);
        passed++;
    } else {
        console.error(`[FAIL] ${name}${details ? ' :: ' + details : ''}`);
        failed++;
    }
}

console.log("=========================================================================");
console.log("  SUITE 1: WOMEN'S FASHION SMART SIZE & SILHOUETTE ADVISOR ALGORITHM    ");
console.log("=========================================================================");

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

// Test boundary inputs
assert("Fashion Size S: min bounds (150, 42)", getRecommendedSize(150, 42).size === 'S');
assert("Fashion Size S: exact upper threshold (158, 47)", getRecommendedSize(158, 47).size === 'S');
assert("Fashion Size M: height exceeds S (159, 45)", getRecommendedSize(159, 45).size === 'M');
assert("Fashion Size M: weight exceeds S (155, 48)", getRecommendedSize(155, 48).size === 'M');
assert("Fashion Size M: exact upper threshold (165, 54)", getRecommendedSize(165, 54).size === 'M');
assert("Fashion Size L: height exceeds M (166, 52)", getRecommendedSize(166, 52).size === 'L');
assert("Fashion Size L: weight exceeds M (160, 55)", getRecommendedSize(160, 55).size === 'L');
assert("Fashion Size L: exact upper threshold (170, 62)", getRecommendedSize(170, 62).size === 'L');
assert("Fashion Size XL: height exceeds L (171, 60)", getRecommendedSize(171, 60).size === 'XL');
assert("Fashion Size XL: weight exceeds L (168, 63)", getRecommendedSize(168, 63).size === 'XL');
assert("Fashion Size XL: max bounds (175, 68)", getRecommendedSize(175, 68).size === 'XL');

console.log("\n=========================================================================");
console.log("  SUITE 2: LUXURY JEWELRY GIA 4Cs VALUATION & LASER INSCRIPTION LOGIC   ");
console.log("=========================================================================");

const getGiaEstimate = (carat, clarity, color) => {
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

const getGiaCode = (carat, clarity, color) => {
    return `GIA #2489${carat.replace('.', '')}${clarity.length}${color.charCodeAt(0)}`;
};

assert("Jewelry Default (1.0 CT, VVS1, D)", getGiaEstimate('1.0', 'VVS1', 'D') === 131100000, `Result: ${getGiaEstimate('1.0', 'VVS1', 'D')}`);
assert("Jewelry Min Tier (0.5 CT, SI1, F)", getGiaEstimate('0.5', 'SI1', 'F') === 35000000, `Result: ${getGiaEstimate('0.5', 'SI1', 'F')}`);
assert("Jewelry Max Tier (2.0 CT, VVS1, D)", getGiaEstimate('2.0', 'VVS1', 'D') === 524400000, `Result: ${getGiaEstimate('2.0', 'VVS1', 'D')}`);
assert("Jewelry Mid Tier (1.5 CT, VS1, E)", getGiaEstimate('1.5', 'VS1', 'E') === 231700000, `Result: ${getGiaEstimate('1.5', 'VS1', 'E')}`);
assert("Jewelry GIA code generation format", getGiaCode('1.0', 'VVS1', 'D') === 'GIA #248910468', `Code: ${getGiaCode('1.0', 'VVS1', 'D')}`);
assert("Jewelry GIA code for 0.5 CT, VS1, E", getGiaCode('0.5', 'VS1', 'E') === 'GIA #248905369', `Code: ${getGiaCode('0.5', 'VS1', 'E')}`);

console.log("\n=========================================================================");
console.log("  SUITE 3: SIM VIP REGEX DIGIT SEARCH, MULTI-FILTER & INSTALLMENT ENGINE ");
console.log("=========================================================================");

const rawSimList = [
    { number: '0988.888.888', cleanNumber: '0988888888', carrier: 'Viettel', prefix: '098', type: 'luc-quy', destiny: 'Mệnh Thổ / Kim', price: 1850000000 },
    { number: '091.888.9999', cleanNumber: '0918889999', carrier: 'Vinaphone', prefix: '091', type: 'tu-quy', destiny: 'Mệnh Hỏa / Mộc', price: 450000000 },
    { number: '0968.68.68.68', cleanNumber: '0968686868', carrier: 'Viettel', prefix: '096', type: 'loc-phat', destiny: 'Mệnh Kim / Thủy', price: 680000000 },
    { number: '0909.999.888', cleanNumber: '0909999888', carrier: 'Mobifone', prefix: '090', type: 'tam-hoa', destiny: 'Mệnh Thủy / Kim', price: 280000000 },
    { number: '0989.79.79.79', cleanNumber: '0989797979', carrier: 'Viettel', prefix: '098', type: 'than-tai', destiny: 'Mệnh Thổ / Hỏa', price: 295000000 },
    { number: '0903.68.68.68', cleanNumber: '0903686868', carrier: 'Mobifone', prefix: '090', type: 'loc-phat', destiny: 'Mệnh Thổ / Kim', price: 320000000 },
    { number: '0918.666.888', cleanNumber: '0918666888', carrier: 'Vinaphone', prefix: '091', type: 'tam-hoa', destiny: 'Mệnh Kim / Thủy', price: 195000000 },
    { number: '0977.88.99.00', cleanNumber: '0977889900', carrier: 'Viettel', prefix: '097', type: 'tien-don', destiny: 'Mệnh Mộc / Hỏa', price: 145000000 }
];

const filterSims = (search, carrier, prefix, type) => {
    return rawSimList.filter(sim => {
        if (search.trim()) {
            const term = search.trim().replace(/[^0-9]/g, '');
            if (term && !sim.cleanNumber.includes(term)) return false;
            if (!term && !sim.number.toLowerCase().includes(search.trim().toLowerCase())) return false;
        }
        if (carrier !== 'all' && sim.carrier.toLowerCase() !== carrier.toLowerCase()) return false;
        if (prefix !== 'all' && !sim.cleanNumber.startsWith(prefix)) return false;
        if (type !== 'all') {
            if (type === 'menh-kim' && !sim.destiny.includes('Kim')) return false;
            if (type === 'menh-tho' && !sim.destiny.includes('Thổ')) return false;
            if (type === 'menh-thuy' && !sim.destiny.includes('Thủy')) return false;
            if (['luc-quy', 'tu-quy', 'loc-phat', 'than-tai'].includes(type) && sim.type !== type) return false;
        }
        return true;
    });
};

assert("SIM Search: digit matching '8888'", filterSims('8888', 'all', 'all', 'all').length === 1 && filterSims('8888', 'all', 'all', 'all')[0].cleanNumber === '0988888888');
assert("SIM Search: formatted input '68.68'", filterSims('68.68', 'all', 'all', 'all').length === 2);
assert("SIM Carrier: Viettel only", filterSims('', 'viettel', 'all', 'all').every(s => s.carrier === 'Viettel') && filterSims('', 'viettel', 'all', 'all').length === 4);
assert("SIM Carrier: Vinaphone only", filterSims('', 'vinaphone', 'all', 'all').every(s => s.carrier === 'Vinaphone') && filterSims('', 'vinaphone', 'all', 'all').length === 2);
assert("SIM Carrier: Mobifone only", filterSims('', 'mobifone', 'all', 'all').every(s => s.carrier === 'Mobifone') && filterSims('', 'mobifone', 'all', 'all').length === 2);
assert("SIM Prefix: 098 only", filterSims('', 'all', '098', 'all').every(s => s.cleanNumber.startsWith('098')) && filterSims('', 'all', '098', 'all').length === 2);
assert("SIM Feng-Shui: Mệnh Kim", filterSims('', 'all', 'all', 'menh-kim').every(s => s.destiny.includes('Kim')) && filterSims('', 'all', 'all', 'menh-kim').length === 5);
assert("SIM Type: loc-phat", filterSims('', 'all', 'all', 'loc-phat').every(s => s.type === 'loc-phat') && filterSims('', 'all', 'all', 'loc-phat').length === 2);

// Installment math
const calcInstallment = (price, prepayPct, months) => {
    const prepay = Math.round((price * prepayPct) / 100);
    const loan = price - prepay;
    const monthly = Math.round(loan / months);
    return { prepay, loan, monthly };
};

const inst1 = calcInstallment(450000000, 30, 12);
assert("Installment Default: 450M, 30%, 12 mos -> prepay 135M", inst1.prepay === 135000000);
assert("Installment Default: 450M, 30%, 12 mos -> loan 315M", inst1.loan === 315000000);
assert("Installment Default: 450M, 30%, 12 mos -> monthly 26.25M", inst1.monthly === 26250000);

const inst2 = calcInstallment(1850000000, 50, 36);
assert("Installment Edge: 1.85B, 50%, 36 mos -> prepay 925M", inst2.prepay === 925000000);
assert("Installment Edge: 1.85B, 50%, 36 mos -> loan 925M", inst2.loan === 925000000);
assert("Installment Edge: 1.85B, 50%, 36 mos -> monthly 25694444", inst2.monthly === 25694444);

console.log("\n=========================================================================");
console.log("  SUITE 4: SPORTS BALLS BOUNCE PHYSICS & REBOUND EVALUATION HARNESS     ");
console.log("=========================================================================");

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

// Football tests
assert("Football Standard: 0.8 bar -> 140cm & FIFA QUALITY PRO", calculateBounce('football', 0.8).height === 140 && calculateBounce('football', 0.8).type === 'success');
assert("Football Under: 0.5 bar -> 88cm & warning", calculateBounce('football', 0.5).height === 88 && calculateBounce('football', 0.5).type === 'warning');
assert("Football Over: 1.1 bar -> 193cm & danger", calculateBounce('football', 1.1).height === 193 && calculateBounce('football', 1.1).type === 'danger');

// Basketball tests
assert("Basketball Standard: 0.62 bar -> 127cm & FIBA APPROVED", calculateBounce('basketball', 0.62).height === 127 && calculateBounce('basketball', 0.62).type === 'success');
assert("Basketball Under: 0.4 bar -> 82cm & warning", calculateBounce('basketball', 0.4).height === 82 && calculateBounce('basketball', 0.4).type === 'warning');
assert("Basketball Over: 0.9 bar -> 185cm & danger", calculateBounce('basketball', 0.9).height === 185 && calculateBounce('basketball', 0.9).type === 'danger');

// Volleyball tests
assert("Volleyball Standard: 0.7 bar -> 147cm & FIVB / OLYMPIC", calculateBounce('volleyball', 0.7).height === 147 && calculateBounce('volleyball', 0.7).type === 'success');
assert("Volleyball Under: 0.4 bar -> 84cm & warning", calculateBounce('volleyball', 0.4).height === 84 && calculateBounce('volleyball', 0.4).type === 'warning');
assert("Volleyball Over: 1.0 bar -> 210cm & danger", calculateBounce('volleyball', 1.0).height === 210 && calculateBounce('volleyball', 1.0).type === 'danger');

console.log("\n=========================================================================");
console.log(`TOTAL ASSERTIONS: ${passed + failed} | PASSED: ${passed} | FAILED: ${failed}`);
console.log("=========================================================================");

if (failed > 0) {
    process.exit(1);
} else {
    process.exit(0);
}
