import { redirect } from "next/navigation"

export default function JuicesPage() {
  redirect("/shop?category=juices")
}
