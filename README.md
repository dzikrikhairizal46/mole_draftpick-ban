# Deutsch Lernen Platform

Platform pembelajaran bahasa Jerman interaktif yang dibangun dengan Next.js, TypeScript, dan AI-powered features.

## 🌟 Fitur Utama

### 📚 Modul Pembelajaran
- **Reading** - Latihan membaca teks bahasa Jerman dengan comprehension
- **Writing** - Latihan menulis dengan feedback AI
- **Listening** - Audio latihan mendengar dengan transkripsi
- **Speaking** - Latihan berbicara dengan speech recognition
- **Conversation** - Simulasi percakapan dengan AI

### 🎮 Gamification System
- Sistem XP dan leveling
- Achievement badges dengan tier (Common, Rare, Legendary)
- Daily goals dan streak tracking
- Leaderboard global dan antar teman

### 👥 Social Features
- Friend system dengan add/remove friends
- Activity feed untuk melihat progress teman
- Real-time chat dengan Socket.IO
- Social sharing achievements

### 📊 Analytics & Progress
- Learning progress tracking
- Detailed analytics dashboard
- Personalized learning insights
- Performance metrics per skill

## 🛠️ Teknologi Stack

- **Frontend:** Next.js 15, React 19, TypeScript 5
- **Styling:** Tailwind CSS 4, shadcn/ui components
- **Database:** Prisma ORM dengan SQLite
- **Authentication:** NextAuth.js v4
- **Real-time:** Socket.IO
- **State Management:** Zustand, TanStack Query
- **PWA:** Progressive Web App support
- **AI Integration:** z-ai-web-dev-sdk

## 🚀 Quick Start

### Prerequisites
- Node.js 20 atau higher
- npm atau yarn

### Installation

1. **Clone repository**
```bash
git clone https://github.com/username/deutsch-lernen-platform.git
cd deutsch-lernen-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```
Edit `.env` file:
```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:8080"
NODE_ENV="development"
```

4. **Setup database**
```bash
npm run db:push
npm run db:seed
```

5. **Start development server**
```bash
npm run dev
```

6. **Open browser**
Visit [http://localhost:8080](http://localhost:8080)

### Demo Account
- **Email:** `demo@example.com`
- **Password:** `password123`

## 📁 Project Structure

```
src/
├── app/                 # Next.js App Router
│   ├── api/            # API routes
│   ├── auth/           # Authentication pages
│   ├── reading/        # Reading module
│   ├── writing/        # Writing module
│   ├── listening/      # Listening module
│   ├── speaking/       # Speaking module
│   ├── conversation/   # Conversation module
│   ├── analytics/      # Analytics dashboard
│   ├── social/         # Social features
│   └── gamification/   # Gamification hub
├── components/         # React components
│   ├── ui/            # shadcn/ui components
│   └── social/        # Social components
├── lib/               # Utility libraries
│   ├── auth.ts        # Authentication config
│   ├── db.ts          # Database connection
│   ├── socket.ts      # Socket.IO setup
│   └── utils.ts       # Utility functions
└── hooks/             # Custom React hooks
```

## 🗄️ Database Schema

Project menggunakan Prisma ORM dengan SQLite. Schema utama:

- **Users** - User data dan authentication
- **Modules** - Learning modules (Reading, Writing, etc.)
- **Activities** - Individual learning activities
- **UserProgress** - Progress tracking per user
- **Achievements** - Gamification achievements
- **Friends** - Social connections
- **ActivityLogs** - User activity tracking

Lihat file `prisma/schema.prisma` untuk detail lengkap.

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:push      # Push schema to database
npm run db:generate  # Generate Prisma client
npm run db:migrate   # Run migrations
npm run db:seed      # Seed database with demo data
```

## 🎯 Learning Modules

### Reading Module
- German texts with difficulty levels (A1-C1)
- Interactive vocabulary exercises
- Reading comprehension quizzes
- Progress tracking and scoring

### Writing Module
- AI-powered writing feedback
- Grammar and vocabulary suggestions
- Writing prompts and exercises
- Personalized learning paths

### Listening Module
- Audio exercises with native speakers
- Transcription and subtitle support
- Listening comprehension tests
- Accent and pronunciation training

### Speaking Module
- Voice recording and playback
- Speech recognition integration
- Pronunciation scoring
- Speaking practice scenarios

### Conversation Module
- AI conversation partner
- Real-time chat interface
- Contextual dialogue practice
- Fluency and coherence feedback

## 🏆 Gamification Features

### Achievement System
- **First Steps** - Complete first activity
- **Week Warrior** - 7-day learning streak
- **Polyglot Master** - Reach level 20
- **Speed Learner** - Complete activities quickly
- **Social Butterfly** - Connect with friends

### Progress Tracking
- XP points and leveling system
- Daily goals and challenges
- Learning streaks
- Skill proficiency metrics

### Leaderboards
- Global ranking system
- Friend leaderboard
- Weekly and monthly competitions
- Achievement badges showcase

## 🔐 Authentication

Project menggunakan NextAuth.js untuk authentication:

- **Credentials Provider** - Email/password login
- **JWT Sessions** - Secure session management
- **User Roles** - Admin and user roles
- **Protected Routes** - Route-based authentication

## 🌐 Social Features

### Friend System
- Send and accept friend requests
- Friend list management
- Shared progress tracking
- Collaborative learning

### Activity Feed
- Real-time activity updates
- Achievement notifications
- Progress sharing
- Social interactions

### Real-time Features
- Socket.IO integration
- Live chat support
- Real-time notifications
- Collaborative activities

## 📱 PWA Features

Platform mendukung Progressive Web App:

- **Offline Support** - Learning without internet
- **Installable** - Add to home screen
- **Push Notifications** - Learning reminders
- **Responsive Design** - Mobile-friendly interface

## 🚀 Deployment

### Development
```bash
npm run dev
```
Server akan berjalan di `http://localhost:8080`

### Production
```bash
npm run build
npm run start
```

### Environment Variables
```env
# Database
DATABASE_URL="file:./dev.db"

# NextAuth
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://your-domain.com"

# Application
NODE_ENV="production"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Commit Message Convention
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test additions
- `chore:` Maintenance tasks

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Prisma team for the excellent ORM
- shadcn/ui for the beautiful components
- OpenAI for AI capabilities
- German language learning community

## 📞 Support

If you have any questions or need help, please:

1. Check the [documentation](docs/)
2. Open an [issue](https://github.com/username/deutsch-lernen-platform/issues)
3. Join our community discussions

---

**Happy Learning! 🎓**