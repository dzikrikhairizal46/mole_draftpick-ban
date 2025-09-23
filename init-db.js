const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Initializing database...')
  
  try {
    // Create demo user
    const hashedPassword = await bcrypt.hash('password123', 12)
    
    const demoUser = await prisma.user.create({
      data: {
        email: 'demo@example.com',
        name: 'Demo User',
        password: hashedPassword,
        role: 'USER',
        level: 12,
        experience: 2847,
        streak: 15,
      },
    })

    console.log('✅ Created demo user:', demoUser.email)
    
    // Create Modules
    const modules = await Promise.all([
      prisma.module.create({
        data: {
          name: 'Reading',
          description: 'Improve your German reading comprehension',
          icon: 'BookOpen',
          color: 'blue',
          order: 1,
        },
      }),
      prisma.module.create({
        data: {
          name: 'Writing',
          description: 'Practice German writing skills',
          icon: 'PenTool',
          color: 'green',
          order: 2,
        },
      }),
      prisma.module.create({
        data: {
          name: 'Listening',
          description: 'Enhance your German listening abilities',
          icon: 'Headphones',
          color: 'purple',
          order: 3,
        },
      }),
      prisma.module.create({
        data: {
          name: 'Speaking',
          description: 'Develop German speaking proficiency',
          icon: 'Mic',
          color: 'red',
          order: 4,
        },
      }),
      prisma.module.create({
        data: {
          name: 'Conversation',
          description: 'Practice real-life German conversations',
          icon: 'MessageSquare',
          color: 'orange',
          order: 5,
        },
      }),
    ])

    console.log('✅ Created modules')

    // Create some achievements
    const achievements = await Promise.all([
      prisma.achievement.create({
        data: {
          title: 'First Steps',
          description: 'Complete your first activity',
          icon: '🎯',
          color: 'green',
          xpReward: 50,
          condition: JSON.stringify({ type: 'activities_completed', count: 1 }),
        },
      }),
      prisma.achievement.create({
        data: {
          title: 'Week Warrior',
          description: '7-day learning streak',
          icon: '🔥',
          color: 'red',
          xpReward: 150,
          condition: JSON.stringify({ type: 'streak', count: 7 }),
        },
      }),
      prisma.achievement.create({
        data: {
          title: 'Polyglot Master',
          description: 'Reach level 20',
          icon: '🌟',
          color: 'gold',
          xpReward: 500,
          condition: JSON.stringify({ type: 'level', level: 20 }),
        },
      }),
    ])

    console.log('✅ Created achievements')

    // Create user achievements
    await prisma.userAchievement.create({
      data: {
        userId: demoUser.id,
        achievementId: achievements[0].id,
        unlockedAt: new Date('2024-01-15'),
      },
    })

    await prisma.userAchievement.create({
      data: {
        userId: demoUser.id,
        achievementId: achievements[1].id,
        unlockedAt: new Date('2024-01-22'),
      },
    })

    console.log('✅ Created user achievements')
    console.log('🎉 Database initialized successfully!')
    
  } catch (error) {
    console.error('❌ Error initializing database:', error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

main()