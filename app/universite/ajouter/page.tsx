"use client"

import { CardFooter } from "@/components/ui/card"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, FileText, CheckCircle, AlertTriangle, Clock, Sparkles, X, Eye, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"

interface FilePreview {
  file: File
  preview: string
  extractedData?: {
    studentName: string
    diplomaType: string
    university: string
    graduationDate: string
  }
}

export default function AjouterPage() {
  const [filePreview, setFilePreview] = useState<FilePreview | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isExtracting, setIsExtracting] = useState(false)
  const [extractionProgress, setExtractionProgress] = useState(0)
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (file: File) => {
    if (file && file.type === "application/pdf") {
      const preview: FilePreview = {
        file,
        preview: URL.createObjectURL(file),
      }
      setFilePreview(preview)
      simulateExtraction(preview)
    }
  }

  const simulateExtraction = (preview: FilePreview) => {
    setIsExtracting(true)
    setExtractionProgress(0)

    const interval = setInterval(() => {
      setExtractionProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsExtracting(false)

          // Simulation des données extraites
          const extractedData = {
            studentName: "Kouamé Jean-Marc",
            diplomaType: "Master en Informatique",
            university: "Université Félix Houphouët-Boigny",
            graduationDate: "2023-07-15",
          }

          setFilePreview((prev) => (prev ? { ...prev, extractedData } : null))
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    if (files[0]) {
      handleFileChange(files[0])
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 2000)
  }

  const resetForm = () => {
    setFilePreview(null)
    setIsSubmitted(false)
    setIsExtracting(false)
    setExtractionProgress(0)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-tech-purple/10 to-blue-500/10 rounded-full border border-tech-purple/20 mb-4">
            <Sparkles className="h-4 w-4 text-tech-purple" />
            <span className="text-sm font-medium text-tech-purple">Soumission Intelligente</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold gradient-text">Soumettre un Diplôme</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre IA extrait automatiquement toutes les informations de votre diplôme PDF
          </p>
        </div>

        <div className="flex justify-end animate-slideIn">
          <Button asChild variant="outline" className="bg-white/80 border-tech-purple/30 hover:bg-tech-purple/5">
            <Link href="/universite/soumission-masse">Soumission en Masse</Link>
          </Button>
        </div>

        {isSubmitted ? (
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm border-l-4 border-l-validation-green animate-fadeIn">
            <CardHeader className="bg-gradient-to-r from-validation-green/5 to-green-500/5">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-r from-validation-green to-green-500 p-3 rounded-xl shadow-lg">
                  <CheckCircle className="h-8 w-8 text-white" />
                </div>
                <div>
                  <CardTitle className="text-2xl text-dark-blue">Demande envoyée avec succès</CardTitle>
                  <CardDescription className="text-lg">
                    Votre diplôme est en cours de validation par notre équipe
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-6 space-y-6">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg shadow-lg">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-dark-blue mb-2">Prochaines étapes</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-tech-purple rounded-full"></div>
                        Validation des informations extraites (24-48h)
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-tech-purple rounded-full"></div>
                        Inscription sécurisée dans la blockchain
                      </li>
                      <li className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-tech-purple rounded-full"></div>
                        Génération du QR code unique pour impression
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-amber-600" />
                    <span className="font-medium text-amber-800">Temps estimé</span>
                  </div>
                  <p className="text-amber-700">24-48 heures</p>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-200">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    <span className="font-medium text-green-800">Statut</span>
                  </div>
                  <p className="text-green-700">En cours de traitement</p>
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex justify-end gap-3 bg-gray-50/50">
              <Button variant="outline" onClick={resetForm} className="bg-white/80">
                Nouvelle soumission
              </Button>
              <Button
                asChild
                className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg btn-modern"
              >
                <Link href="/universite/historique">Voir l'historique</Link>
              </Button>
            </CardFooter>
          </Card>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Upload Section */}
            <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm animate-fadeIn">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-dark-blue">
                  <Upload className="h-6 w-6" />
                  Téléchargement du Diplôme
                </CardTitle>
                <CardDescription className="text-lg">
                  Glissez-déposez votre fichier PDF ou cliquez pour sélectionner
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-6">
                <div className="bg-gradient-to-r from-tech-purple/5 to-blue-500/5 p-6 rounded-xl border border-tech-purple/20">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-r from-tech-purple to-blue-600 p-2 rounded-lg shadow-lg">
                      <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark-blue mb-2">Intelligence Artificielle Avancée</h3>
                      <p className="text-gray-700">
                        Notre technologie d'IA analyse automatiquement votre document pour extraire toutes les
                        informations pertinentes : nom de l'étudiant, type de diplôme, université, date d'obtention,
                        etc.
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 cursor-pointer ${
                    isDragOver
                      ? "border-tech-purple bg-tech-purple/5 scale-105"
                      : filePreview
                        ? "border-validation-green bg-validation-green/5"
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
                    className="hidden"
                    onChange={(e) => e.target.files?.[0] && handleFileChange(e.target.files[0])}
                    required
                  />

                  {filePreview ? (
                    <div className="space-y-4 animate-fadeIn">
                      <div className="bg-gradient-to-r from-validation-green to-green-500 p-4 rounded-2xl w-fit mx-auto shadow-lg">
                        <FileText className="h-12 w-12 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-lg text-dark-blue">{filePreview.file.name}</p>
                        <p className="text-gray-600">{(filePreview.file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          resetForm()
                        }}
                        className="bg-white/80"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Changer de fichier
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-6 rounded-2xl w-fit mx-auto">
                        <Upload className="h-16 w-16 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-xl text-dark-blue">Cliquez pour télécharger</p>
                        <p className="text-gray-600">ou glissez-déposez le fichier PDF ici</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-start gap-3 text-sm text-gray-600 bg-amber-50 p-4 rounded-xl border border-amber-200">
                  <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-amber-800 mb-1">Exigences du fichier :</p>
                    <ul className="space-y-1 text-amber-700">
                      <li>• Format PDF uniquement</li>
                      <li>• Taille maximale : 10 MB</li>
                      <li>• Document lisible avec signatures visibles</li>
                      <li>• Qualité d'image suffisante pour l'extraction IA</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Extraction Progress */}
            {isExtracting && (
              <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm animate-slideIn">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-dark-blue">
                    <Sparkles className="h-6 w-6 text-tech-purple animate-pulse" />
                    Extraction des Données en Cours
                  </CardTitle>
                  <CardDescription>Notre IA analyse votre document...</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Progress value={extractionProgress} className="w-full h-3" />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Analyse en cours...</span>
                      <span>{extractionProgress}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Extracted Data Preview */}
            {filePreview?.extractedData && !isExtracting && (
              <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm border-l-4 border-l-tech-purple animate-fadeIn">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-dark-blue">
                    <CheckCircle className="h-6 w-6 text-validation-green" />
                    Données Extraites par l'IA
                  </CardTitle>
                  <CardDescription>Vérifiez les informations extraites automatiquement</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-gray-600 mb-1">Nom de l'Étudiant</p>
                        <p className="font-semibold text-dark-blue">{filePreview.extractedData.studentName}</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-gray-600 mb-1">Type de Diplôme</p>
                        <p className="font-semibold text-dark-blue">{filePreview.extractedData.diplomaType}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-gray-600 mb-1">Université</p>
                        <p className="font-semibold text-dark-blue">{filePreview.extractedData.university}</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
                        <p className="text-sm font-medium text-gray-600 mb-1">Date d'Obtention</p>
                        <p className="font-semibold text-dark-blue">
                          {new Date(filePreview.extractedData.graduationDate).toLocaleDateString("fr-FR")}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <Button variant="outline" size="sm" className="bg-white/80">
                      <Eye className="h-4 w-4 mr-2" />
                      Prévisualiser PDF
                    </Button>
                    <Button variant="outline" size="sm" className="bg-white/80">
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Submit Button */}
            {filePreview && !isExtracting && (
              <div className="flex justify-end gap-4 animate-slideIn">
                <Button type="button" variant="outline" onClick={resetForm} className="bg-white/80">
                  Annuler
                </Button>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern px-8"
                  disabled={isSubmitting || !filePreview.extractedData}
                >
                  {isSubmitting ? "Soumission en cours..." : "Soumettre le Diplôme"}
                </Button>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  )
}
