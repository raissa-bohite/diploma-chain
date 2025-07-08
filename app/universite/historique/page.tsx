"use client"

import type React from "react"
import { useState } from "react"
import {
  Search,
  Filter,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Calendar,
  FileText,
  Eye,
  Download,
  QrCode,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Exemple de données pour l'historique
const historyData = [
  {
    id: "REQ-2023-001",
    studentName: "Kouamé Jean-Marc",
    university: "Université Félix Houphouët-Boigny",
    diplomaType: "Master",
    submissionDate: "2023-07-20",
    status: "validated",
    validationDate: "2023-08-02",
    blockchainId: "0x7f9a8d2e1c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f",
  },
  {
    id: "REQ-2023-002",
    studentName: "Diallo Aminata",
    university: "INP-HB",
    diplomaType: "Diplôme d'Ingénieur",
    submissionDate: "2023-07-15",
    status: "validated",
    validationDate: "2023-07-25",
    blockchainId: "0x8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d",
  },
  {
    id: "REQ-2023-003",
    studentName: "Koné Ibrahim",
    university: "Université Nangui Abrogoua",
    diplomaType: "Licence",
    submissionDate: "2023-07-05",
    status: "validated",
    validationDate: "2023-07-10",
    blockchainId: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
  },
  {
    id: "REQ-2023-004",
    studentName: "Bamba Fatou",
    university: "Université Jean Lorougnon Guédé",
    diplomaType: "Doctorat",
    submissionDate: "2023-08-01",
    status: "pending",
    validationDate: null,
    blockchainId: null,
  },
  {
    id: "REQ-2023-005",
    studentName: "Touré Mamadou",
    university: "Université Félix Houphouët-Boigny",
    diplomaType: "Master",
    submissionDate: "2023-07-28",
    status: "rejected",
    validationDate: "2023-08-05",
    blockchainId: null,
    rejectionReason: "Signature manquante sur le document",
  },
]

function getStatusConfig(status: string) {
  switch (status) {
    case "validated":
      return {
        badge: "bg-gradient-to-r from-validation-green to-green-500 text-white shadow-lg shadow-green-500/25",
        icon: CheckCircle,
        iconColor: "text-validation-green",
        borderColor: "border-l-validation-green",
        bgColor: "bg-gradient-to-r from-validation-green/5 to-green-500/5",
        label: "Validé",
      }
    case "pending":
      return {
        badge: "bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25",
        icon: Clock,
        iconColor: "text-amber-500",
        borderColor: "border-l-amber-500",
        bgColor: "bg-gradient-to-r from-amber-500/5 to-orange-500/5",
        label: "En attente",
      }
    case "rejected":
      return {
        badge: "bg-gradient-to-r from-alert-red to-red-500 text-white shadow-lg shadow-red-500/25",
        icon: XCircle,
        iconColor: "text-alert-red",
        borderColor: "border-l-alert-red",
        bgColor: "bg-gradient-to-r from-alert-red/5 to-red-500/5",
        label: "Rejeté",
      }
    default:
      return {
        badge: "bg-gray-500 text-white",
        icon: Clock,
        iconColor: "text-gray-500",
        borderColor: "border-l-gray-500",
        bgColor: "bg-gray-500/5",
        label: "Inconnu",
      }
  }
}

function generateQRCode(text: string) {
  const size = 200
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")!

  // Fill background
  ctx.fillStyle = "#ffffff"
  ctx.fillRect(0, 0, size, size)

  // Generate pattern based on text hash
  ctx.fillStyle = "#000000"
  const cellSize = size / 25

  for (let i = 0; i < 25; i++) {
    for (let j = 0; j < 25; j++) {
      const hash = text.charCodeAt((i * 25 + j) % text.length)
      if (hash % 2 === 0) {
        ctx.fillRect(i * cellSize, j * cellSize, cellSize, cellSize)
      }
    }
  }

  // Add positioning squares
  const drawPositionSquare = (x: number, y: number) => {
    ctx.fillStyle = "#000000"
    ctx.fillRect(x, y, cellSize * 7, cellSize * 7)
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(x + cellSize, y + cellSize, cellSize * 5, cellSize * 5)
    ctx.fillStyle = "#000000"
    ctx.fillRect(x + cellSize * 2, y + cellSize * 2, cellSize * 3, cellSize * 3)
  }

  drawPositionSquare(0, 0)
  drawPositionSquare(cellSize * 18, 0)
  drawPositionSquare(0, cellSize * 18)

  return canvas.toDataURL()
}

interface HistoryItemProps {
  item: {
    id: string
    studentName: string
    university: string
    diplomaType: string
    submissionDate: string
    status: string
    validationDate: string | null
    blockchainId: string | null
    rejectionReason?: string
  }
  index: number
}

function HistoryItem({ item, index }: HistoryItemProps) {
  const statusConfig = getStatusConfig(item.status)
  const StatusIcon = statusConfig.icon
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [pdfOpen, setPdfOpen] = useState(false)
  const [qrCodeOpen, setQrCodeOpen] = useState(false)

  const handleDetailsClick = () => {
    setDetailsOpen(true)
  }

  const handlePdfClick = () => {
    setPdfOpen(true)
  }

  const handleQrCodeClick = () => {
    setQrCodeOpen(true)
  }

  const handleDownloadPDF = () => {
    const qrDataUrl = item.blockchainId ? generateQRCode(item.blockchainId) : null

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Rapport de Validation - ${item.studentName}</title>
        <style>
          body { 
            font-family: Arial, sans-serif; 
            margin: 0; 
            padding: 40px; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
          }
          .report { 
            background: white; 
            padding: 60px; 
            border-radius: 20px; 
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            max-width: 800px;
            margin: 0 auto;
            position: relative;
          }
          .header { 
            text-align: center; 
            margin-bottom: 40px; 
            border-bottom: 3px solid #2563eb;
            padding-bottom: 20px;
          }
          .title { 
            font-size: 32px; 
            font-weight: bold; 
            color: #2563eb; 
            margin-bottom: 10px; 
          }
          .subtitle { 
            font-size: 18px; 
            color: #64748b; 
          }
          .status { 
            padding: 10px 20px; 
            border-radius: 20px; 
            display: inline-block; 
            margin: 20px 0; 
            font-weight: bold;
          }
          .status.validated { background: #10b981; color: white; }
          .status.pending { background: #f59e0b; color: white; }
          .status.rejected { background: #ef4444; color: white; }
          .content { margin: 40px 0; }
          .field { 
            margin: 20px 0; 
            padding: 15px;
            background: #f8fafc;
            border-radius: 8px;
            border-left: 4px solid #2563eb;
          }
          .label { 
            font-weight: bold; 
            color: #374151; 
            display: block;
            margin-bottom: 5px;
          }
          .value { 
            color: #1f2937; 
            font-size: 16px;
          }
          .qr-section { 
            position: absolute;
            top: 20px;
            right: 20px;
            text-align: center;
            background: white;
            padding: 10px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            border: 1px solid #e2e8f0;
          }
          .qr-code { 
            width: 80px; 
            height: 80px; 
            margin-bottom: 5px;
          }
          .qr-text { 
            font-size: 8px; 
            color: #64748b;
            font-weight: bold;
          }
          .rejection-reason {
            background: #fef2f2;
            border: 2px solid #fecaca;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
          }
          .rejection-title {
            color: #dc2626;
            font-weight: bold;
            margin-bottom: 10px;
          }
          .footer { 
            text-align: center; 
            margin-top: 40px; 
            color: #64748b; 
            border-top: 1px solid #e2e8f0;
            padding-top: 20px;
          }
        </style>
      </head>
      <body>
        <div class="report">
          ${
            qrDataUrl
              ? `
          <div class="qr-section">
            <img src="${qrDataUrl}" alt="QR Code" class="qr-code" />
            <div class="qr-text">VÉRIFIER</div>
          </div>
          `
              : ""
          }
          
          <div class="header">
            <div class="title">📋 RAPPORT DE VALIDATION</div>
            <div class="subtitle">Historique des Soumissions - DiplomaChain</div>
            <div class="status ${item.status}">${statusConfig.label}</div>
          </div>
          
          <div class="content">
            <div class="field">
              <span class="label">ID de la demande:</span>
              <span class="value">${item.id}</span>
            </div>
            <div class="field">
              <span class="label">Étudiant:</span>
              <span class="value">${item.studentName}</span>
            </div>
            <div class="field">
              <span class="label">Université:</span>
              <span class="value">${item.university}</span>
            </div>
            <div class="field">
              <span class="label">Type de diplôme:</span>
              <span class="value">${item.diplomaType}</span>
            </div>
            <div class="field">
              <span class="label">Date de soumission:</span>
              <span class="value">${new Date(item.submissionDate).toLocaleDateString("fr-FR")}</span>
            </div>
            ${
              item.validationDate
                ? `
            <div class="field">
              <span class="label">Date de ${item.status === "rejected" ? "rejet" : "validation"}:</span>
              <span class="value">${new Date(item.validationDate).toLocaleDateString("fr-FR")}</span>
            </div>
            `
                : ""
            }
            
            ${
              item.rejectionReason
                ? `
            <div class="rejection-reason">
              <div class="rejection-title">Motif du rejet:</div>
              <div>${item.rejectionReason}</div>
            </div>
            `
                : ""
            }
          </div>
          
          <div class="footer">
            <p>Rapport généré le ${new Date().toLocaleDateString("fr-FR")}</p>
            <p>DiplomaChain - Système de validation blockchain</p>
          </div>
        </div>
      </body>
      </html>
    `

    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `rapport-${item.studentName.replace(/\s+/g, "-")}-${item.id}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleDownloadQR = () => {
    if (!item.blockchainId) return
    const qrDataUrl = generateQRCode(item.blockchainId)
    const a = document.createElement("a")
    a.href = qrDataUrl
    a.download = `qr-code-${item.studentName.replace(/\s+/g, "-")}-${item.id}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <Card
      className={`group relative overflow-hidden border-0 shadow-xl hover-lift bg-white/80 backdrop-blur-sm border-l-4 ${statusConfig.borderColor}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div
        className={`absolute inset-0 ${statusConfig.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      ></div>

      <CardHeader className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <StatusIcon className={`h-6 w-6 ${statusConfig.iconColor}`} />
              <CardTitle className="text-xl font-bold text-dark-blue">{item.studentName}</CardTitle>
              <Badge className={statusConfig.badge}>{statusConfig.label}</Badge>
            </div>
            <CardDescription className="text-gray-600 font-medium">{item.university}</CardDescription>
          </div>

          <div className="flex gap-2">
            {/* Bouton Détails */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleDetailsClick}
              className="hover-lift bg-white/80 border-gray-200 hover:border-tech-purple/50 hover:bg-tech-purple/5 transition-all duration-300"
            >
              <Eye className="h-4 w-4 mr-2" />
              Détails
            </Button>

            {/* Bouton PDF */}
            <Button
              variant="outline"
              size="sm"
              onClick={handlePdfClick}
              className="hover-lift bg-white/80 border-gray-200 hover:border-tech-purple/50 hover:bg-tech-purple/5 transition-all duration-300"
            >
              <Download className="h-4 w-4 mr-2" />
              PDF
            </Button>

            {/* Bouton QR Code - seulement pour les diplômes validés */}
            {item.status === "validated" && item.blockchainId && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleQrCodeClick}
                className="hover-lift bg-white/80 border-gray-200 hover:border-validation-green/50 hover:bg-validation-green/5 transition-all duration-300"
              >
                <QrCode className="h-4 w-4 mr-2" />
                QR Code
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              ID de la Demande
            </p>
            <p className="font-semibold text-dark-blue">{item.id}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500">Type de Diplôme</p>
            <p className="font-semibold text-dark-blue">{item.diplomaType}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Date de Soumission
            </p>
            <p className="font-semibold text-dark-blue">{new Date(item.submissionDate).toLocaleDateString("fr-FR")}</p>
          </div>

          {item.validationDate && (
            <div className="space-y-1">
              <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Date de {item.status === "rejected" ? "Rejet" : "Validation"}
              </p>
              <p className="font-semibold text-dark-blue">
                {new Date(item.validationDate).toLocaleDateString("fr-FR")}
              </p>
            </div>
          )}

          {item.blockchainId && (
            <div className="md:col-span-2 space-y-1">
              <p className="text-sm font-medium text-gray-500">Identifiant Blockchain</p>
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-3 rounded-lg border">
                <p className="font-mono text-xs text-gray-700 break-all">{item.blockchainId}</p>
              </div>
            </div>
          )}

          {item.rejectionReason && (
            <div className="md:col-span-3">
              <div className="flex items-start gap-3 bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-xl border border-red-200">
                <AlertTriangle className="h-5 w-5 text-alert-red flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-alert-red mb-1">Motif du rejet:</p>
                  <p className="text-red-700">{item.rejectionReason}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      {/* Dialog pour les détails */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <StatusIcon className={`h-5 w-5 ${statusConfig.iconColor}`} />
              Détails de la Soumission
            </DialogTitle>
            <DialogDescription>Informations complètes sur la demande de {item.studentName}</DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-dark-blue">Informations de la Demande</h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">ID:</span> {item.id}
                  </p>
                  <p>
                    <span className="font-medium">Statut:</span>{" "}
                    <Badge className={statusConfig.badge}>{statusConfig.label}</Badge>
                  </p>
                  <p>
                    <span className="font-medium">Étudiant:</span> {item.studentName}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-dark-blue">Informations Académiques</h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">Université:</span> {item.university}
                  </p>
                  <p>
                    <span className="font-medium">Diplôme:</span> {item.diplomaType}
                  </p>
                </div>
              </div>
            </div>
            {item.blockchainId && (
              <div className="space-y-2">
                <h4 className="font-semibold text-dark-blue">Informations Blockchain</h4>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm font-mono break-all">{item.blockchainId}</p>
                </div>
              </div>
            )}
            {item.rejectionReason && (
              <div className="space-y-2">
                <h4 className="font-semibold text-alert-red">Motif du Rejet</h4>
                <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                  <p className="text-sm text-red-700">{item.rejectionReason}</p>
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p>
                <span className="font-medium">Date de soumission:</span>{" "}
                {new Date(item.submissionDate).toLocaleDateString("fr-FR")}
              </p>
              {item.validationDate && (
                <p>
                  <span className="font-medium">Date de {item.status === "rejected" ? "rejet" : "validation"}:</span>{" "}
                  {new Date(item.validationDate).toLocaleDateString("fr-FR")}
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog pour le PDF */}
      <Dialog open={pdfOpen} onOpenChange={setPdfOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-tech-purple" />
              Aperçu du Rapport
            </DialogTitle>
            <DialogDescription>Prévisualisation du rapport de validation</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Aperçu du rapport */}
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-lg">
              <div className="bg-white p-6 rounded-lg border-2 border-blue-600 relative max-w-xl mx-auto">
                {/* QR Code si disponible */}
                {item.blockchainId && (
                  <div className="absolute top-2 right-2 bg-white p-1 rounded border border-blue-600">
                    <img
                      src={generateQRCode(item.blockchainId) || "/placeholder.svg"}
                      alt="QR Code"
                      className="w-12 h-12"
                    />
                    <div className="text-xs text-center font-bold text-gray-600">VÉRIFIER</div>
                  </div>
                )}

                {/* En-tête */}
                <div className="text-center mb-6 border-b-2 border-blue-600 pb-3">
                  <div className="text-lg font-bold text-blue-600 mb-1">📋 RAPPORT DE VALIDATION</div>
                  <div className="text-sm text-gray-600">Historique des Soumissions - DiplomaChain</div>
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold mt-2 ${
                      item.status === "validated"
                        ? "bg-green-500 text-white"
                        : item.status === "pending"
                          ? "bg-yellow-500 text-white"
                          : "bg-red-500 text-white"
                    }`}
                  >
                    {statusConfig.label}
                  </div>
                </div>

                {/* Contenu */}
                <div className="space-y-3 text-sm">
                  <div className="bg-gray-50 p-2 rounded border-l-4 border-blue-600">
                    <div className="font-bold text-gray-700">ID de la demande:</div>
                    <div className="text-gray-800">{item.id}</div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded border-l-4 border-blue-600">
                    <div className="font-bold text-gray-700">Étudiant:</div>
                    <div className="text-gray-800">{item.studentName}</div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded border-l-4 border-blue-600">
                    <div className="font-bold text-gray-700">Université:</div>
                    <div className="text-gray-800">{item.university}</div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded border-l-4 border-blue-600">
                    <div className="font-bold text-gray-700">Type de diplôme:</div>
                    <div className="text-gray-800">{item.diplomaType}</div>
                  </div>
                  <div className="bg-gray-50 p-2 rounded border-l-4 border-blue-600">
                    <div className="font-bold text-gray-700">Date de soumission:</div>
                    <div className="text-gray-800">{new Date(item.submissionDate).toLocaleDateString("fr-FR")}</div>
                  </div>
                  {item.validationDate && (
                    <div className="bg-gray-50 p-2 rounded border-l-4 border-blue-600">
                      <div className="font-bold text-gray-700">
                        Date de {item.status === "rejected" ? "rejet" : "validation"}:
                      </div>
                      <div className="text-gray-800">{new Date(item.validationDate).toLocaleDateString("fr-FR")}</div>
                    </div>
                  )}
                  {item.rejectionReason && (
                    <div className="bg-red-50 p-2 rounded border-l-4 border-red-500">
                      <div className="font-bold text-red-700">Motif du rejet:</div>
                      <div className="text-red-800">{item.rejectionReason}</div>
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="text-center mt-4 pt-3 border-t border-gray-200">
                  <div className="text-xs text-gray-600">
                    Rapport généré le {new Date().toLocaleDateString("fr-FR")}
                  </div>
                  <div className="text-xs text-gray-500">DiplomaChain - Système de validation blockchain</div>
                </div>
              </div>
            </div>

            {/* Bouton de téléchargement */}
            <div className="flex justify-center">
              <Button onClick={handleDownloadPDF} className="bg-gradient-to-r from-tech-purple to-blue-600 text-white">
                <Download className="h-4 w-4 mr-2" />
                Télécharger le Rapport PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog pour le QR Code */}
      {item.status === "validated" && item.blockchainId && (
        <Dialog open={qrCodeOpen} onOpenChange={setQrCodeOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-validation-green" />
                QR Code de Vérification
              </DialogTitle>
              <DialogDescription>QR code pour le diplôme validé de {item.studentName}</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col items-center space-y-4">
              <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                <img
                  src={generateQRCode(item.blockchainId!) || "/placeholder.svg"}
                  alt="QR Code"
                  className="w-48 h-48"
                />
              </div>
              <div className="text-center space-y-2">
                <p className="text-sm text-gray-600">Ce QR code contient l'identifiant blockchain du diplôme</p>
                <Button onClick={handleDownloadQR} className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Télécharger le QR Code
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </Card>
  )
}

function EmptyState({ message = "Aucun résultat trouvé pour cette recherche." }: { message?: string }) {
  return (
    <div className="text-center py-16 animate-fadeIn">
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
        <FileText className="h-12 w-12 text-gray-400" />
      </div>
      <p className="text-xl text-gray-500 mb-2">{message}</p>
      <p className="text-gray-400">Essayez de modifier vos critères de recherche</p>
    </div>
  )
}

export default function HistoriquePage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [filteredHistory, setFilteredHistory] = useState(historyData)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()

    let filtered = historyData

    // Filtrer par statut si un onglet spécifique est sélectionné
    if (activeTab !== "all") {
      filtered = filtered.filter((item) => item.status === activeTab)
    }

    // Filtrer par terme de recherche
    if (searchTerm) {
      filtered = filtered.filter(
        (item) =>
          item.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.blockchainId && item.blockchainId.toLowerCase().includes(searchTerm.toLowerCase())),
      )
    }

    setFilteredHistory(filtered)
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value)

    if (value === "all") {
      setFilteredHistory(historyData)
    } else {
      setFilteredHistory(historyData.filter((item) => item.status === value))
    }
  }

  const stats = [
    { label: "Total", value: historyData.length, color: "from-tech-purple to-blue-600" },
    {
      label: "Validés",
      value: historyData.filter((item) => item.status === "validated").length,
      color: "from-validation-green to-green-500",
    },
    {
      label: "En attente",
      value: historyData.filter((item) => item.status === "pending").length,
      color: "from-amber-500 to-orange-500",
    },
    {
      label: "Rejetés",
      value: historyData.filter((item) => item.status === "rejected").length,
      color: "from-alert-red to-red-500",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fadeIn">
          <h1 className="text-4xl lg:text-5xl font-bold gradient-text">Historique des Validations</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Consultez et gérez l'historique complet de vos soumissions de diplômes
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-slideIn">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="group relative overflow-hidden border-0 shadow-xl hover-lift bg-white/80 backdrop-blur-sm"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}
              ></div>
              <CardContent className="p-6 text-center relative z-10">
                <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-gray-600">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filters */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-fadeIn">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-dark-blue">
              <Search className="h-5 w-5" />
              Rechercher dans l'historique
            </CardTitle>
            <CardDescription>Filtrez et recherchez parmi vos soumissions</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Rechercher par nom, ID de demande..."
                  className="pl-12 h-12 border-0 bg-gray-50/80 focus:bg-white transition-colors shadow-inner"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="flex gap-3">
                <Select>
                  <SelectTrigger className="w-[200px] h-12 border-0 bg-gray-50/80 hover:bg-white transition-colors shadow-inner">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4" />
                      <SelectValue placeholder="Filtrer par type" />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous les diplômes</SelectItem>
                    <SelectItem value="recent">Plus récents</SelectItem>
                    <SelectItem value="oldest">Plus anciens</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  type="submit"
                  className="h-12 px-8 bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern"
                >
                  Rechercher
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="all" onValueChange={handleTabChange} className="animate-slideIn">
          <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm shadow-lg border-0 p-1 h-14">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-tech-purple data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 h-12"
            >
              Tous ({historyData.length})
            </TabsTrigger>
            <TabsTrigger
              value="pending"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-500 data-[state=active]:to-orange-500 data-[state=active]:text-white transition-all duration-300 h-12"
            >
              En attente ({historyData.filter((item) => item.status === "pending").length})
            </TabsTrigger>
            <TabsTrigger
              value="validated"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-validation-green data-[state=active]:to-green-500 data-[state=active]:text-white transition-all duration-300 h-12"
            >
              Validés ({historyData.filter((item) => item.status === "validated").length})
            </TabsTrigger>
            <TabsTrigger
              value="rejected"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-alert-red data-[state=active]:to-red-500 data-[state=active]:text-white transition-all duration-300 h-12"
            >
              Rejetés ({historyData.filter((item) => item.status === "rejected").length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6 mt-8">
            {filteredHistory.length > 0 ? (
              <div className="space-y-6">
                {filteredHistory.map((item, index) => (
                  <HistoryItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <EmptyState />
            )}
          </TabsContent>

          <TabsContent value="pending" className="space-y-6 mt-8">
            {filteredHistory.length > 0 ? (
              <div className="space-y-6">
                {filteredHistory.map((item, index) => (
                  <HistoryItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <EmptyState message="Aucune demande en attente." />
            )}
          </TabsContent>

          <TabsContent value="validated" className="space-y-6 mt-8">
            {filteredHistory.length > 0 ? (
              <div className="space-y-6">
                {filteredHistory.map((item, index) => (
                  <HistoryItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <EmptyState message="Aucun diplôme validé." />
            )}
          </TabsContent>

          <TabsContent value="rejected" className="space-y-6 mt-8">
            {filteredHistory.length > 0 ? (
              <div className="space-y-6">
                {filteredHistory.map((item, index) => (
                  <HistoryItem key={item.id} item={item} index={index} />
                ))}
              </div>
            ) : (
              <EmptyState message="Aucune demande rejetée." />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
