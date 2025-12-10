"use client"

import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Header from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

function SizingContent() {
  const searchParams = useSearchParams()
  const productId = searchParams.get("product") || "1"

  const [selectedSize, setSelectedSize] = useState("top")
  const [measurements, setMeasurements] = useState({
    top_shoulder: "",
    top_arm: "",
    top_length: "",
    bottom_waist: "",
    bottom_length: "",
    shoe_length: "",
    shoe_width: "",
  })

  const handleMeasurementChange = (field, value) => {
    setMeasurements((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="p-8">
          <h1 className="text-2xl font-bold mb-6">Find Your Perfect Fit</h1>

          <Tabs defaultValue="top" onValueChange={setSelectedSize}>
            <TabsList className="grid grid-cols-3">
              <TabsTrigger value="top">Top</TabsTrigger>
              <TabsTrigger value="bottom">Bottom</TabsTrigger>
              <TabsTrigger value="shoe">Shoe</TabsTrigger>
            </TabsList>

            <TabsContent value="top" className="space-y-4 mt-6">
              <Input
                placeholder="Shoulder width"
                value={measurements.top_shoulder}
                onChange={(e) =>
                  handleMeasurementChange("top_shoulder", e.target.value)
                }
              />
              <Input
                placeholder="Arm length"
                value={measurements.top_arm}
                onChange={(e) =>
                  handleMeasurementChange("top_arm", e.target.value)
                }
              />
              <Input
                placeholder="Body length"
                value={measurements.top_length}
                onChange={(e) =>
                  handleMeasurementChange("top_length", e.target.value)
                }
              />
            </TabsContent>

            <TabsContent value="bottom" className="space-y-4 mt-6">
              <Input
                placeholder="Waist"
                value={measurements.bottom_waist}
                onChange={(e) =>
                  handleMeasurementChange("bottom_waist", e.target.value)
                }
              />
              <Input
                placeholder="Length"
                value={measurements.bottom_length}
                onChange={(e) =>
                  handleMeasurementChange("bottom_length", e.target.value)
                }
              />
            </TabsContent>

            <TabsContent value="shoe" className="space-y-4 mt-6">
              <Input
                placeholder="Shoe length"
                value={measurements.shoe_length}
                onChange={(e) =>
                  handleMeasurementChange("shoe_length", e.target.value)
                }
              />
              <Input
                placeholder="Shoe width"
                value={measurements.shoe_width}
                onChange={(e) =>
                  handleMeasurementChange("shoe_width", e.target.value)
                }
              />
            </TabsContent>
          </Tabs>

          <Button className="w-full mt-8">Find My Size</Button>
        </Card>
      </div>
    </main>
  )
}

export default function SizingPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SizingContent />
    </Suspense>
  )
}
