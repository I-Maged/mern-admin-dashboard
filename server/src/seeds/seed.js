import mongoose from 'mongoose'
import { connectDB } from '../config/db.js'
import Role from '../models/Role.js'
import User from '../models/User.js'

const roles = [
  {
    name: 'Admin',
    description: 'Full system access',
    permissions: [
      'manage_users',
      'manage_content',
      'manage_roles',
      'view_analytics',
    ],
  },
  {
    name: 'Editor',
    description: 'Can manage content',
    permissions: ['manage_content'],
  },
  { name: 'Viewer', description: 'Read-only access', permissions: [] },
]

const adminUser = {
  name: 'Admin',
  email: 'admin@admindashboard.com',
  password: 'admin123',
}

async function seed() {
  await connectDB()

  const existingAdmin = await User.findOne({ email: adminUser.email })
  if (existingAdmin) {
    console.log('Seed data already exists, skipping')
    await mongoose.disconnect()
    return
  }

  const createdRoles = await Role.insertMany(roles)
  console.log('Roles created:', createdRoles.map((r) => r.name).join(', '))

  const adminRole = createdRoles.find((r) => r.name === 'Admin')
  const user = await User.create({ ...adminUser, role: adminRole._id })
  console.log('Admin user created:', user.email)

  await mongoose.disconnect()
  console.log('Seed complete')
}

seed().catch((err) => {
  console.error('Seed error:', err)
  process.exit(1)
})
