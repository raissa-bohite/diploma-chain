"use client"

import type React from "react"
import { useState } from "react"
import {
  Search,
  Filter,
  CheckCircle,
  Download,
  QrCode,
  Calendar,
  FileText,
  Building,
  GraduationCap,
  Shield,
  Eye,
  ExternalLink,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

// Exemple de données pour les diplômes validés
const validatedDiplomas = [
  {
    id: "DIP-2023-001",
    studentName: "Kouamé Jean-Marc",
    university: "Université Félix Houphouët-Boigny",
    diplomaType: "Master",
    field: "Informatique et Télécommunications",
    graduationDate: "2023-07-15",
    validationDate: "2023-08-02",
    blockchainId: "0x7f9a8d2e1c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f",
    qrCodeUrl: "https://example.com/verify/0x7f9a8d2e1c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f",
  },
  {
    id: "DIP-2023-002",
    studentName: "Diallo Aminata",
    university: "INP-HB",
    diplomaType: "Diplôme d'Ingénieur",
    field: "Génie Civil",
    graduationDate: "2023-06-30",
    validationDate: "2023-07-25",
    blockchainId: "0x8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d",
    qrCodeUrl: "https://example.com/verify/0x8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c3b2a1f0e9d",
  },
  {
    id: "DIP-2023-003",
    studentName: "Koné Ibrahim",
    university: "Université Nangui Abrogoua",
    diplomaType: "Licence",
    field: "Sciences Économiques",
    graduationDate: "2023-06-15",
    validationDate: "2023-07-10",
    blockchainId: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
    qrCodeUrl: "https://example.com/verify/0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b",
  },
]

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

interface DiplomaCardProps {
  diploma: {
    id: string
    studentName: string
    university: string
    diplomaType: string
    field: string
    graduationDate: string
    validationDate: string
    blockchainId: string
    qrCodeUrl: string
  }
  index: number
}

function DiplomaCard({ diploma, index }: DiplomaCardProps) {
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
    const qrDataUrl = generateQRCode(diploma.blockchainId)

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Diplôme Certifié - ${diploma.studentName}</title>
        <style>
          body { 
            font-family: 'Times New Roman', serif; 
            margin: 0; 
            padding: 40px; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
          }
          .diploma { 
            background: white; 
            padding: 80px 60px; 
            border-radius: 20px; 
            box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            border: 8px solid #2563eb;
            position: relative;
            max-width: 800px;
            margin: 0 auto;
          }
          .header { 
            text-align: center; 
            margin-bottom: 50px; 
            border-bottom: 3px solid #2563eb;
            padding-bottom: 30px;
          }
          .logo { 
            font-size: 24px; 
            font-weight: bold; 
            color: #2563eb; 
            margin-bottom: 10px; 
          }
          .title { 
            font-size: 42px; 
            font-weight: bold; 
            color: #1e40af; 
            margin: 20px 0; 
            text-transform: uppercase;
            letter-spacing: 2px;
          }
          .subtitle { 
            font-size: 20px; 
            color: #64748b; 
            font-style: italic;
          }
          .content { 
            margin: 50px 0; 
            text-align: center;
            line-height: 2;
          }
          .student-name { 
            font-size: 36px; 
            font-weight: bold; 
            color: #1e40af; 
            margin: 30px 0;
            text-decoration: underline;
          }
          .diploma-text { 
            font-size: 18px; 
            margin: 20px 0; 
            color: #374151;
          }
          .field-highlight { 
            font-size: 24px; 
            font-weight: bold; 
            color: #2563eb; 
            margin: 20px 0;
          }
          .details-grid { 
            display: grid; 
            grid-template-columns: 1fr 1fr; 
            gap: 30px; 
            margin: 40px 0;
            text-align: left;
          }
          .detail-item { 
            padding: 15px; 
            background: #f8fafc; 
            border-radius: 10px;
            border-left: 4px solid #2563eb;
          }
          .detail-label { 
            font-weight: bold; 
            color: #374151; 
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .detail-value { 
            color: #1f2937; 
            font-size: 16px;
            margin-top: 5px;
          }
          .qr-section { 
            position: absolute;
            top: 40px;
            right: 40px;
            text-align: center;
            background: white;
            padding: 15px;
            border-radius: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            border: 2px solid #2563eb;
          }
          .qr-code { 
            width: 120px; 
            height: 120px; 
            margin-bottom: 10px;
          }
          .qr-text { 
            font-size: 10px; 
            color: #64748b;
            font-weight: bold;
          }
          .footer { 
            text-align: center; 
            margin-top: 50px; 
            padding-top: 30px;
            border-top: 2px solid #e2e8f0;
          }
          .signature-line {
            margin-top: 40px;
            text-align: center;
          }
          .signature-box {
            display: inline-block;
            width: 200px;
            border-bottom: 2px solid #374151;
            margin: 0 20px;
            padding-bottom: 5px;
          }
          .signature-label {
            font-size: 12px;
            color: #64748b;
            margin-top: 5px;
          }
          .validation-stamp {
            position: absolute;
            bottom: 40px;
            left: 40px;
            background: #10b981;
            color: white;
            padding: 15px 25px;
            border-radius: 50px;
            font-weight: bold;
            font-size: 14px;
            transform: rotate(-5deg);
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
          }
        </style>
      </head>
      <body>
        <div class="diploma">
          <div class="qr-section">
            <img src="${qrDataUrl}" alt="QR Code" class="qr-code" />
            <div class="qr-text">SCANNER POUR<br>VÉRIFIER</div>
          </div>
          
          <div class="validation-stamp">
            ✓ VALIDÉ<br>BLOCKCHAIN
          </div>
          
          <div class="header">
            <div class="logo">🎓 DIPLOMACHAIN</div>
            <div class="title">DIPLÔME CERTIFIÉ</div>
            <div class="subtitle">République de Côte d'Ivoire</div>
          </div>
          
          <div class="content">
            <div class="diploma-text">Il est certifié que</div>
            <div class="student-name">${diploma.studentName}</div>
            <div class="diploma-text">a obtenu le diplôme de</div>
            <div class="field-highlight">${diploma.diplomaType}</div>
            <div class="diploma-text">en</div>
            <div class="field-highlight">${diploma.field}</div>
            
            <div class="details-grid">
              <div class="detail-item">
                <div class="detail-label">Université</div>
                <div class="detail-value">${diploma.university}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Date d'obtention</div>
                <div class="detail-value">${new Date(diploma.graduationDate).toLocaleDateString("fr-FR")}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">Date de validation</div>
                <div class="detail-value">${new Date(diploma.validationDate).toLocaleDateString("fr-FR")}</div>
              </div>
              <div class="detail-item">
                <div class="detail-label">ID du diplôme</div>
                <div class="detail-value">${diploma.id}</div>
              </div>
            </div>
          </div>
          
          <div class="signature-line">
            <div class="signature-box"></div>
            <div class="signature-box"></div>
            <div style="display: block; margin-top: 10px;">
              <span class="signature-label">Directeur de l'Université</span>
              <span class="signature-label" style="margin-left: 100px;">Ministre de l'Enseignement Supérieur</span>
            </div>
          </div>
          
          <div class="footer">
            <p style="font-size: 12px; color: #64748b; margin: 5px 0;">
              Ce diplôme est sécurisé par la technologie blockchain et vérifiable via le QR code ci-dessus
            </p>
            <p style="font-size: 10px; color: #9ca3af; margin-top: 20px;">
              Généré le ${new Date().toLocaleDateString("fr-FR")} - DiplomaChain v2.0
            </p>
          </div>
        </div>
      </body>
      </html>
    `

    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `diplome-${diploma.studentName.replace(/\s+/g, "-")}-${diploma.id}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const handleDownloadQR = () => {
    const qrDataUrl = generateQRCode(diploma.blockchainId)
    const a = document.createElement("a")
    a.href = qrDataUrl
    a.download = `qr-code-${diploma.studentName.replace(/\s+/g, "-")}.png`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  return (
    <Card
      className="group relative overflow-hidden border-0 shadow-xl hover-lift bg-white/80 backdrop-blur-sm border-l-4 border-l-validation-green"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-validation-green/5 to-green-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <CardHeader className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-validation-green to-green-500 p-2 rounded-lg shadow-lg">
                <CheckCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl font-bold text-dark-blue">{diploma.studentName}</CardTitle>
                <Badge className="bg-gradient-to-r from-validation-green to-green-500 text-white shadow-lg shadow-green-500/25 mt-1">
                  Validé & Certifié
                </Badge>
              </div>
            </div>
            <CardDescription className="text-gray-600 font-medium flex items-center gap-2">
              <Building className="h-4 w-4" />
              {diploma.university}
            </CardDescription>
          </div>

          <div className="flex flex-wrap gap-2">
            {/* Bouton Détails */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleDetailsClick}
              className="hover-lift bg-white/80 border-gray-200 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all duration-300"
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

            {/* Bouton QR Code */}
            <Button
              size="sm"
              onClick={handleQrCodeClick}
              className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern"
            >
              <QrCode className="h-4 w-4 mr-2" />
              QR Code
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              ID du Diplôme
            </p>
            <p className="font-semibold text-dark-blue">{diploma.id}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <GraduationCap className="h-4 w-4" />
              Type de Diplôme
            </p>
            <p className="font-semibold text-dark-blue">{diploma.diplomaType}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500">Filière</p>
            <p className="font-semibold text-dark-blue">{diploma.field}</p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Date d'Obtention
            </p>
            <p className="font-semibold text-dark-blue">
              {new Date(diploma.graduationDate).toLocaleDateString("fr-FR")}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-sm font-medium text-gray-500 flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Date de Validation
            </p>
            <p className="font-semibold text-dark-blue">
              {new Date(diploma.validationDate).toLocaleDateString("fr-FR")}
            </p>
          </div>
        </div>

        {/* Blockchain Info */}
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-4 rounded-xl border border-gray-200">
            <p className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Identifiant Blockchain
            </p>
            <p className="font-mono text-xs text-gray-700 break-all bg-white p-2 rounded border">
              {diploma.blockchainId}
            </p>
          </div>

          <div className="bg-gradient-to-r from-tech-purple/5 to-blue-500/5 p-4 rounded-xl border border-tech-purple/20">
            <p className="text-sm font-medium text-gray-500 mb-2 flex items-center gap-2">
              <QrCode className="h-4 w-4" />
              Lien de Vérification QR Code
            </p>
            <div className="flex items-center gap-2">
              <p className="font-mono text-xs text-gray-700 break-all bg-white p-2 rounded border flex-1">
                {diploma.qrCodeUrl}
              </p>
              <Button variant="outline" size="sm" className="hover-lift bg-transparent">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="bg-gradient-to-r from-validation-green/5 to-green-500/5 border-t border-validation-green/20 relative z-10">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-2 text-sm text-validation-green">
            <CheckCircle className="h-4 w-4" />
            <span className="font-medium">
              Validé et sécurisé dans la blockchain le {new Date(diploma.validationDate).toLocaleDateString("fr-FR")}
            </span>
          </div>
        </div>
      </CardFooter>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 border-t border-gray-100 relative z-10">
        <div className="flex items-start gap-3">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg shadow-lg">
            <QrCode className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-dark-blue text-sm mb-1">Instructions d'impression</p>
            <p className="text-gray-700 text-sm leading-relaxed">
              Téléchargez le QR Code et imprimez-le sur le diplôme physique. Le lien associé permet de vérifier
              l'authenticité du diplôme via la blockchain.
            </p>
          </div>
        </div>
      </div>

      {/* Dialog pour les détails */}
      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-validation-green" />
              Détails du Diplôme Validé
            </DialogTitle>
            <DialogDescription>Informations complètes sur le diplôme de {diploma.studentName}</DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-dark-blue">Informations Personnelles</h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">Nom:</span> {diploma.studentName}
                  </p>
                  <p>
                    <span className="font-medium">ID:</span> {diploma.id}
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-dark-blue">Informations Académiques</h4>
                <div className="space-y-1 text-sm">
                  <p>
                    <span className="font-medium">Université:</span> {diploma.university}
                  </p>
                  <p>
                    <span className="font-medium">Diplôme:</span> {diploma.diplomaType}
                  </p>
                  <p>
                    <span className="font-medium">Filière:</span> {diploma.field}
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-dark-blue">Informations Blockchain</h4>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm font-mono break-all">{diploma.blockchainId}</p>
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-medium">URL de vérification:</span> {diploma.qrCodeUrl}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <p>
                <span className="font-medium">Date d'obtention:</span>{" "}
                {new Date(diploma.graduationDate).toLocaleDateString("fr-FR")}
              </p>
              <p>
                <span className="font-medium">Date de validation:</span>{" "}
                {new Date(diploma.validationDate).toLocaleDateString("fr-FR")}
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog pour le PDF */}
      <Dialog open={pdfOpen} onOpenChange={setPdfOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-tech-purple" />
              Aperçu du Diplôme
            </DialogTitle>
            <DialogDescription>Prévisualisation du diplôme avec QR code intégré</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {/* Aperçu du diplôme */}
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-8 rounded-lg">
              <div className="bg-white p-8 rounded-lg border-4 border-blue-600 relative max-w-2xl mx-auto">
                {/* QR Code en haut à droite */}
                <div className="absolute top-4 right-4 bg-white p-2 rounded border-2 border-blue-600">
                  <img
                    src={generateQRCode(diploma.blockchainId) || "/placeholder.svg"}
                    alt="QR Code"
                    className="w-16 h-16"
                  />
                  <div className="text-xs text-center mt-1 font-bold text-gray-600">SCANNER</div>
                </div>

                {/* Stamp de validation */}
                <div className="absolute bottom-4 left-4 bg-green-500 text-white px-3 py-2 rounded-full text-xs font-bold transform -rotate-12">
                  ✓ VALIDÉ BLOCKCHAIN
                </div>

                {/* En-tête */}
                <div className="text-center mb-8 border-b-2 border-blue-600 pb-4">
                  <div className="text-lg font-bold text-blue-600 mb-2">🎓 DIPLOMACHAIN</div>
                  <div className="text-2xl font-bold text-blue-800 mb-2">DIPLÔME CERTIFIÉ</div>
                  <div className="text-sm text-gray-600 italic">République de Côte d'Ivoire</div>
                </div>

                {/* Contenu principal */}
                <div className="text-center space-y-4">
                  <div className="text-sm text-gray-700">Il est certifié que</div>
                  <div className="text-2xl font-bold text-blue-800 underline">{diploma.studentName}</div>
                  <div className="text-sm text-gray-700">a obtenu le diplôme de</div>
                  <div className="text-xl font-bold text-blue-600">{diploma.diplomaType}</div>
                  <div className="text-sm text-gray-700">en</div>
                  <div className="text-xl font-bold text-blue-600">{diploma.field}</div>

                  {/* Détails en grille */}
                  <div className="grid grid-cols-2 gap-4 mt-6 text-left">
                    <div className="bg-gray-50 p-3 rounded border-l-4 border-blue-600">
                      <div className="text-xs font-bold text-gray-600 uppercase">Université</div>
                      <div className="text-sm text-gray-800">{diploma.university}</div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded border-l-4 border-blue-600">
                      <div className="text-xs font-bold text-gray-600 uppercase">Date d'obtention</div>
                      <div className="text-sm text-gray-800">
                        {new Date(diploma.graduationDate).toLocaleDateString("fr-FR")}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded border-l-4 border-blue-600">
                      <div className="text-xs font-bold text-gray-600 uppercase">Date de validation</div>
                      <div className="text-sm text-gray-800">
                        {new Date(diploma.validationDate).toLocaleDateString("fr-FR")}
                      </div>
                    </div>
                    <div className="bg-gray-50 p-3 rounded border-l-4 border-blue-600">
                      <div className="text-xs font-bold text-gray-600 uppercase">ID du diplôme</div>
                      <div className="text-sm text-gray-800">{diploma.id}</div>
                    </div>
                  </div>

                  {/* Lignes de signature */}
                  <div className="flex justify-center gap-8 mt-8">
                    <div className="text-center">
                      <div className="w-32 border-b-2 border-gray-400 mb-1"></div>
                      <div className="text-xs text-gray-600">Directeur de l'Université</div>
                    </div>
                    <div className="text-center">
                      <div className="w-32 border-b-2 border-gray-400 mb-1"></div>
                      <div className="text-xs text-gray-600">Ministre de l'Enseignement</div>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="text-center mt-6 pt-4 border-t border-gray-200">
                    <div className="text-xs text-gray-600">Ce diplôme est sécurisé par la technologie blockchain</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Généré le {new Date().toLocaleDateString("fr-FR")} - DiplomaChain v2.0
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bouton de téléchargement */}
            <div className="flex justify-center">
              <Button onClick={handleDownloadPDF} className="bg-gradient-to-r from-tech-purple to-blue-600 text-white">
                <Download className="h-4 w-4 mr-2" />
                Télécharger le Diplôme PDF
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog pour le QR Code */}
      <Dialog open={qrCodeOpen} onOpenChange={setQrCodeOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-tech-purple" />
              QR Code de Vérification
            </DialogTitle>
            <DialogDescription>Scannez ce code pour vérifier l'authenticité du diplôme</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-4">
            <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
              <img
                src={generateQRCode(diploma.blockchainId) || "/placeholder.svg"}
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
    </Card>
  )
}

function EmptyState() {
  return (
    <div className="text-center py-16 animate-fadeIn">
      <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
        <CheckCircle className="h-12 w-12 text-gray-400" />
      </div>
      <p className="text-xl text-gray-500 mb-2">Aucun diplôme trouvé</p>
      <p className="text-gray-400">Essayez de modifier vos critères de recherche</p>
    </div>
  )
}

export default function ValidationPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filteredDiplomas, setFilteredDiplomas] = useState(validatedDiplomas)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setFilteredDiplomas(
      validatedDiplomas.filter(
        (diploma) =>
          diploma.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          diploma.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          diploma.blockchainId.toLowerCase().includes(searchTerm.toLowerCase()) ||
          diploma.field.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    )
  }

  const stats = [
    {
      label: "Total Validés",
      value: validatedDiplomas.length,
      color: "from-validation-green to-green-500",
      icon: CheckCircle,
    },
    { label: "Ce Mois", value: 12, color: "from-blue-500 to-blue-600", icon: Calendar },
    { label: "QR Codes", value: validatedDiplomas.length, color: "from-tech-purple to-purple-600", icon: QrCode },
    { label: "Blockchain", value: "100%", color: "from-orange-500 to-red-500", icon: Shield },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-validation-green/10 to-green-500/10 rounded-full border border-validation-green/20 mb-4">
            <CheckCircle className="h-4 w-4 text-validation-green" />
            <span className="text-sm font-medium text-validation-green">Diplômes Certifiés</span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold gradient-text">Diplômes Validés</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Consultez tous vos diplômes validés et téléchargez les QR codes pour impression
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
                <div className="flex items-center justify-center mb-3">
                  <div className={`bg-gradient-to-r ${stat.color} p-2 rounded-lg shadow-lg`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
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
              Rechercher un Diplôme
            </CardTitle>
            <CardDescription>
              Recherchez par nom d'étudiant, ID du diplôme, filière ou identifiant blockchain
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch} className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Rechercher par nom, ID, filière..."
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
                    <SelectItem value="licence">Licence</SelectItem>
                    <SelectItem value="master">Master</SelectItem>
                    <SelectItem value="doctorat">Doctorat</SelectItem>
                    <SelectItem value="ingenieur">Diplôme d'Ingénieur</SelectItem>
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

        {/* Diplomas Grid */}
        <div className="space-y-6">
          {filteredDiplomas.length > 0 ? (
            filteredDiplomas.map((diploma, index) => <DiplomaCard key={diploma.id} diploma={diploma} index={index} />)
          ) : (
            <EmptyState />
          )}
        </div>
      </div>
    </div>
  )
}
