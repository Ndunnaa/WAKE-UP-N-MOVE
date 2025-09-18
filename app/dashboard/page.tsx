"use client"

import { useEffect, useState } from "react"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import type { User } from "@supabase/supabase-js"
import Header from "@/components/header"
import Footer from "@/components/footer"

export default function DashboardPage() {
  const supabase = createClientComponentClient()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      setLoading(true)
      const { data: { user: sessionUser }, error } = await supabase.auth.getUser()

      if (error) {
        console.error("Error fetching user:", error.message)
        setUser(null)
      } else if (sessionUser) {
        // Ensure email is always a string
        setUser({
          ...sessionUser,
          email: sessionUser.email ?? "",
        })
      } else {
        setUser(null)
      }
      setLoading(false)
    }

    getUser()
  }, [supabase])

  if (loading) return <div className="text-center py-20">Loading...</div>
  if (!user) return <div className="text-center py-20">You must be logged in to view this page.</div>

  return (
    <>
      <Header />
      <main className="min-h-screen p-8 bg-gray-50">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user.email}</h1>
        <p>Your dashboard will show bookings, subscriptions, and program purchases here.</p>
        {/* Add dashboard sections like booking history, meal plans, subscriptions, etc. */}
      </main>
      <Footer />
    </>
  )
}
