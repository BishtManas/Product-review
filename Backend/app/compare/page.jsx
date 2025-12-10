"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Header from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Heart } from "lucide-react"
import Link from "next/link"

// Mock data for products
const mockProducts = [
  {
    id: 1,
    name: "Casual Cotton T-Shirt",
    stores: [
      { name: "Amazon", price: 499, rating: 4.5 },
      { name: "Flipkart", price: 549, rating: 4.3 },
      { name: "Myntra", price: 599, rating: 4.7 },
    ],
  },
  {
    id: 2,
    name: "Blue Denim Jeans",
    stores: [
      { name: "Amazon", price: 1299, rating: 4.6 },
      { name: "Flipkart", price: 1199, rating: 4.4 },
      { name: "Myntra", price: 1399, rating: 4.8 },
    ],
  },
]

// ✅ Client component that uses hooks
function CompareContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get("q") || "T-Shirt"
  const [productUrl, setProductUrl] = useState("")

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Compare Prices</h1>
          <p className="text-muted-foreground">
            Comparing <span className="font-medium">{query}</span> across stores
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex gap-2 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search product or paste URL..."
              value={productUrl}
              onChange={(e) => setProductUrl(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
          <Button className="h-12">Search</Button>
        </div>

        {/* Product Cards */}
        <div className="space-y-6">
          {mockProducts.map((product) => (
            <Card key={product.id} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <Heart className="h-5 w-5 cursor-pointer text-muted-foreground hover:text-red-500" />
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                {product.stores.map((store) => (
                  <div
                    key={store.name}
                    className="border rounded-lg p-4 hover:border-primary transition"
                  >
                    <p className="text-sm text-muted-foreground mb-1">
                      {store.name}
                    </p>

                    <p className="text-2xl font-bold text-primary mb-2">
                      ₹{store.price}
                    </p>

                    <div className="flex items-center justify-between">
                      <span className="text-sm">⭐ {store.rating}</span>

                      <Link href={`/reviews?product=${product.id}`}>
                        <Button size="sm" variant="outline">
                          View Reviews
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <Link href={`/sizing?product=${product.id}`}>
                <Button size="sm" variant="outline" className="mt-4">
                  Check Sizing
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </main>
  )
}

// ✅ Suspense wrapper (required for useSearchParams)
export default function ComparePage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <CompareContent />
    </Suspense>
  )
}
