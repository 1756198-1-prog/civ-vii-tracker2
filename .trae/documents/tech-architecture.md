## 1. 架構設計
系統整體分為前端展示層、後端 API 層、資料庫層以及外部整合服務。
```mermaid
graph TD
    subgraph "前端層 (Frontend)"
        A["Next.js 14 (App Router)"]
        B["Tailwind CSS"]
    end
    subgraph "後端層 (Backend)"
        C["Node.js + Express API"]
        D["node-cron 排程器"]
        E["Puppeteer 爬蟲"]
    end
    subgraph "資料層 (Data)"
        F["PostgreSQL"]
        G["Prisma ORM"]
        H["Redis (可選, 快取)"]
    end
    subgraph "外部服務 (External Services)"
        I["OpenAI GPT-4 API"]
        J["Resend (郵件發送)"]
    end

    A <-->|REST API| C
    C <-->|Prisma| F
    D -->|觸發| E
    D -->|觸發| C
    E -->|抓取| Web["外部網站 (Steam/官網)"]
    C <-->|AI 分析| I
    C -->|發送郵件| J
```

## 2. 技術說明
- **前端**: Next.js 14 + Tailwind CSS (React 18)
- **後端**: Node.js + Express
- **資料庫**: PostgreSQL + Prisma
- **AI**: OpenAI GPT-4 API
- **爬蟲**: Puppeteer
- **排程**: node-cron
- **部署**: Vercel (前端) + Railway (後端/資料庫)

## 3. 路由定義 (前端)
| 路由 | 目的 |
|-------|---------|
| `/` | 首頁，顯示今日最新報告與情報動態 |
| `/reports` | 歷史情報報告列表 |
| `/reports/[id]` | 單日情報報告詳細頁面 |

## 4. API 定義 (後端)
- `GET /api/reports/latest`：取得最新一日的情報報告
- `GET /api/reports`：取得歷史報告列表
- `GET /api/info`：取得原始情報（可依分類、日期篩選）

## 5. 伺服器架構圖
```mermaid
graph TD
    A["Express Router"] --> B["Controllers (Reports, Info, Tasks)"]
    B --> C["Services (ScraperService, AIService, ReportService)"]
    C --> D["Prisma Repository"]
    D --> E["PostgreSQL Database"]
    
    F["node-cron Jobs"] --> C
```

## 6. 資料模型
### 6.1 資料模型定義
```mermaid
erDiagram
    GameInfo {
        String id PK
        String type "DISCOUNT | UPDATE | ROADMAP"
        String title
        String content
        String summary "nullable"
        String source
        String url
        DateTime publishedAt
        Int relevanceScore
        DateTime createdAt
    }
    
    DailyReport {
        String id PK
        DateTime date UK
        String content
        Json stats
        DateTime sentAt "nullable"
    }
```

### 6.2 資料定義語言 (Prisma Schema)
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum InfoType {
  DISCOUNT
  UPDATE
  ROADMAP
}

model GameInfo {
  id             String   @id @default(cuid())
  type           InfoType
  title          String
  content        String   @db.Text
  summary        String?
  source         String
  url            String
  publishedAt    DateTime
  relevanceScore Int      @default(0)
  createdAt      DateTime @default(now())
}

model DailyReport {
  id        String   @id @default(cuid())
  date      DateTime @unique
  content   String   @db.Text
  stats     Json     // { discount: n, update: n, roadmap: n }
  sentAt    DateTime?
}
```