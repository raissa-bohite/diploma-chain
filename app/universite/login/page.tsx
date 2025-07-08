"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, University, Lock, User, Shield, Smartphone, Mail, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"

type AuthStep = "login" | "2fa" | "success"

export default function LoginPage() {
  const [currentStep, setCurrentStep] = useState<AuthStep>("login")
  const [showPassword, setShowPassword] = useState(false)
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [twoFactorCode, setTwoFactorCode] = useState(["", "", "", "", "", ""])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [twoFactorMethod, setTwoFactorMethod] = useState<"sms" | "email">("sms")
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    // Simulation de l'authentification
    setTimeout(() => {
      if (credentials.username === "admin" && credentials.password === "password") {
        // Première étape réussie, passer à la 2FA
        setCurrentStep("2fa")
      } else {
        setError("Identifiants incorrects. Veuillez vérifier votre nom d'utilisateur et mot de passe.")
      }
      setIsLoading(false)
    }, 1500)
  }

  const handleTwoFactorSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const code = twoFactorCode.join("")

    if (code.length !== 6) {
      setError("Veuillez saisir le code à 6 chiffres complet.")
      return
    }

    setIsLoading(true)
    setError("")

    // Simulation de la vérification 2FA
    setTimeout(() => {
      if (code === "123456") {
        setCurrentStep("success")
        setTimeout(() => {
          localStorage.setItem("university_auth", "true")
          router.push("/universite/dashboard")
        }, 2000)
      } else {
        setError("Code de vérification incorrect. Veuillez réessayer.")
      }
      setIsLoading(false)
    }, 1500)
  }

  const handleCodeChange = (index: number, value: string) => {
    if (value.length > 1) return

    const newCode = [...twoFactorCode]
    newCode[index] = value
    setTwoFactorCode(newCode)

    // Auto-focus sur le champ suivant
    if (value && index < 5) {
      const nextInput = document.getElementById(`code-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !twoFactorCode[index] && index > 0) {
      const prevInput = document.getElementById(`code-${index - 1}`)
      prevInput?.focus()
    }
  }

  const resendCode = () => {
    setError("")
    // Simulation d'envoi de code
    setTimeout(() => {
      setError("")
    }, 1000)
  }

  if (currentStep === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 backdrop-blur-sm animate-fadeIn">
          <CardContent className="p-8 text-center">
            <div className="bg-gradient-to-r from-validation-green to-green-500 p-4 rounded-full w-fit mx-auto mb-6">
              <Shield className="h-12 w-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-dark-blue mb-4">Connexion Réussie !</h2>
            <p className="text-gray-600 mb-6">Redirection vers votre tableau de bord...</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-validation-green to-green-500 h-2 rounded-full animate-pulse"
                style={{ width: "100%" }}
              ></div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (currentStep === "2fa") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 p-4">
        <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 backdrop-blur-sm animate-slideIn">
          <CardHeader className="text-center pb-4">
            <div className="bg-gradient-to-r from-tech-purple to-blue-600 p-3 rounded-full w-fit mx-auto mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <CardTitle className="text-2xl text-dark-blue">Vérification en Deux Étapes</CardTitle>
            <CardDescription>
              Un code de vérification a été envoyé à votre {twoFactorMethod === "sms" ? "téléphone" : "email"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {error && (
              <Alert className="border-alert-red bg-alert-red/10 animate-fadeIn">
                <AlertDescription className="text-alert-red">{error}</AlertDescription>
              </Alert>
            )}

            {/* Method Selection */}
            <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
              <button
                type="button"
                onClick={() => setTwoFactorMethod("sms")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-300 ${
                  twoFactorMethod === "sms"
                    ? "bg-white text-tech-purple shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <Smartphone className="h-4 w-4" />
                SMS
              </button>
              <button
                type="button"
                onClick={() => setTwoFactorMethod("email")}
                className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all duration-300 ${
                  twoFactorMethod === "email"
                    ? "bg-white text-tech-purple shadow-sm"
                    : "text-gray-600 hover:text-gray-800"
                }`}
              >
                <Mail className="h-4 w-4" />
                Email
              </button>
            </div>

            <form onSubmit={handleTwoFactorSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-center block">Code de Vérification</Label>
                <div className="flex gap-2 justify-center">
                  {twoFactorCode.map((digit, index) => (
                    <Input
                      key={index}
                      id={`code-${index}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleCodeChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-12 h-12 text-center text-lg font-bold border-2 focus:border-tech-purple transition-colors"
                      disabled={isLoading}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern"
                  disabled={isLoading || twoFactorCode.join("").length !== 6}
                >
                  {isLoading ? "Vérification en cours..." : "Vérifier le Code"}
                </Button>

                <div className="text-center space-y-2">
                  <p className="text-sm text-gray-600">Vous n'avez pas reçu le code ?</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={resendCode}
                    className="text-tech-purple border-tech-purple/30 hover:bg-tech-purple/5 bg-transparent"
                  >
                    Renvoyer le code
                  </Button>
                </div>
              </div>
            </form>

            <Button
              variant="outline"
              onClick={() => setCurrentStep("login")}
              className="w-full bg-transparent border-gray-300 hover:bg-gray-50"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à la connexion
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-sm animate-fadeIn">
          <CardHeader className="text-center pb-6">
            <div className="relative mx-auto mb-6">
              <div className="bg-gradient-to-r from-dark-blue to-tech-purple p-4 rounded-2xl shadow-xl">
                <University className="h-10 w-10 text-white" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-dark-blue to-tech-purple rounded-2xl blur-xl opacity-30 animate-pulse"></div>
            </div>
            <CardTitle className="text-3xl font-bold gradient-text">Connexion Université</CardTitle>
            <CardDescription className="text-lg text-gray-600">
              Accédez à votre espace de gestion des diplômes
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <Alert className="border-alert-red bg-alert-red/10 animate-fadeIn">
                  <AlertDescription className="text-alert-red">{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium">
                  Nom d'utilisateur
                </Label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Votre nom d'utilisateur"
                    className="pl-12 h-12 border-0 bg-gray-50/80 focus:bg-white transition-colors shadow-inner"
                    value={credentials.username}
                    onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  Mot de passe
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Votre mot de passe"
                    className="pl-12 pr-12 h-12 border-0 bg-gray-50/80 focus:bg-white transition-colors shadow-inner"
                    value={credentials.password}
                    onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-dark-blue to-tech-purple hover:from-dark-blue/90 hover:to-tech-purple/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern"
                disabled={isLoading}
              >
                {isLoading ? "Connexion en cours..." : "Se connecter"}
              </Button>
            </form>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-200">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-tech-purple mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-dark-blue mb-1">Sécurité Renforcée</p>
                  <p className="text-xs text-gray-600">
                    Votre compte est protégé par une authentification à deux facteurs pour une sécurité maximale.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-light-gray p-4 rounded-xl">
              <p className="text-sm text-gray-600 text-center">
                <strong>Démonstration:</strong> Utilisez "admin" / "password" puis le code "123456"
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
