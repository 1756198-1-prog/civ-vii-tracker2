import { Router } from 'express';
import { mockDailyReports } from '../mockData.js';
import { MailService } from '../services/MailService.js';

const router = Router();

// 取得最新一日的情報報告 (Mock)
router.get('/latest', (req, res) => {
  const report = mockDailyReports[0];
  if (!report) {
    return res.status(404).json({ error: '找不到最新報告' });
  }
  res.json(report);
});

// 取得歷史報告列表 (Mock)
router.get('/', (req, res) => {
  res.json(mockDailyReports);
});

router.post('/send', async (req, res) => {
  const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: '請輸入有效的信箱' });
  }

  const report = mockDailyReports[0];
  const subject = '《文明帝國 VII》每日情報戰報';
  const html = report
    ? `<div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; line-height: 1.6;">
  <h2 style="margin: 0 0 12px;">${subject}</h2>
  <div style="color: #555; margin-bottom: 16px;">日期：${report.date}</div>
  <pre style="white-space: pre-wrap; background: #0b0b0b; color: #eaeaea; padding: 16px; border-radius: 12px;">${typeof report.content === 'string' ? report.content : JSON.stringify(report.content, null, 2)}</pre>
  <div style="color:#777; margin-top: 16px;">此信件由 CIV VII 情報追蹤系統發送</div>
</div>`
    : `<div style="font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial; line-height: 1.6;">
  <h2 style="margin: 0 0 12px;">${subject}</h2>
  <div style="color:#777;">目前沒有可用的報告內容</div>
</div>`;

  try {
    const result = await MailService.sendMail({
      to: email,
      subject,
      html,
      text: report ? `${subject}\n日期：${report.date}` : subject,
    });

    return res.json({
      success: true,
      message: `情報已發送至 ${email}`,
      id: (result as any)?.data?.id ?? (result as any)?.id ?? undefined,
    });
  } catch (err: any) {
    const message = typeof err?.message === 'string' ? err.message : '寄信失敗';
    const status = message.includes('RESEND_API_KEY') ? 501 : 500;
    return res.status(status).json({ error: message });
  }
});

export default router;
