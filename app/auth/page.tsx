"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, Apple, Mail } from "lucide-react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Image from "next/image"
import { supabase } from "@/lib/supabaseClient"

export default function AuthPage() {
  const [showLoginPassword, setShowLoginPassword] = useState(false)
  const [showSignupPassword, setShowSignupPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [signupError, setSignupError] = useState("")
  const [loginError, setLoginError] = useState("")

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const firstName = (form.querySelector("#first-name") as HTMLInputElement).value
    const lastName = (form.querySelector("#last-name") as HTMLInputElement).value
    const phone = (form.querySelector("#phone") as HTMLInputElement).value
    const email = (form.querySelector("#signup-email") as HTMLInputElement).value
    const password = (form.querySelector("#signup-password") as HTMLInputElement).value
    const confirm = (form.querySelector("#confirm-password") as HTMLInputElement).value

    if (password !== confirm) {
      setSignupError("Passwords do not match")
      return
    }
    setSignupError("")

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { firstName, lastName, phone } },
    })

    if (error) {
      setSignupError(error.message)
    } else {
      alert("Signup successful! Check your email to confirm your account.")
      form.reset()
    }
  }

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const email = (form.querySelector("#login-email") as HTMLInputElement).value
    const password = (form.querySelector("#login-password") as HTMLInputElement).value

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setLoginError(error.message)
    } else {
      alert("Login successful!")
      console.log("User session:", data.session)
      form.reset()
    }
  }

  const handleOAuth = async (provider: "google" | "apple") => {
    const { error } = await supabase.auth.signInWithOAuth({ provider })
    if (error) alert(error.message)
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <Header />

        <div className="pt-16 pb-12">
          {/* Hero Section */}
          <section className="relative py-20 text-white overflow-hidden mb-8">
            <Image
              src="/placeholder.svg?height=1080&width=1920"
              alt="Auth Hero Background"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative max-w-md mx-auto px-4 text-center">
              <h1 className="text-3xl font-bold mb-2">Welcome to WUNM</h1>
              <p className="text-gray-200">Join The MOVEment</p>
            </div>
          </section>

          <div className="max-w-md mx-auto px-4">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <Tabs defaultValue="login" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">MOVE in</TabsTrigger>
                  </TabsList>

                  {/* LOGIN FORM */}
                  <TabsContent value="login">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div>
                        <Label htmlFor="login-email">Email</Label>
                        <Input id="login-email" type="email" placeholder="Enter your email" required />
                      </div>

                      <div>
                        <Label htmlFor="login-password">Password</Label>
                        <div className="relative">
                          <Input
                            id="login-password"
                            type={showLoginPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowLoginPassword(!showLoginPassword)}
                          >
                            {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      {loginError && <p className="text-red-600 text-sm">{loginError}</p>}

                      <Button type="submit" className="w-full bg-gray-900 hover:bg-gray-700">
                        Login
                      </Button>

                      <div className="relative my-4">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-white px-2 text-gray-500">Or continue with</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Button onClick={() => handleOAuth("google")} variant="outline" className="border-gray-300 hover:bg-gray-100">
                          <Mail className="h-4 w-4 mr-2" /> Google
                        </Button>
                        <Button onClick={() => handleOAuth("apple")} variant="outline" className="border-gray-300 hover:bg-gray-100">
                          <Apple className="h-4 w-4 mr-2" /> Apple
                        </Button>
                      </div>
                    </form>
                  </TabsContent>

                  {/* SIGNUP FORM */}
                  <TabsContent value="signup">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Label htmlFor="first-name">First Name</Label>
                          <Input id="first-name" placeholder="John" required />
                        </div>
                        <div>
                          <Label htmlFor="last-name">Last Name</Label>
                          <Input id="last-name" placeholder="Doe" required />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="signup-email">Email</Label>
                        <Input id="signup-email" type="email" placeholder="Enter your email" required />
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="+260 XXX XXX XXX" required />
                      </div>

                      <div>
                        <Label htmlFor="signup-password">Password</Label>
                        <div className="relative">
                          <Input
                            id="signup-password"
                            type={showSignupPassword ? "text" : "password"}
                            placeholder="Create a password"
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowSignupPassword(!showSignupPassword)}
                          >
                            {showSignupPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="confirm-password">Confirm Password</Label>
                        <div className="relative">
                          <Input
                            id="confirm-password"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm your password"
                            required
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          >
                            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </Button>
                        </div>
                      </div>

                      {signupError && <p className="text-sm text-red-600">{signupError}</p>}

                      <div className="flex items-center space-x-2">
                        <Checkbox id="terms" required />
                        <Label htmlFor="terms" className="text-sm">
                          I agree to the{" "}
                          <Button variant="link" className="px-0 h-auto text-sm">
                            Terms of Service
                          </Button>{" "}
                          and{" "}
                          <Button variant="link" className="px-0 h-auto text-sm">
                            Privacy Policy
                          </Button>
                        </Label>
                      </div>

                      <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                        MOVE in
                      </Button>

                      <div className="relative my-4">
                        <div className="absolute inset-0 flex items-center">
                          <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                          <span className="bg-white px-2 text-gray-500">Or continue with</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Button onClick={() => handleOAuth("google")} variant="outline" className="border-gray-300 hover:bg-gray-100">
                          <Mail className="h-4 w-4 mr-2" /> Google
                        </Button>
                        <Button onClick={() => handleOAuth("apple")} variant="outline" className="border-gray-300 hover:bg-gray-100">
                          <Apple className="h-4 w-4 mr-2" /> Apple
                        </Button>
                      </div>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
