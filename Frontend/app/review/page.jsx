"use client"

import { Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Header from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"

const reviewData = [
  { name: "Good", value: 70, color: "#22c55e" },
  { name: "Nice", value: 20, color: "#eab308" },
  { name: "Bad", value: 10, color: "#ef4444" },
]

function ReviewsContent() {
  const searchParams = useSearchParams()
  const productId = searchParams.get("product") || "1"

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Product Reviews</h1>
          <p className="text-muted-foreground mb-6">Read authentic reviews and check for fake reviews</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Review Summary */}
          <div className="md:col-span-2 space-y-4">
            <Card className="p-6 bg-card border border-border">
              <div className="space-y-4">
                {[
                  { author: "John D.", rating: 5, text: "Great quality and fast delivery!" },
                  { author: "Sarah M.", rating: 4, text: "Good product, fits perfectly" },
                  { author: "Mike R.", rating: 3, text: "Average quality, could be better" },
                ].map((review, idx) => (
                  <div key={idx} className="pb-4 border-b border-border last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium">{review.author}</p>
                      <span>{"⭐".repeat(review.rating)}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.text}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Fake Review Detection */}
          <div className="space-y-4">
            <Card className="p-6 bg-card border border-border">
              <h3 className="font-semibold mb-4">Review Analysis</h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={reviewData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {reviewData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <p className="text-xs text-muted-foreground text-center mt-4">
                30% of reviews are flagged as potentially fake
              </p>
            </Card>

            <Card className="p-4 bg-accent/10 border border-accent">
              <p className="text-sm font-medium text-accent">
                Tip: Look for verified purchases and detailed reviews for more authentic feedback.
              </p>
            </Card>
          </div>
        </div>

        <div className="mt-8">
          <Button variant="outline" onClick={() => window.history.back()}>
            Back to Comparison
          </Button>
        </div>
      </div>
    </main>
  )
}

export default function ReviewsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ReviewsContent />
    </Suspense>
  )
}