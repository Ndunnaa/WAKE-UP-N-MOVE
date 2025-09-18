import { redirect } from "next/navigation"

export default function MealPlansPage() {
  redirect("/shop?category=meals")
}
