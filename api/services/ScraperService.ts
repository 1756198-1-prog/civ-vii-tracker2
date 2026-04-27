import puppeteer from 'puppeteer';

export class ScraperService {
  static async scrapeSteamPrice() {
    try {
      console.log('開始爬取 Steam 價格...');
      const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
      const page = await browser.newPage();
      await page.goto('https://store.steampowered.com/app/1295660/Sid_Meiers_Civilization_VII/', { waitUntil: 'networkidle2' });
      
      const priceInfo = await page.evaluate(() => {
        const discountBlock = document.querySelector('.discount_block');
        if (discountBlock) {
          const discountPct = document.querySelector('.discount_pct')?.textContent;
          const originalPrice = document.querySelector('.discount_original_price')?.textContent;
          const finalPrice = document.querySelector('.discount_final_price')?.textContent;
          return { discountPct, originalPrice, finalPrice, isDiscounted: true };
        } else {
          const price = document.querySelector('.game_purchase_price')?.textContent;
          return { finalPrice: price, isDiscounted: false };
        }
      });
      
      await browser.close();
      return priceInfo;
    } catch (error) {
      console.error('爬取 Steam 失敗:', error);
      return null;
    }
  }

  static async scrapeOfficialNews() {
    // 範例爬蟲，實際需根據官方網站結構調整
    console.log('開始爬取官方新聞...');
    return [
      {
        title: '文明帝國 VII 最新更新',
        content: '版本 1.3.2 已發布，包含平衡性調整與錯誤修正。',
        source: 'Official',
        url: 'https://civilization.2k.com/civ-vii/'
      }
    ];
  }
}
