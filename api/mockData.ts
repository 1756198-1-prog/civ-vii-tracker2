export const mockDailyReports = [
  {
    id: "rep_001",
    date: new Date().toISOString(),
    content: JSON.stringify({
      highlights: [
        "《文明帝國 VII》春季 Test of Time 重大更新預告釋出",
        "Steam 春季特賣開始，數位豪華版歷史新低價！",
        "版本 1.3.2 上線，吉爾伽美什現已免費解鎖"
      ],
      discounts: [
        { platform: "Steam", price: "NT$ 1,490", endDate: "2026-05-01" },
        { platform: "Epic Games", price: "NT$ 1,500", endDate: "2026-04-28" }
      ],
      updates: [
        { version: "1.3.2", content: "吉爾伽美什免費解鎖、新增魅力鏡頭與巢狀提示框。法蘭西帝國改為文化屬性、大越強化。" }
      ],
      roadmap: [
        { date: "2026 春季", feature: "Test of Time 更新：單一文明跨時代遊玩、勝利條件全面重製" },
        { date: "2026 Q3", feature: "新 DLC 預告：薩伊達·赫拉、鄂圖曼" }
      ],
      actions: [
        "趁 Steam 特賣期間入手數位豪華版",
        "準備體驗 Test of Time 的跨時代新功能"
      ]
    }),
    stats: { discount: 2, update: 1, roadmap: 2 }
  },
  {
    id: "rep_002",
    date: new Date(Date.now() - 86400000).toISOString(),
    content: JSON.stringify({
      highlights: [
        "開發者日誌：Firaxis 功能工作坊社群封測招募中",
        "冰島文明預告影片釋出"
      ],
      discounts: [],
      updates: [],
      roadmap: [
        { date: "2026 冬季", feature: "冰島文明 DLC 推出" }
      ],
      actions: [
        "前往官方論壇報名 Firaxis 封測"
      ]
    }),
    stats: { discount: 0, update: 0, roadmap: 1 }
  }
];

export const mockGameInfos = [
  {
    id: "info_001",
    type: "UPDATE",
    title: "1.3.2 更新檔說明",
    summary: "包含吉爾伽美什免費解鎖、新增魅力鏡頭與多項平衡性調整（法蘭西、大越）。",
    source: "Official",
    publishedAt: new Date().toISOString(),
    relevanceScore: 95
  },
  {
    id: "info_002",
    type: "DISCOUNT",
    title: "Steam 春季特賣",
    summary: "《文明帝國 VII》標準版與豪華版限時 7 折起，特賣至 5/1 止。",
    source: "Steam",
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    relevanceScore: 100
  },
  {
    id: "info_003",
    type: "ROADMAP",
    title: "Test of Time 更新預告",
    summary: "春季將迎來重大更新，支援單一文明跨時代遊玩與全新的勝利條件重製。",
    source: "Official",
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    relevanceScore: 90
  },
  {
    id: "info_004",
    type: "ROADMAP",
    title: "Firaxis 功能工作坊",
    summary: "官方釋出社群封測招募資訊，邀請玩家參與早期功能測試。",
    source: "Fanatics",
    publishedAt: new Date(Date.now() - 86400000).toISOString(),
    relevanceScore: 85
  }
];
