"use client"

import { useState } from "react"
import { PrivacyFeeModal } from "@/components/privacy-fee-modal"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  const [showModal, setShowModal] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">InfinityBooks</h1>
        <p className="text-lg text-gray-600 mb-8">Sua biblioteca digital infinita</p>
        <Button onClick={() => setShowModal(true)} className="bg-primary hover:bg-primary/90 text-primary-foreground">
          Acessar Plataforma
        </Button>
      </div>

      <PrivacyFeeModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}
