import prisma from '../prisma.js';
import { ScraperService } from './ScraperService.js';
import { AIService } from './AIService.js';

export class ReportService {
  static async collectAndAnalyze() {
    console.log('開始收集並分析情報...');
    
    // 爬取 Steam
    const steamInfo = await ScraperService.scrapeSteamPrice();
    if (steamInfo && steamInfo.isDiscounted) {
      const content = `目前 Steam 售價：${steamInfo.finalPrice}，原價：${steamInfo.originalPrice}，折扣：${steamInfo.discountPct}`;
      const title = 'Steam 歷史低價！';
      const aiResult = await AIService.analyzeInfo(content, title);
      
      await prisma.gameInfo.create({
        data: {
          title,
          content,
          type: 'DISCOUNT',
          source: 'Steam',
          url: 'https://store.steampowered.com/app/1295660',
          publishedAt: new Date(),
          relevanceScore: aiResult.relevanceScore || 90,
          summary: aiResult.summary || 'Steam 限時折扣',
        }
      });
    }

    // 爬取官方新聞
    const officialNews = await ScraperService.scrapeOfficialNews();
    for (const news of officialNews) {
      const aiResult = await AIService.analyzeInfo(news.content, news.title);
      await prisma.gameInfo.create({
        data: {
          title: news.title,
          content: news.content,
          type: 'UPDATE', // 或 ROADMAP，依 AI 分析
          source: news.source,
          url: news.url,
          publishedAt: new Date(),
          relevanceScore: aiResult.relevanceScore || 80,
          summary: aiResult.summary || '官方更新',
        }
      });
    }

    console.log('情報收集與分析完成！');
  }

  static async generateAndSendDailyReport() {
    console.log('開始產生每日報告...');
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const infos = await prisma.gameInfo.findMany({
      where: {
        createdAt: { gte: today }
      }
    });

    if (infos.length === 0) {
      console.log('今日無新情報');
      return;
    }

    const reportJson = await AIService.generateDailyReport(infos);
    const parsedReport = JSON.parse(reportJson || '{}');

    // 儲存報告
    const report = await prisma.dailyReport.create({
      data: {
        date: new Date(),
        content: JSON.stringify(parsedReport),
        stats: {
          discount: infos.filter(i => i.type === 'DISCOUNT').length,
          update: infos.filter(i => i.type === 'UPDATE').length,
          roadmap: infos.filter(i => i.type === 'ROADMAP').length,
        }
      }
    });

    console.log('每日報告已儲存：', report.id);
    
    // 透過 Resend 發送信件
    // ...
  }
}
