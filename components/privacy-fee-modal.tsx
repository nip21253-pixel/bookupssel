"use client"

import { useState } from "react"
import { X, Shield, Lock, BookOpen, CheckCircle, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface PrivacyFeeModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PrivacyFeeModal({ isOpen, onClose }: PrivacyFeeModalProps) {
  const [isProcessing, setIsProcessing] = useState(false)

  if (!isOpen) return null

  const handlePayment = () => {
    window.open("https://seguropagamentos.com.br/TaxaInfinityBooks", "_blank")
  }

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto">
      <Card className="w-full max-w-sm sm:max-w-md lg:max-w-2xl bg-white shadow-2xl border-0 relative animate-in fade-in-0 zoom-in-95 duration-300 my-4">
        <button
          onClick={onClose}
          className="absolute right-2 top-2 sm:right-4 sm:top-4 p-1.5 sm:p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
        >
          <X className="h-4 w-4 text-gray-500" />
        </button>

        <div className="p-3 sm:p-4 lg:p-6">
          {/* Header - Otimizado para mobile */}
          <div className="text-center mb-4 sm:mb-6">
            <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-primary/10 rounded-full mb-2 sm:mb-3">
              <Shield className="h-5 w-5 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-primary" />
            </div>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 text-balance leading-tight px-2">
              🔒 Taxa de Ativação InfinityBooks
            </h2>
            <p className="text-xs sm:text-sm lg:text-base text-gray-600 text-balance px-1 sm:px-2 leading-relaxed">
              <strong>Parabéns!</strong> Você adquiriu a InfinityBooks. Para liberar seu acesso completo, é necessário
              pagar uma taxa única de ativação.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="flex items-start gap-2 sm:gap-3">
              <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-blue-800 text-xs sm:text-sm lg:text-base mb-1">
                  🔐 Taxa de Privacidade dos Livros
                </h3>
                <p className="text-xs sm:text-sm text-blue-700 leading-relaxed">
                  Esta taxa única de <strong>R$ 19,90</strong> serve para cobrir os gastos operacionais do seu
                  <strong> acesso vitalício</strong> à plataforma InfinityBooks. Ela garante a privacidade e segurança
                  dos seus dados de leitura, além de manter nossos servidores funcionando para oferecer acesso ilimitado
                  à nossa biblioteca completa.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="flex items-start gap-2 sm:gap-3">
              <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-800 text-xs sm:text-sm lg:text-base mb-1">
                  ✅ Libere Seu Acesso ao InfinityBooks
                </h3>
                <p className="text-xs sm:text-sm text-green-700 leading-relaxed">
                  Após o pagamento desta taxa única, você terá acesso completo e vitalício à plataforma InfinityBooks
                  com mais de <strong>10 milhões de livros</strong>. Esta taxa cobre todos os custos de manutenção,
                  segurança e privacidade dos seus dados para sempre.
                </p>
              </div>
            </div>
          </div>

          {/* Benefits Grid - Melhor responsividade */}
          <div className="grid gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
              <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-orange-50 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Lock className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-0.5 text-xs sm:text-sm">Acesso Vitalício</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">Pague uma vez, use para sempre</p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-orange-50 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-0.5 text-xs sm:text-sm">10+ Milhões de Livros</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">Biblioteca completa liberada</p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-orange-50 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Shield className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-0.5 text-xs sm:text-sm">Privacidade Total</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">Seus dados protegidos sempre</p>
                </div>
              </div>

              <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-orange-50 rounded-lg">
                <div className="flex-shrink-0 w-6 h-6 sm:w-8 sm:h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-0.5 text-xs sm:text-sm">Acesso Instantâneo</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">Liberação imediata após pagamento</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Section - Otimizado para mobile */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-3 sm:p-4 lg:p-6 mb-4 sm:mb-6 border-2 border-primary/30 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-bl-lg font-bold">
              TAXA ÚNICA
            </div>
            <div className="text-center pt-2">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1">R$ 19,90</div>
              <p className="text-xs sm:text-sm text-gray-600 mb-3">Taxa única de ativação e privacidade</p>

              <div className="text-xs sm:text-sm text-gray-600 space-y-1 bg-white/50 rounded-lg p-2 sm:p-3">
                <p className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                  <span>Cobre gastos do acesso vitalício</span>
                </p>
                <p className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                  <span>Privacidade dos seus livros garantida</span>
                </p>
                <p className="flex items-center justify-center gap-2">
                  <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-green-600" />
                  <span>Libera acesso completo ao InfinityBooks</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <div className="flex items-start gap-2 sm:gap-3 text-amber-800">
              <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse flex-shrink-0 mt-1.5 sm:mt-2"></div>
              <div>
                <p className="text-xs sm:text-sm font-bold mb-1">⏰ ATENÇÃO: Ative Seu Acesso Agora!</p>
                <p className="text-xs sm:text-sm leading-relaxed">
                  Esta taxa única de <strong>R$ 19,90</strong> libera seu acesso vitalício ao InfinityBooks. Sem ela,
                  você não conseguirá acessar nossa biblioteca completa de mais de 10 milhões de livros.
                </p>
              </div>
            </div>
          </div>

          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base lg:text-lg py-3 sm:py-4 lg:py-6 rounded-xl font-bold shadow-lg hover:shadow-xl transition-all duration-200 mb-3 sm:mb-4"
          >
            <div className="flex items-center justify-center gap-2">
              <Lock className="h-4 w-4 sm:h-5 sm:w-5" />
              <span>Pagar R$ 19,90 e Liberar Acesso</span>
            </div>
          </Button>

          {/* Trust Indicators - Otimizado para mobile */}
          <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4 text-xs text-gray-500 flex-wrap">
            <div className="flex items-center gap-1">
              <Lock className="h-3 w-3" />
              <span>Pagamento Seguro</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <div className="flex items-center gap-1">
              <Shield className="h-3 w-3" />
              <span>SSL Certificado</span>
            </div>
            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
            <span>Dados Protegidos</span>
          </div>

          {/* Legal Text - Otimizado para mobile */}
          <p className="text-xs text-gray-400 text-center leading-relaxed px-1 sm:px-2">
            Ao prosseguir, você concorda com nossos{" "}
            <a href="#" className="text-primary hover:underline">
              Termos de Uso
            </a>{" "}
            e{" "}
            <a href="#" className="text-primary hover:underline">
              Política de Privacidade
            </a>
            . Taxa única de ativação para acesso vitalício e privacidade dos livros.
          </p>
        </div>
      </Card>
    </div>
  )
}
