import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-dummy-key-for-now',
});

export class AIService {
  static async analyzeInfo(content: string, title: string) {
    try {
      const prompt = `請分析以下《文明帝國 VII》的情報，並回傳 JSON 格式結果。
情報標題：${title}
情報內容：${content}

請回傳：
{
  "type": "DISCOUNT" | "UPDATE" | "ROADMAP",
  "relevanceScore": 0~100 (100最相關，0不相關),
  "summary": "1-2句話的摘要"
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: "你是一個《文明帝國 VII》的專業情報分析 AI。回傳純 JSON 格式，不要加 markdown。" },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      const resultText = response.choices[0].message.content || '{}';
      return JSON.parse(resultText);
    } catch (error) {
      console.error('AI 分析失敗:', error);
      return {
        type: 'UPDATE',
        relevanceScore: 50,
        summary: '無法生成摘要'
      };
    }
  }

  static async generateDailyReport(infos: any[]) {
    try {
      const prompt = `請根據今日的《文明帝國 VII》情報生成每日報告，回傳 JSON 格式。
情報列表：
${JSON.stringify(infos, null, 2)}

請回傳格式：
{
  "highlights": ["重點1", "重點2", "重點3"],
  "discounts": [{"platform": "Steam", "price": "1000", "endDate": "2026-05-01"}],
  "updates": [{"version": "1.3.2", "content": "修復問題"}],
  "roadmap": [{"feature": "新 DLC", "date": "2026 Q3"}],
  "actions": ["建議玩家今天趁特價購買"]
}`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: "你負責整理《文明帝國 VII》每日情報，產出結構化報告。回傳純 JSON。" },
          { role: "user", content: prompt }
        ],
        response_format: { type: "json_object" }
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('生成報告失敗:', error);
      return JSON.stringify({ highlights: ["無更新"] });
    }
  }
}
