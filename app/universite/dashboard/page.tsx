"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Plus, FileText, CheckCircle, Clock, TrendingUp, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function DashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const auth = localStorage.getItem("university_auth")
    if (!auth) {
      router.push("/universite/login")
    } else {
      setIsAuthenticated(true)
    }
  }, [router])

  if (!isAuthenticated) {
    return <div>Chargement...</div>
  }

  const stats = [
    {
      title: "Diplômes Soumis",
      value: "24",
      icon: FileText,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      iconBg: "bg-purple-100",
    },
    {
      title: "Diplômes Validés",
      value: "18",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-100",
    },
    {
      title: "En Attente",
      value: "4",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      iconBg: "bg-orange-100",
    },
    {
      title: "Taux de Validation",
      value: "75%",
      icon: TrendingUp,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-100",
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
            <p className="text-gray-600 mt-1">Gérez vos soumissions de diplômes et suivez leur validation</p>
          </div>
          <div className="flex gap-3">
            <Button
              asChild
              variant="outline"
              className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 h-10"
            >
              <Link href="/universite/soumission-masse" className="flex items-center gap-2">
                <Upload className="h-4 w-4" />
                <span>Soumission en Masse</span>
              </Link>
            </Button>

            <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 h-10">
              <Link href="/universite/ajouter" className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                <span>Ajouter un Diplôme</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white border-0 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-2">{stat.title}</p>
                    <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${stat.iconBg}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-white border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Plus className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Ajouter un Diplôme</h3>
                  <p className="text-sm text-gray-600">Soumettez un nouveau diplôme pour validation</p>
                </div>
              </div>
              <Button asChild className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                <Link href="/universite/ajouter">Commencer</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Upload className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Soumission en Masse</h3>
                  <p className="text-sm text-gray-600">Traitez plusieurs diplômes simultanément</p>
                </div>
              </div>
              <Button
                asChild
                variant="outline"
                className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Link href="/universite/soumission-masse">Accéder</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-white border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Diplômes Validés</h3>
                  <p className="text-sm text-gray-600">Consultez les diplômes certifiés</p>
                </div>
              </div>
              <Button
                asChild
                variant="outline"
                className="w-full bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Link href="/universite/validation">Voir les Validés</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="bg-white border-0 shadow-sm">
          <CardContent className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Activité Récente</h3>
              <p className="text-sm text-gray-600">Dernières actions sur vos diplômes</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                <div className="p-2 bg-green-100 rounded-full">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Diplôme de Kouamé Jean-Marc validé</p>
                  <p className="text-sm text-gray-500">Il y a 2 heures</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-orange-50 rounded-lg">
                <div className="p-2 bg-orange-100 rounded-full">
                  <Clock className="h-5 w-5 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Diplôme de Bamba Fatou en cours de validation</p>
                  <p className="text-sm text-gray-500">Il y a 1 jour</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-purple-50 rounded-lg">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Upload className="h-5 w-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">Soumission en masse de 5 diplômes</p>
                  <p className="text-sm text-gray-500">Il y a 2 jours</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
