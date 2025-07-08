"use client"

import type React from "react"

import { useState, useRef } from "react"
import {
  Upload,
  FileText,
  CheckCircle,
  AlertTriangle,
  Sparkles,
  X,
  Plus,
  Pause,
  Play,
  Download,
  Eye,
  Clock,
  Shield,
  QrCode,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface FileWithStatus {
  file: File
  id: string
  status: "pending" | "processing" | "success" | "error"
  progress: number
  error?: string
  extractedData?: {
    studentName: string
    diplomaType: string
    university: string
  }
}

export default function SoumissionMassePage() {
  const [files, setFiles] = useState<FileWithStatus[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)
  const [isCompleted, setIsCompleted] = useState(false)
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isReadyForSubmission, setIsReadyForSubmission] = useState(false)

  const handleFileChange = (newFiles: FileList) => {
    const fileArray = Array.from(newFiles).map((file) => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      status: "pending" as const,
      progress: 0,
    }))
    setFiles((prev) => [...prev, ...fileArray])
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    if (e.dataTransfer.files) {
      handleFileChange(e.dataTransfer.files)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id))
  }

  const processFiles = async () => {
    setIsProcessing(true)
    setIsPaused(false)
    setProcessingProgress(0)

    for (let i = 0; i < files.length; i++) {
      if (isPaused) break

      // Mettre à jour le statut du fichier en cours
      setFiles((prev) => prev.map((f) => (f.id === files[i].id ? { ...f, status: "processing", progress: 0 } : f)))

      // Simuler le traitement avec progression
      for (let progress = 0; progress <= 100; progress += 10) {
        if (isPaused) break

        setFiles((prev) => prev.map((f) => (f.id === files[i].id ? { ...f, progress } : f)))
        await new Promise((resolve) => setTimeout(resolve, 100))
      }

      if (!isPaused) {
        // Simuler succès/échec aléatoire
        const isSuccess = Math.random() > 0.2 // 80% de succès
        const extractedData = isSuccess
          ? {
              studentName: `Étudiant ${i + 1}`,
              diplomaType: ["Licence", "Master", "Doctorat"][Math.floor(Math.random() * 3)],
              university: "Université Félix Houphouët-Boigny",
            }
          : undefined

        setFiles((prev) =>
          prev.map((f) =>
            f.id === files[i].id
              ? {
                  ...f,
                  status: isSuccess ? "success" : "error",
                  progress: 100,
                  error: isSuccess ? undefined : "Erreur lors de l'extraction des données",
                  extractedData,
                }
              : f,
          ),
        )

        // Mettre à jour la progression globale
        setProcessingProgress(((i + 1) / files.length) * 100)
      }
    }

    if (!isPaused) {
      setIsProcessing(false)
      setIsCompleted(true)
      setIsReadyForSubmission(true) // Nouveau : prêt pour révision
      // Supprimer le setTimeout qui affichait automatiquement le message de succès
    }
  }

  const pauseProcessing = () => {
    setIsPaused(true)
    setIsProcessing(false)
  }

  const resumeProcessing = () => {
    setIsPaused(false)
    processFiles()
  }

  const resetProcess = () => {
    setFiles([])
    setIsProcessing(false)
    setIsPaused(false)
    setProcessingProgress(0)
    setIsCompleted(false)
    setShowSuccessMessage(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "pending":
        return { badge: "bg-gray-500 text-white", color: "text-gray-500", label: "En attente" }
      case "processing":
        return {
          badge: "bg-gradient-to-r from-tech-purple to-blue-600 text-white shadow-lg",
          color: "text-tech-purple",
          label: "En cours",
        }
      case "success":
        return {
          badge: "bg-gradient-to-r from-validation-green to-green-500 text-white shadow-lg",
          color: "text-validation-green",
          label: "Traité",
        }
      case "error":
        return {
          badge: "bg-gradient-to-r from-alert-red to-red-500 text-white shadow-lg",
          color: "text-alert-red",
          label: "Erreur",
        }
      default:
        return { badge: "bg-gray-500 text-white", color: "text-gray-500", label: "Inconnu" }
    }
  }

  const successCount = files.filter((f) => f.status === "success").length
  const errorCount = files.filter((f) => f.status === "error").length
  const processingCount = files.filter((f) => f.status === "processing").length

  const submitDiplomas = async () => {
    setIsReadyForSubmission(false)
    // Simuler l'envoi des diplômes
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setShowSuccessMessage(true)
  }

  // Message de succès après soumission
  if (showSuccessMessage) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Header Success */}
          <div className="text-center space-y-4 animate-fadeIn">
            <div className="bg-gradient-to-r from-validation-green to-green-500 p-4 rounded-2xl w-fit mx-auto shadow-xl">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold gradient-text">Soumission Terminée</h1>
            <p className="text-xl text-gray-600">Vos diplômes ont été traités avec succès</p>
          </div>

          {/* Success Message Card */}
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm animate-slideIn">
            <CardContent className="p-8">
              {/* Main Success Message */}
              <div className="flex items-start gap-4 mb-8">
                <div className="bg-gradient-to-r from-validation-green to-green-500 p-3 rounded-2xl shadow-lg">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-dark-blue mb-2">Demandes envoyées avec succès</h2>
                  <p className="text-lg text-gray-600">
                    Vos {successCount} diplômes sont en cours de validation par notre équipe
                  </p>
                </div>
              </div>

              {/* Next Steps */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200 mb-8">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl shadow-lg">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-dark-blue mb-4">Prochaines étapes</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-tech-purple to-blue-600 rounded-full"></div>
                        <span className="text-gray-700">Validation des informations extraites (24-48h)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-tech-purple to-blue-600 rounded-full"></div>
                        <span className="text-gray-700">Inscription sécurisée dans la blockchain</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-tech-purple to-blue-600 rounded-full"></div>
                        <span className="text-gray-700">Génération des QR codes uniques pour impression</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Cards */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-2 rounded-lg shadow-lg">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-amber-800 text-lg">Temps estimé</span>
                  </div>
                  <p className="text-2xl font-bold text-amber-700">24-48 heures</p>
                  <p className="text-sm text-amber-600 mt-1">Pour {successCount} diplômes</p>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-gradient-to-r from-validation-green to-green-500 p-2 rounded-lg shadow-lg">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <span className="font-bold text-green-800 text-lg">Statut</span>
                  </div>
                  <p className="text-2xl font-bold text-green-700">En cours de traitement</p>
                  <p className="text-sm text-green-600 mt-1">Validation en cours</p>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200 mb-8">
                <h3 className="font-bold text-dark-blue mb-4 text-lg">Résumé de la soumission</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-tech-purple">{files.length}</div>
                    <div className="text-sm text-gray-600">Total soumis</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-validation-green">{successCount}</div>
                    <div className="text-sm text-gray-600">Traités avec succès</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-alert-red">{errorCount}</div>
                    <div className="text-sm text-gray-600">Erreurs</div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={resetProcess}
                  variant="outline"
                  className="bg-white/80 border-gray-300 hover:bg-gray-50 px-8"
                >
                  Nouvelle soumission
                </Button>
                <Button
                  asChild
                  className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern px-8"
                >
                  <Link href="/universite/historique">Voir l'historique</Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-fadeIn">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg shadow-lg">
                  <QrCode className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-blue mb-2">Notification automatique</h3>
                  <p className="text-gray-700 text-sm">
                    Vous recevrez une notification par email dès que vos diplômes seront validés et que les QR codes
                    seront prêts pour téléchargement et impression.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (isReadyForSubmission) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-4 animate-fadeIn">
            <div className="bg-gradient-to-r from-tech-purple to-blue-600 p-4 rounded-2xl w-fit mx-auto shadow-xl">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold gradient-text">Traitement Terminé</h1>
            <p className="text-xl text-gray-600">Vérifiez les résultats avant la soumission finale</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-slideIn">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">{files.length}</div>
                <div className="text-sm text-gray-600">Total</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm border-l-4 border-l-validation-green">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-validation-green mb-2">{successCount}</div>
                <div className="text-sm text-gray-600">Traités avec succès</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm border-l-4 border-l-alert-red">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-alert-red mb-2">{errorCount}</div>
                <div className="text-sm text-gray-600">Erreurs</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm border-l-4 border-l-tech-purple">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-tech-purple mb-2">
                  {Math.round((successCount / files.length) * 100)}%
                </div>
                <div className="text-sm text-gray-600">Taux de Réussite</div>
              </CardContent>
            </Card>
          </div>

          {/* Submission Confirmation */}
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm animate-slideIn">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-dark-blue">
                <Shield className="h-6 w-6 text-tech-purple" />
                Confirmation de Soumission
              </CardTitle>
              <CardDescription>
                Vérifiez les résultats ci-dessous et confirmez la soumission de vos {successCount} diplômes traités avec
                succès
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200 mb-6">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-xl shadow-lg">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-dark-blue mb-3">Que se passe-t-il après la soumission ?</h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-tech-purple to-blue-600 rounded-full"></div>
                        <span className="text-gray-700">Validation manuelle par notre équipe (24-48h)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-tech-purple to-blue-600 rounded-full"></div>
                        <span className="text-gray-700">Inscription sécurisée dans la blockchain</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-gradient-to-r from-tech-purple to-blue-600 rounded-full"></div>
                        <span className="text-gray-700">Génération des QR codes pour impression</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => setIsReadyForSubmission(false)}
                  variant="outline"
                  className="bg-white/80 border-gray-300 hover:bg-gray-50 px-8"
                >
                  Voir les Détails
                </Button>
                <Button
                  onClick={submitDiplomas}
                  className="bg-gradient-to-r from-validation-green to-green-500 hover:from-validation-green/90 hover:to-green-500/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern px-8"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Soumettre {successCount} Diplôme{successCount > 1 ? "s" : ""}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Preview of Successful Files */}
          <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-fadeIn">
            <CardHeader>
              <CardTitle>Aperçu des Diplômes à Soumettre</CardTitle>
              <CardDescription>Liste des {successCount} diplômes traités avec succès</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {files
                  .filter((f) => f.status === "success")
                  .map((fileItem, index) => (
                    <div
                      key={fileItem.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle className="h-5 w-5 text-validation-green" />
                        <div>
                          <p className="font-medium text-dark-blue text-sm">{fileItem.file.name}</p>
                          {fileItem.extractedData && (
                            <p className="text-xs text-gray-600">
                              {fileItem.extractedData.studentName} - {fileItem.extractedData.diplomaType}
                            </p>
                          )}
                        </div>
                      </div>
                      <Badge className="bg-gradient-to-r from-validation-green to-green-500 text-white">Prêt</Badge>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (isCompleted && !showSuccessMessage && !isReadyForSubmission) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-4 animate-fadeIn">
            <div className="bg-gradient-to-r from-validation-green to-green-500 p-4 rounded-full w-fit mx-auto shadow-xl">
              <CheckCircle className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold gradient-text">Traitement Terminé</h1>
            <p className="text-xl text-gray-600">Résumé du traitement de vos {files.length} diplômes</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-slideIn">
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold gradient-text mb-2">{files.length}</div>
                <div className="text-sm text-gray-600">Total</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm border-l-4 border-l-validation-green">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-validation-green mb-2">{successCount}</div>
                <div className="text-sm text-gray-600">Traités</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm border-l-4 border-l-alert-red">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-alert-red mb-2">{errorCount}</div>
                <div className="text-sm text-gray-600">Erreurs</div>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm border-l-4 border-l-tech-purple">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-tech-purple mb-2">
                  {Math.round((successCount / files.length) * 100)}%
                </div>
                <div className="text-sm text-gray-600">Taux de Réussite</div>
              </CardContent>
            </Card>
          </div>

          {/* Results List */}
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Résultats Détaillés</CardTitle>
              <CardDescription>Liste complète des fichiers traités</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {files.map((fileItem, index) => {
                  const statusConfig = getStatusConfig(fileItem.status)
                  return (
                    <div
                      key={fileItem.id}
                      className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50/50 transition-colors"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center gap-4">
                        <FileText className="h-6 w-6 text-tech-purple" />
                        <div>
                          <p className="font-medium text-dark-blue">{fileItem.file.name}</p>
                          <p className="text-sm text-gray-500">{(fileItem.file.size / 1024 / 1024).toFixed(2)} MB</p>
                          {fileItem.extractedData && (
                            <p className="text-sm text-gray-600 mt-1">
                              {fileItem.extractedData.studentName} - {fileItem.extractedData.diplomaType}
                            </p>
                          )}
                          {fileItem.error && <p className="text-sm text-alert-red mt-1">{fileItem.error}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {fileItem.status === "success" && (
                          <>
                            <Button variant="outline" size="sm" className="bg-white/80">
                              <Eye className="h-4 w-4 mr-2" />
                              Voir
                            </Button>
                            <Button variant="outline" size="sm" className="bg-white/80">
                              <Download className="h-4 w-4 mr-2" />
                              PDF
                            </Button>
                          </>
                        )}
                        <Badge className={statusConfig.badge}>{statusConfig.label}</Badge>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center gap-4 animate-fadeIn">
            <Button
              onClick={() => setIsReadyForSubmission(true)}
              className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg btn-modern"
            >
              Réviser et Soumettre
            </Button>
            <Button asChild variant="outline" className="bg-white/80">
              <Link href="/universite/historique">Voir l'Historique</Link>
            </Button>
            <Button asChild variant="outline" className="bg-white/80">
              <Link href="/universite/dashboard">Tableau de Bord</Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-tech-purple/10 to-blue-500/10 rounded-full border border-tech-purple/20 mb-4">
            <Upload className="h-4 w-4 text-tech-purple" />
            <span className="text-sm font-medium text-tech-purple">Traitement en Masse</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold gradient-text">Soumission en Masse</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Téléchargez et traitez plusieurs diplômes simultanément avec notre IA avancée
          </p>
        </div>

        <div className="flex justify-end animate-slideIn">
          <div className="flex items-center gap-4">
            {/* Bouton actuel - Soumission en Masse */}
            <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-tech-purple to-blue-600 rounded-2xl shadow-lg">
              <Upload className="h-5 w-5 text-white" />
              <span className="text-white font-semibold">Soumission en Masse</span>
            </div>

            {/* Bouton de navigation - Ajouter un Diplôme */}
            <Button
              asChild
              variant="outline"
              className="bg-white/90 backdrop-blur-sm border-2 border-gray-200 hover:border-tech-purple/50 hover:bg-tech-purple/5 rounded-2xl px-6 py-3 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <Link href="/universite/ajouter" className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-gray-600 group-hover:text-tech-purple transition-colors" />
                <span className="font-semibold text-gray-700 group-hover:text-tech-purple transition-colors">
                  Ajouter un Diplôme
                </span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Instructions */}
        <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm animate-fadeIn">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-dark-blue">
              <Sparkles className="h-6 w-6 text-tech-purple" />
              Instructions de Soumission
            </CardTitle>
            <CardDescription>Suivez ces étapes pour un traitement optimal</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: "1",
                  title: "Sélectionnez les fichiers",
                  description: "Choisissez tous les PDF de diplômes à traiter",
                  color: "from-tech-purple to-blue-600",
                },
                {
                  step: "2",
                  title: "Vérifiez la liste",
                  description: "Supprimez les fichiers non désirés",
                  color: "from-blue-600 to-purple-600",
                },
                {
                  step: "3",
                  title: "Lancez le traitement",
                  description: "L'IA traitera tous les fichiers automatiquement",
                  color: "from-purple-600 to-pink-600",
                },
              ].map((instruction, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div
                    className={`bg-gradient-to-r ${instruction.color} text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shadow-lg`}
                  >
                    {instruction.step}
                  </div>
                  <div>
                    <p className="font-semibold text-dark-blue mb-1">{instruction.title}</p>
                    <p className="text-sm text-gray-600">{instruction.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* File Upload */}
        <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm animate-slideIn">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-dark-blue">
              <Upload className="h-6 w-6" />
              Sélection des Fichiers
            </CardTitle>
            <CardDescription>Sélectionnez plusieurs fichiers PDF de diplômes</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer ${
                isDragOver
                  ? "border-tech-purple bg-tech-purple/5 scale-105"
                  : "border-gray-300 hover:border-tech-purple/50 hover:bg-tech-purple/5"
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf"
                multiple
                className="hidden"
                onChange={(e) => e.target.files && handleFileChange(e.target.files)}
                disabled={isProcessing}
              />

              <div className="space-y-4">
                <div className="bg-gradient-to-r from-tech-purple to-blue-600 p-6 rounded-2xl w-fit mx-auto shadow-xl">
                  <Upload className="h-16 w-16 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-xl text-dark-blue">Cliquez pour sélectionner les fichiers</p>
                  <p className="text-gray-600">ou glissez-déposez plusieurs fichiers PDF ici</p>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-r from-tech-purple/5 to-blue-500/5 p-6 rounded-xl border border-tech-purple/20">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-tech-purple to-blue-600 p-2 rounded-lg shadow-lg">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-dark-blue mb-2">Traitement automatique par IA</p>
                  <p className="text-gray-700">
                    Chaque diplôme sera analysé individuellement pour extraire toutes les informations nécessaires : nom
                    de l'étudiant, type de diplôme, université, date d'obtention, etc.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Files List */}
        {files.length > 0 && (
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm animate-slideIn">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Fichiers Sélectionnés ({files.length})</CardTitle>
                  <CardDescription>Gérez votre liste de diplômes avant le traitement</CardDescription>
                </div>
                {!isProcessing && !isCompleted && (
                  <Button onClick={() => setFiles([])} variant="outline" size="sm" className="bg-white/80">
                    Tout supprimer
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {files.map((fileItem, index) => {
                  const statusConfig = getStatusConfig(fileItem.status)
                  return (
                    <div
                      key={fileItem.id}
                      className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50/50 transition-colors"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-center gap-4">
                        <FileText className="h-6 w-6 text-tech-purple" />
                        <div className="flex-1">
                          <p className="font-medium text-dark-blue">{fileItem.file.name}</p>
                          <p className="text-sm text-gray-500">{(fileItem.file.size / 1024 / 1024).toFixed(2)} MB</p>
                          {fileItem.status === "processing" && (
                            <div className="mt-2">
                              <Progress value={fileItem.progress} className="w-full h-2" />
                              <p className="text-xs text-gray-500 mt-1">{fileItem.progress}% terminé</p>
                            </div>
                          )}
                          {fileItem.extractedData && (
                            <p className="text-sm text-gray-600 mt-1">
                              {fileItem.extractedData.studentName} - {fileItem.extractedData.diplomaType}
                            </p>
                          )}
                          {fileItem.error && <p className="text-sm text-alert-red mt-1">{fileItem.error}</p>}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={statusConfig.badge}>{statusConfig.label}</Badge>
                        {!isProcessing && fileItem.status === "pending" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeFile(fileItem.id)}
                            className="bg-white/80"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Processing Progress */}
        {isProcessing && (
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm animate-slideIn">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-dark-blue">
                <Sparkles className="h-6 w-6 text-tech-purple animate-pulse" />
                Traitement en Cours
              </CardTitle>
              <CardDescription>
                {processingCount > 0
                  ? `${processingCount} fichier(s) en cours de traitement`
                  : "Préparation du traitement..."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progression globale</span>
                    <span>{Math.round(processingProgress)}%</span>
                  </div>
                  <Progress value={processingProgress} className="w-full h-4" />
                </div>

                <div className="flex justify-center gap-4">
                  <Button onClick={pauseProcessing} variant="outline" className="bg-white/80">
                    <Pause className="h-4 w-4 mr-2" />
                    Pause
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Paused State */}
        {isPaused && (
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm border-l-4 border-l-amber-500 animate-fadeIn">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Pause className="h-6 w-6 text-amber-500" />
                  <div>
                    <p className="font-semibold text-dark-blue">Traitement en pause</p>
                    <p className="text-sm text-gray-600">Cliquez sur "Reprendre" pour continuer</p>
                  </div>
                </div>
                <Button
                  onClick={resumeProcessing}
                  className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg btn-modern"
                >
                  <Play className="h-4 w-4 mr-2" />
                  Reprendre
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        {files.length > 0 && !isProcessing && !isPaused && !isCompleted && (
          <div className="flex justify-center gap-4 animate-slideIn">
            <Button
              onClick={processFiles}
              className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern px-8"
              disabled={files.length === 0}
            >
              <Plus className="h-4 w-4 mr-2" />
              Traiter {files.length} Diplôme{files.length > 1 ? "s" : ""}
            </Button>
            <Button variant="outline" onClick={resetProcess} className="bg-white/80">
              Réinitialiser
            </Button>
          </div>
        )}

        {/* Requirements */}
        <div className="bg-amber-50 p-6 rounded-xl border border-amber-200 animate-fadeIn">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-amber-800 mb-2">Recommandations pour un traitement optimal :</p>
              <ul className="space-y-1 text-sm text-amber-700">
                <li>• Chaque fichier doit être au format PDF et ne pas dépasser 10 MB</li>
                <li>• Assurez-vous que tous les documents sont lisibles et contiennent les signatures nécessaires</li>
                <li>• Le traitement peut prendre plusieurs minutes selon le nombre de fichiers</li>
                <li>• Ne fermez pas cette page pendant le traitement</li>
                <li>• Une connexion internet stable est recommandée</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
