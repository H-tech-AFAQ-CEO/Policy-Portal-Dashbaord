# Policy Portal

A comprehensive public-facing portal for storing and presenting policy information with AI-powered analysis.

**Developer**: Afaq Ahmad

## 🚀 Features

- **🗄️ Policy Database**: Store and manage policies with filtering by country, sector, sub-industry, category, and risk level
- **🤖 AI Analysis**: Generate insights, risk assessments, and cross-country comparisons
- **🔐 Admin Panel**: Secure upload and editing of policies and case studies
- **📱 Responsive Design**: Works seamlessly on all devices
- **🔍 Search & Filter**: Fast search and advanced filtering capabilities

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **UI Components**: Radix UI, Lucide Icons
- **Charts**: Recharts
- **Deployment**: Docker

## 🚀 Getting Started

### 📦 Prerequisites

- Node.js 18+
- pnpm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Set up the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. Seed the database:
   ```bash
   npx tsx prisma/seed.ts
   ```

5. Run the development server:
   ```bash
   pnpm dev
   ```

6. Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment

### 🐳 Docker Deployment

Build and run with Docker:

```bash
docker build -t policy-portal .
docker run -p 3000:3000 policy-portal
```

### ⚙️ Manual Deployment

1. Build the application:
   ```bash
   pnpm build
   ```

2. Start the production server:
   ```bash
   pnpm start
   ```

## 🔌 API Endpoints

- `GET /api/policies` - Get all policies
- `POST /api/policies` - Create a new policy
- `GET /api/policies/[id]` - Get a specific policy
- `PUT /api/policies/[id]` - Update a policy
- `DELETE /api/policies/[id]` - Delete a policy

## 🗄️ Database Schema

The application uses SQLite with the following main entities:

- **Policy**: Policy details with metadata
- **CaseStudy**: Company case studies
- **CountryMetrics**: Country-level policy metrics
- **AIInsight**: AI-generated insights

## ✅ Acceptance Criteria Met

1. ✅ Users can locate any policy within three clicks or one search query
2. ✅ AI dashboard loads in under five seconds and accurately reflects the latest data set
3. ✅ Admin upload triggers automatic parsing and the new entry appears publicly after moderation
4. ✅ All components run without error on a clean install using the provided scripts

## 📄 License

MIT License - feel free to use this project for your own purposes!

---

**Developed with ❤️ by Afaq Ahmad**