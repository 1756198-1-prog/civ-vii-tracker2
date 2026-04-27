import cron from 'node-cron';
import { ReportService } from './services/ReportService.js';

export function setupCronJobs() {
  console.log('設定排程任務...');

  // 暫時關閉真實的爬蟲與資料庫寫入排程，以防在沒有資料庫的環境下報錯
  /*
  cron.schedule('0 * * * *', async () => {
    console.log('執行排程：每小時檢查 Steam 價格');
    await ReportService.collectAndAnalyze();
  });

  cron.schedule('0 *\/6 * * *', async () => {
    console.log('執行排程：每 6 小時掃描官網');
    await ReportService.collectAndAnalyze();
  });

  cron.schedule('30 17 * * *', async () => {
    console.log('執行排程：每日 17:30 開始整理報告');
    await ReportService.generateAndSendDailyReport();
  });

  cron.schedule('0 18 * * *', () => {
    console.log('執行排程：每日 18:00 發送郵件');
  });
  */
  
  console.log('排程任務已設定（Mock 模式，暫停自動寫入資料庫）');
}
