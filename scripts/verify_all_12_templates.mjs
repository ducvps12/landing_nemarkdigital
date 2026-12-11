import puppeteer from 'puppeteer';

const websiteTemplates = [
    { slug: 'website-my-pham-cao-cap', title: 'Website Mỹ Phẩm Cao Cấp' },
    { slug: 'website-trang-suc-cao-cap', title: 'Website Trang Sức Cao Cấp' },
    { slug: 'website-ban-bong-the-thao', title: 'Website Bán Bóng Thể Thao' },
    { slug: 'website-ban-may-pha-ca-phe', title: 'Website Bán Máy Pha Cà Phê' },
    { slug: 'website-khoa-cua-thong-minh', title: 'Website Khóa Cửa Thông Minh' },
    { slug: 'website-thoi-trang-nu', title: 'Website Thời Trang Nữ' },
    { slug: 'website-sim-so-dep', title: 'Website Cho Thuê - Mua Bán Sim Số Đẹp' },
    { slug: 'website-thiet-bi-thang-may', title: 'Website Thiết Bị Thang Máy' },
    { slug: 'website-khoa-hoc-taro', title: 'Website Khóa Học Tarot' },
    { slug: 'website-tieng-anh-ielts', title: 'Website Luyện Thi IELTS & Tiếng Anh' },
    { slug: 'website-tieng-trung-hsk', title: 'Website Học Tiếng Trung HSK & Thương Mại' },
    { slug: 'website-tieng-han-topik', title: 'Website Học Tiếng Hàn TOPIK & Du Học' }
];

async function run() {
  console.log('========================================================================');
  console.log('  E2E SYSTEM VERIFICATION: ALL 12 WEBSITE CATALOG TEMPLATES             ');
  console.log('========================================================================\n');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const results = [];
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));

  for (let i = 0; i < websiteTemplates.length; i++) {
    const t = websiteTemplates[i];
    console.log(`[${i+1}/12] Testing ${t.slug} (${t.title})...`);
    try {
      await page.goto(`http://localhost:3020/mau-website/${t.slug}`, { waitUntil: 'networkidle2', timeout: 25000 });
      
      // Click XEM DEMO
      const demoClicked = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const b = btns.find(x => x.textContent.includes('XEM DEMO') || x.textContent.includes('Xem Demo'));
        if (b) { b.click(); return true; }
        return false;
      });
      if (!demoClicked) throw new Error('XEM DEMO button not found');
      await new Promise(r => setTimeout(r, 600));

      // Click Web Tuong Tac
      const interClicked = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const b = btns.find(x => x.textContent.includes('Web Tương Tác'));
        if (b) { b.click(); return true; }
        return false;
      });
      if (!interClicked) throw new Error('Web Tuong Tac button not found');
      await new Promise(r => setTimeout(r, 700));

      // Check generic fallback
      const check = await page.evaluate(() => {
        const text = document.body.innerText;
        const hasGeneric = text.includes('Gói Tiêu Chuẩn 3.900.000 đ') || text.includes('Gói Chuyên Nghiệp 6.900.000 đ');
        return { hasGeneric };
      });

      // Test CTA Modal
      const modalTriggered = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll('button'));
        const cta = btns.find(b => 
          b.textContent.includes('ĐẶT CỌC') || 
          b.textContent.includes('ĐẶT MẪU NÀY') ||
          b.textContent.includes('NHẬN TƯ VẤN') ||
          b.textContent.includes('Đăng ký ngay') ||
          b.textContent.includes('BÁO GIÁ') ||
          b.textContent.includes('Đăng ký')
        );
        if (cta) {
          cta.click();
          return true;
        }
        return false;
      });
      await new Promise(r => setTimeout(r, 600));

      const modalOpen = await page.evaluate(() => {
        const text = document.body.innerText;
        return text.includes('Đặt cọc') || text.includes('100.000') || text.includes('VietQR') || text.includes('Zalo');
      });

      // Close modal by clicking close button if present
      await page.evaluate(() => {
        const closeBtns = Array.from(document.querySelectorAll('button'));
        const close = closeBtns.find(b => b.title === 'Đóng' || b.getAttribute('aria-label') === 'Close' || b.textContent.includes('✕'));
        if (close) close.click();
      });
      await new Promise(r => setTimeout(r, 300));

      results.push({
        slug: t.slug,
        title: t.title,
        noGenericFallback: !check.hasGeneric,
        modalTriggered,
        modalOpen
      });
      console.log(`  -> Result: Generic Fallback? ${check.hasGeneric ? 'FAIL (YES)' : 'PASS (NO)'} | Modal Open: ${modalOpen ? 'PASS' : 'FAIL'}`);
    } catch (e) {
      results.push({ slug: t.slug, error: e.message });
      console.error(`  -> ERROR on ${t.slug}: `, e.message);
    }
  }

  await browser.close();
  console.log('\n========================================');
  console.log('              SUMMARY                   ');
  console.log('========================================');
  const allPass = results.every(r => r.noGenericFallback && r.modalOpen);
  console.log('All 12 templates passed without generic fallback and modal working:', allPass);
  console.log('Browser errors:', errors.length);
  process.exit(allPass && errors.length === 0 ? 0 : 1);
}

run();
