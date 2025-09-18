import type { NextApiRequest, NextApiResponse } from "next"
import bcrypt from "bcryptjs"
import { PrismaClient } from "@prisma/client" // Or any DB you use

const prisma = new PrismaClient()

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" })

  const { firstName, lastName, email, phone, password } = req.body

  if (!email || !password || !firstName || !lastName || !phone) {
    return res.status(400).json({ message: "Missing required fields" })
  }

  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) return res.status(409).json({ message: "Email already registered" })

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await prisma.user.create({
    data: { firstName, lastName, email, phone, password: hashedPassword },
  })

  res.status(201).json({ message: "User created", userId: user.id })
}
