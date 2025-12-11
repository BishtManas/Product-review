"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Search, ShoppingBag, Star, TrendingDown } from "lucide-react"
import Header from "@/components/header"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedStores, setSelectedStores] = useState([])

  const stores = ["Amazon", "Flipkart", "Myntra", "Ajio", "Nykla"]
  const categories = ["Clothing", "Shoes", "Accessories", "Electronics"]

  const toggleStore = (store) => {
    setSelectedStores((prev) =>
      prev.includes(store)
        ? prev.filter((s) => s !== store)
        : [...prev, store]
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        {/* Hero */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find the Best Prices
          </h1>
          <p className="text-muted-foreground text-lg">
            Compare products across multiple stores and save money instantly
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-2 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search for a product..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
            <Link href={`/compare?q=${searchQuery}`}>
              <Button size="lg">Search</Button>
            </Link>
          </div>

          {/* Stores */}
          <div className="mb-6">
            <p className="text-sm font-medium text-muted-foreground mb-3">
              Select stores:
            </p>
            <div className="flex flex-wrap gap-2">
              {stores.map((store) => (
                <Button
                  key={store}
                  variant={selectedStores.includes(store) ? "default" : "outline"}
                  onClick={() => toggleStore(store)}
                >
                  {store}
                </Button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-3">
              Browse by category:
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/compare?category=${category.toLowerCase()}`}
                >
                  <Button variant="outline">{category}</Button>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <Card className="p-6">
            <TrendingDown className="h-8 w-8 mb-3" />
            <h3 className="font-semibold text-lg">Price Comparison</h3>
            <p className="text-sm text-muted-foreground">
              Compare prices across stores
            </p>
          </Card>

          <Card className="p-6">
            <Star className="h-8 w-8 mb-3" />
            <h3 className="font-semibold text-lg">Authentic Reviews</h3>
            <p className="text-sm text-muted-foreground">
              Fake review detection included
            </p>
          </Card>

          <Card className="p-6">
            <ShoppingBag className="h-8 w-8 mb-3" />
            <h3 className="font-semibold text-lg">Perfect Fit</h3>
            <p className="text-sm text-muted-foreground">
              Smart sizing across brands
            </p>
          </Card>
        </div>
      </div>
    </main>
  )
}
