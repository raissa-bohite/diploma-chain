"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  QrCode,
  Camera,
  CheckCircle,
  XCircle,
  FileText,
  Calendar,
  GraduationCap,
  Building,
  Share2,
  Download,
  Twitter,
  Facebook,
  Linkedin,
  Mail,
  Copy,
  Printer,
  Shield,
  Sparkles,
  ScanLine,
  CameraOff,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
// @ts-expect-error: jsQR n'a pas de types officiels
import jsQR from "jsqr";

interface DiplomaInfo {
  studentName: string;
  university: string;
  diplomaType: string;
  field: string;
  graduationDate: string;
  studentId: string;
  isAuthentic: boolean;
  blockchainHash?: string;
  verificationDate?: string;
}

export default function VerificationPage() {
  const [isScanning, setIsScanning] = useState(false);
  const [verificationResult, setVerificationResult] =
    useState<DiplomaInfo | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  const [cameraError, setCameraError] = useState("");
  const [hasCamera, setHasCamera] = useState(true);
  const [scannerActive, setScannerActive] = useState(false);
  const [scanningStatus, setScanningStatus] = useState<string>(
    "Recherche de QR code..."
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Simulation de données pour la démonstration
  const mockDiplomaData: DiplomaInfo = {
    studentName: "Kouamé Jean-Marc",
    university: "Université Félix Houphouët-Boigny",
    diplomaType: "Master",
    field: "Informatique et Télécommunications",
    graduationDate: "2023-07-15",
    studentId: "UFB-2021-001234",
    isAuthentic: true,
    blockchainHash: "0x7f9a8d2e1c3b4a5f6e7d8c9b0a1f2e3d4c5b6a7f",
    verificationDate: new Date().toISOString(),
  };

  // Vérifier la disponibilité de la caméra
  useEffect(() => {
    const checkCamera = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const videoDevices = devices.filter(
          (device) => device.kind === "videoinput"
        );
        setHasCamera(videoDevices.length > 0);
      } catch (error) {
        console.error("Erreur lors de la vérification de la caméra:", error);
        setHasCamera(false);
      }
    };
    checkCamera();
  }, []);

  // Remplacer la fonction detectQRCode par une vraie détection QR
  const detectQRCode = useCallback((imageData: ImageData) => {
    // Utilise jsQR pour décoder le QR code
    const code = jsQR(imageData.data, imageData.width, imageData.height);
    return code ? code.data : null;
  }, []);

  // Démarrer la caméra
  const startCamera = async () => {
    try {
      setCameraError("");
      setScanningStatus("Démarrage de la caméra...");

      const constraints = {
        video: {
          facingMode: "environment", // Caméra arrière préférée
          width: { ideal: 1280, min: 640 },
          height: { ideal: 720, min: 480 },
        },
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;

        // Attendre que la vidéo soit prête
        videoRef.current.onloadedmetadata = () => {
          setScannerActive(true);
          setScanningStatus("Recherche de QR code...");
          startQRDetection();
        };
      }
    } catch (error) {
      console.error("Erreur d'accès à la caméra:", error);
      setCameraError(
        "Impossible d'accéder à la caméra. Veuillez autoriser l'accès et réessayer."
      );
      setHasCamera(false);
    }
  };

  // Arrêter la caméra
  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
    setScannerActive(false);
    setScanningStatus("Recherche de QR code...");
  };

  // Dans startQRDetection, remplacer la logique de détection
  const startQRDetection = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    let scanAttempts = 0;
    const maxAttempts = 300; // 30 secondes à 10fps

    scanIntervalRef.current = setInterval(() => {
      if (!scannerActive || !video.videoWidth) return;

      scanAttempts++;
      if (scanAttempts % 10 === 0) {
        setScanningStatus(`Recherche... (${Math.floor(scanAttempts / 10)}s)`);
      }

      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        // Utilise jsQR pour décoder le QR code
        const qrData = detectQRCode(imageData);
        if (qrData) {
          setScanningStatus("QR Code détecté ! Vérification...");
          clearInterval(scanIntervalRef.current!);
          scanIntervalRef.current = null;
          setTimeout(() => {
            handleQRDetected(qrData);
          }, 1000);
          return;
        }
        if (scanAttempts >= maxAttempts) {
          setScanningStatus("Aucun QR code détecté. Réessayez.");
          clearInterval(scanIntervalRef.current!);
          scanIntervalRef.current = null;
        }
      } catch (error) {
        console.error("Erreur lors de la détection:", error);
      }
    }, 100);
  };

  const handleQRDetected = (data: string) => {
    setIsScanning(true);
    stopCamera();

    // Simulation de vérification blockchain
    setTimeout(() => {
      setIsScanning(false);
      const isValid =
        data.includes("blockchain") ||
        data.includes("diplome") ||
        data.includes("verify");

      if (isValid) {
        setVerificationResult(mockDiplomaData);
      } else {
        setVerificationResult({
          ...mockDiplomaData,
          isAuthentic: false,
          studentName: "Diplôme Non Reconnu",
          university: "",
          diplomaType: "",
          field: "",
          graduationDate: "",
          studentId: "",
        });
      }
    }, 2000);
  };

  const handleQrScan = () => {
    if (hasCamera) {
      startCamera();
    } else {
      // Simulation pour les appareils sans caméra
      setIsScanning(true);
      setTimeout(() => {
        setIsScanning(false);
        const isValid = Math.random() > 0.3;
        if (isValid) {
          setVerificationResult(mockDiplomaData);
        } else {
          setVerificationResult({
            ...mockDiplomaData,
            isAuthentic: false,
            studentName: "Diplôme Non Reconnu",
            university: "",
            diplomaType: "",
            field: "",
            graduationDate: "",
            studentId: "",
          });
        }
      }, 2000);
    }
  };

  const handleUrlVerification = () => {
    if (!qrCodeUrl.trim()) return;

    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      const isValid =
        qrCodeUrl.includes("blockchain") ||
        qrCodeUrl.includes("diplome") ||
        qrCodeUrl.includes("verify");
      if (isValid) {
        setVerificationResult(mockDiplomaData);
      } else {
        setVerificationResult({
          ...mockDiplomaData,
          isAuthentic: false,
          studentName: "Diplôme Non Reconnu",
          university: "",
          diplomaType: "",
          field: "",
          graduationDate: "",
          studentId: "",
        });
      }
    }, 1500);
  };

  const resetVerification = () => {
    setVerificationResult(null);
    setQrCodeUrl("");
    stopCamera();
  };

  // Fonctions de partage
  const shareOnTwitter = () => {
    const text = `Diplôme vérifié avec succès sur DiploChain ! ✅ ${verificationResult?.studentName} - ${verificationResult?.diplomaType}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text
    )}`;
    window.open(url, "_blank");
  };

  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      window.location.href
    )}`;
    window.open(url, "_blank");
  };

  const shareOnLinkedIn = () => {
    const text = `Diplôme vérifié avec succès sur DiploChain`;
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      window.location.href
    )}&title=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const shareByEmail = () => {
    const subject = "Vérification de Diplôme - DiploChain";
    const body = `Le diplôme de ${verificationResult?.studentName} a été vérifié avec succès sur la blockchain DiploChain.\n\nDétails:\n- Nom: ${verificationResult?.studentName}\n- Diplôme: ${verificationResult?.diplomaType}\n- Université: ${verificationResult?.university}\n- Date: ${verificationResult?.graduationDate}`;
    const url = `mailto:?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.open(url);
  };

  const copyToClipboard = async () => {
    const text = `Diplôme vérifié: ${verificationResult?.studentName} - ${verificationResult?.diplomaType} (${verificationResult?.university})`;
    try {
      await navigator.clipboard.writeText(text);
      // Vous pourriez ajouter une notification toast ici
    } catch (error) {
      console.error("Erreur lors de la copie:", error);
    }
  };

  // Fonctions de téléchargement
  const downloadPDF = () => {
    // Simulation de génération PDF
    const element = document.createElement("a");
    element.href =
      "data:application/pdf;base64,JVBERi0xLjQKJdPr6eEKMSAwIG9iago8PAovVGl0bGUgKFbDqXJpZmljYXRpb24gZGUgRGlwbMO0bWUpCi9Qcm9kdWNlciAoRGlwbG9DaGFpbikKL0NyZWF0aW9uRGF0ZSAoRDoyMDIzMTIwMTEyMDAwMFopCj4+CmVuZG9iago=";
    element.download = `verification-${verificationResult?.studentName?.replace(
      /\s+/g,
      "-"
    )}.pdf`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const downloadImage = () => {
    // Créer une image de la vérification
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (ctx) {
      canvas.width = 800;
      canvas.height = 600;

      // Background
      ctx.fillStyle = "#f8fafc";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Title
      ctx.fillStyle = "#0a1f44";
      ctx.font = "bold 32px Arial";
      ctx.textAlign = "center";
      ctx.fillText("Vérification de Diplôme", canvas.width / 2, 60);

      // Status
      ctx.fillStyle = verificationResult?.isAuthentic ? "#4caf50" : "#f44336";
      ctx.font = "bold 24px Arial";
      ctx.fillText(
        verificationResult?.isAuthentic
          ? "✅ AUTHENTIQUE"
          : "❌ NON AUTHENTIQUE",
        canvas.width / 2,
        120
      );

      // Details
      if (verificationResult?.isAuthentic) {
        ctx.fillStyle = "#374151";
        ctx.font = "18px Arial";
        ctx.textAlign = "left";
        const details = [
          `Nom: ${verificationResult.studentName}`,
          `Diplôme: ${verificationResult.diplomaType}`,
          `Université: ${verificationResult.university}`,
          `Date: ${new Date(
            verificationResult.graduationDate
          ).toLocaleDateString("fr-FR")}`,
          `Vérifié le: ${new Date().toLocaleDateString("fr-FR")}`,
        ];

        details.forEach((detail, index) => {
          ctx.fillText(detail, 50, 200 + index * 40);
        });
      }

      // Download
      const link = document.createElement("a");
      link.download = `verification-${verificationResult?.studentName?.replace(
        /\s+/g,
        "-"
      )}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const printVerification = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Vérification de Diplôme</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 20px; }
              .header { text-align: center; margin-bottom: 30px; }
              .status { font-size: 24px; font-weight: bold; margin: 20px 0; }
              .authentic { color: #4caf50; }
              .not-authentic { color: #f44336; }
              .details { margin: 20px 0; }
              .detail-item { margin: 10px 0; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>DiploChain - Vérification de Diplôme</h1>
              <div class="status ${
                verificationResult?.isAuthentic ? "authentic" : "not-authentic"
              }">
                ${
                  verificationResult?.isAuthentic
                    ? "✅ DIPLÔME AUTHENTIQUE"
                    : "❌ DIPLÔME NON AUTHENTIQUE"
                }
              </div>
            </div>
            ${
              verificationResult?.isAuthentic
                ? `
              <div class="details">
                <div class="detail-item"><strong>Nom:</strong> ${
                  verificationResult.studentName
                }</div>
                <div class="detail-item"><strong>Diplôme:</strong> ${
                  verificationResult.diplomaType
                }</div>
                <div class="detail-item"><strong>Université:</strong> ${
                  verificationResult.university
                }</div>
                <div class="detail-item"><strong>Filière:</strong> ${
                  verificationResult.field
                }</div>
                <div class="detail-item"><strong>Date d'obtention:</strong> ${new Date(
                  verificationResult.graduationDate
                ).toLocaleDateString("fr-FR")}</div>
                <div class="detail-item"><strong>Numéro matricule:</strong> ${
                  verificationResult.studentId
                }</div>
                <div class="detail-item"><strong>Hash blockchain:</strong> ${
                  verificationResult.blockchainHash
                }</div>
                <div class="detail-item"><strong>Vérifié le:</strong> ${new Date().toLocaleDateString(
                  "fr-FR"
                )} à ${new Date().toLocaleTimeString("fr-FR")}</div>
              </div>
            `
                : ""
            }
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  // Nettoyage lors du démontage du composant
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-tech-purple/10 to-blue-500/10 rounded-full border border-tech-purple/20 mb-4">
            <Shield className="h-4 w-4 text-tech-purple" />
            <span className="text-sm font-medium text-tech-purple">
              Vérification Blockchain
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold gradient-text">
            Vérification de Diplômes
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Scannez le QR code présent sur le diplôme physique pour vérifier son
            authenticité via la blockchain
          </p>
        </div>

        {verificationResult ? (
          <div className="space-y-8 animate-fadeIn">
            {/* Résultat de vérification */}
            <Card
              className={`border-0 shadow-2xl ${
                verificationResult.isAuthentic
                  ? "border-l-4 border-l-validation-green bg-gradient-to-r from-validation-green/5 to-green-500/5"
                  : "border-l-4 border-l-alert-red bg-gradient-to-r from-alert-red/5 to-red-500/5"
              }`}
            >
              <CardHeader className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-white/50 to-transparent"></div>
                <div className="relative flex items-center gap-4">
                  <div
                    className={`p-4 rounded-2xl shadow-xl ${
                      verificationResult.isAuthentic
                        ? "bg-gradient-to-r from-validation-green to-green-500"
                        : "bg-gradient-to-r from-alert-red to-red-500"
                    }`}
                  >
                    {verificationResult.isAuthentic ? (
                      <CheckCircle className="h-12 w-12 text-white" />
                    ) : (
                      <XCircle className="h-12 w-12 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <CardTitle
                      className={`text-3xl font-bold ${
                        verificationResult.isAuthentic
                          ? "text-validation-green"
                          : "text-alert-red"
                      }`}
                    >
                      {verificationResult.isAuthentic
                        ? "Diplôme Authentique"
                        : "Diplôme Non Authentique"}
                    </CardTitle>
                    <CardDescription className="text-lg mt-2">
                      {verificationResult.isAuthentic
                        ? "Ce diplôme est certifié et enregistré dans la blockchain"
                        : "Ce diplôme n'est pas reconnu dans notre système blockchain"}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              {verificationResult.isAuthentic && (
                <CardContent className="pt-6 space-y-8">
                  {/* Informations du diplôme */}
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-3">
                          <GraduationCap className="h-6 w-6 text-tech-purple" />
                          <p className="text-sm font-medium text-gray-600">
                            Nom du Diplômé
                          </p>
                        </div>
                        <p className="text-xl font-bold text-dark-blue">
                          {verificationResult.studentName}
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-3">
                          <Building className="h-6 w-6 text-tech-purple" />
                          <p className="text-sm font-medium text-gray-600">
                            Université
                          </p>
                        </div>
                        <p className="text-xl font-bold text-dark-blue">
                          {verificationResult.university}
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-3">
                          <FileText className="h-6 w-6 text-tech-purple" />
                          <p className="text-sm font-medium text-gray-600">
                            Type de Diplôme
                          </p>
                        </div>
                        <p className="text-xl font-bold text-dark-blue">
                          {verificationResult.diplomaType}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-3">
                          <FileText className="h-6 w-6 text-tech-purple" />
                          <p className="text-sm font-medium text-gray-600">
                            Filière
                          </p>
                        </div>
                        <p className="text-xl font-bold text-dark-blue">
                          {verificationResult.field}
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-3">
                          <Calendar className="h-6 w-6 text-tech-purple" />
                          <p className="text-sm font-medium text-gray-600">
                            Date d'Obtention
                          </p>
                        </div>
                        <p className="text-xl font-bold text-dark-blue">
                          {new Date(
                            verificationResult.graduationDate
                          ).toLocaleDateString("fr-FR")}
                        </p>
                      </div>

                      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-2xl border border-blue-200">
                        <div className="flex items-center gap-3 mb-3">
                          <FileText className="h-6 w-6 text-tech-purple" />
                          <p className="text-sm font-medium text-gray-600">
                            Numéro Matricule
                          </p>
                        </div>
                        <p className="text-xl font-bold text-dark-blue">
                          {verificationResult.studentId}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Signature Blockchain */}
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 rounded-2xl border border-gray-200">
                    <div className="flex items-center gap-3 mb-4">
                      <Shield className="h-6 w-6 text-tech-purple" />
                      <h3 className="text-lg font-bold text-dark-blue">
                        Signature Blockchain
                      </h3>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 mb-4">
                      <p className="font-mono text-sm text-gray-700 break-all">
                        {verificationResult.blockchainHash}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600">
                      Ce diplôme est sécurisé par une signature numérique unique
                      enregistrée dans la blockchain, garantissant son
                      authenticité et son intégrité. Vérifié le{" "}
                      {new Date(
                        verificationResult.verificationDate!
                      ).toLocaleDateString("fr-FR")}{" "}
                      à{" "}
                      {new Date(
                        verificationResult.verificationDate!
                      ).toLocaleTimeString("fr-FR")}
                      .
                    </p>
                  </div>

                  {/* Boutons d'action */}
                  <div className="flex flex-wrap gap-4 justify-center pt-6 border-t border-gray-200">
                    {/* Boutons de partage */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern">
                          <Share2 className="h-4 w-4 mr-2" />
                          Partager
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56">
                        <DropdownMenuItem onClick={shareOnTwitter}>
                          <Twitter className="h-4 w-4 mr-2 text-blue-400" />
                          Twitter
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={shareOnFacebook}>
                          <Facebook className="h-4 w-4 mr-2 text-blue-600" />
                          Facebook
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={shareOnLinkedIn}>
                          <Linkedin className="h-4 w-4 mr-2 text-blue-700" />
                          LinkedIn
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={shareByEmail}>
                          <Mail className="h-4 w-4 mr-2 text-gray-600" />
                          Email
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={copyToClipboard}>
                          <Copy className="h-4 w-4 mr-2 text-gray-600" />
                          Copier le lien
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Boutons de téléchargement */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button className="bg-gradient-to-r from-validation-green to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern">
                          <Download className="h-4 w-4 mr-2" />
                          Télécharger
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-56">
                        <DropdownMenuItem onClick={downloadPDF}>
                          <FileText className="h-4 w-4 mr-2 text-red-600" />
                          Certificat PDF
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={downloadImage}>
                          <Camera className="h-4 w-4 mr-2 text-purple-600" />
                          Image PNG
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={printVerification}>
                          <Printer className="h-4 w-4 mr-2 text-gray-600" />
                          Imprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>

                    <Button
                      onClick={resetVerification}
                      variant="outline"
                      className="bg-white/80 border-gray-300 hover:bg-gray-50 hover:border-gray-400 transition-all duration-300"
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Nouvelle Vérification
                    </Button>
                  </div>
                </CardContent>
              )}
            </Card>
          </div>
        ) : (
          <Tabs defaultValue="scan" className="w-full animate-slideIn">
            <TabsList className="grid w-full grid-cols-2 bg-white/80 backdrop-blur-sm shadow-lg border-0 p-1 h-14">
              <TabsTrigger
                value="scan"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-tech-purple data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 h-12"
              >
                <Camera className="h-4 w-4 mr-2" />
                Scanner QR Code
              </TabsTrigger>
              <TabsTrigger
                value="url"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-tech-purple data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 h-12"
              >
                <QrCode className="h-4 w-4 mr-2" />
                Saisir le Lien
              </TabsTrigger>
            </TabsList>

            <TabsContent value="scan">
              <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center gap-2 text-2xl text-dark-blue">
                    <ScanLine className="h-6 w-6 text-tech-purple" />
                    Scanner le QR Code
                  </CardTitle>
                  <CardDescription className="text-lg">
                    {hasCamera
                      ? "Pointez votre caméra vers le QR code imprimé sur le diplôme physique"
                      : "Votre appareil ne dispose pas de caméra ou l'accès a été refusé"}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  {cameraError && (
                    <Alert className="border-amber-200 bg-amber-50">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <AlertDescription className="text-amber-800">
                        {cameraError}
                      </AlertDescription>
                    </Alert>
                  )}

                  <div className="flex flex-col items-center space-y-6">
                    <div className="relative w-full max-w-md">
                      <div
                        className={`relative w-full h-80 border-4 rounded-2xl overflow-hidden transition-all duration-300 ${
                          scannerActive
                            ? "border-tech-purple shadow-2xl shadow-tech-purple/25"
                            : "border-dashed border-gray-300 bg-gradient-to-br from-gray-50 to-gray-100"
                        }`}
                      >
                        {scannerActive ? (
                          <>
                            <video
                              ref={videoRef}
                              autoPlay
                              playsInline
                              muted
                              className="w-full h-full object-cover"
                            />
                            <canvas ref={canvasRef} className="hidden" />

                            {/* Overlay de scan */}
                            <div className="absolute inset-0 pointer-events-none">
                              <div className="absolute inset-4 border-2 border-white rounded-xl">
                                <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-tech-purple rounded-tl-lg"></div>
                                <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-tech-purple rounded-tr-lg"></div>
                                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-tech-purple rounded-bl-lg"></div>
                                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-tech-purple rounded-br-lg"></div>
                              </div>

                              {/* Ligne de scan animée */}
                              <div className="absolute inset-x-4 top-1/2 h-0.5 bg-gradient-to-r from-transparent via-tech-purple to-transparent animate-pulse"></div>
                            </div>

                            {/* Instructions */}
                            <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white p-3 rounded-lg backdrop-blur-sm">
                              <p className="text-sm text-center">
                                <Sparkles className="h-4 w-4 inline mr-1" />
                                {scanningStatus}
                              </p>
                            </div>
                          </>
                        ) : isScanning ? (
                          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-tech-purple/10 to-blue-500/10">
                            <div className="animate-spin rounded-full h-16 w-16 border-4 border-tech-purple border-t-transparent mb-4"></div>
                            <p className="text-tech-purple font-medium text-lg">
                              Analyse en cours...
                            </p>
                            <p className="text-gray-600 text-sm mt-2">
                              Vérification blockchain
                            </p>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full">
                            {hasCamera ? (
                              <>
                                <div className="bg-gradient-to-r from-tech-purple to-blue-600 p-6 rounded-2xl shadow-xl mb-4">
                                  <Camera className="h-16 w-16 text-white" />
                                </div>
                                <p className="text-gray-500 text-center">
                                  Cliquez sur "Démarrer le Scan" pour activer la
                                  caméra
                                </p>
                              </>
                            ) : (
                              <>
                                <div className="bg-gradient-to-r from-gray-400 to-gray-500 p-6 rounded-2xl shadow-xl mb-4">
                                  <CameraOff className="h-16 w-16 text-white" />
                                </div>
                                <p className="text-gray-500 text-center">
                                  Caméra non disponible
                                  <br />
                                  Utilisez l'onglet "Saisir le Lien"
                                </p>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      {scannerActive ? (
                        <Button
                          onClick={stopCamera}
                          variant="outline"
                          className="bg-white/80 border-gray-300 hover:bg-gray-50"
                        >
                          <CameraOff className="h-4 w-4 mr-2" />
                          Arrêter
                        </Button>
                      ) : (
                        <Button
                          onClick={handleQrScan}
                          disabled={isScanning}
                          className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern px-8"
                        >
                          {isScanning ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                              Scan en cours...
                            </>
                          ) : (
                            <>
                              <QrCode className="h-4 w-4 mr-2" />
                              Démarrer le Scan
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="url">
              <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-2xl text-dark-blue">
                    <QrCode className="h-6 w-6 text-tech-purple" />
                    Vérification par Lien
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Collez le lien du QR code pour vérifier le diplôme
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="qr-url" className="text-sm font-medium">
                      Lien du QR Code
                    </Label>
                    <Input
                      id="qr-url"
                      placeholder="https://blockchain.diplome.ci/verify/..."
                      value={qrCodeUrl}
                      onChange={(e) => setQrCodeUrl(e.target.value)}
                      className="h-12 border-0 bg-gray-50/80 focus:bg-white transition-colors shadow-inner"
                    />
                  </div>

                  <Button
                    onClick={handleUrlVerification}
                    disabled={isScanning || !qrCodeUrl.trim()}
                    className="w-full h-12 bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern"
                  >
                    {isScanning ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                        Vérification en cours...
                      </>
                    ) : (
                      <>
                        <Shield className="h-4 w-4 mr-2" />
                        Vérifier le Diplôme
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}

        {/* Instructions */}
        <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm animate-fadeIn">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-dark-blue">
              <Sparkles className="h-5 w-5 text-tech-purple" />
              Comment utiliser la vérification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: "1",
                  title: "Localisez le QR Code",
                  description:
                    "Trouvez le QR code imprimé sur le diplôme physique",
                  icon: QrCode,
                  color: "from-tech-purple to-blue-600",
                },
                {
                  step: "2",
                  title: "Scannez ou saisissez",
                  description:
                    "Utilisez la caméra pour scanner ou saisissez le lien manuellement",
                  icon: Camera,
                  color: "from-blue-600 to-purple-600",
                },
                {
                  step: "3",
                  title: "Vérification instantanée",
                  description:
                    "Obtenez le résultat de vérification blockchain en temps réel",
                  icon: Shield,
                  color: "from-purple-600 to-pink-600",
                },
              ].map((instruction, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div
                    className={`bg-gradient-to-r ${instruction.color} text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold shadow-lg flex-shrink-0`}
                  >
                    {instruction.step}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <instruction.icon className="h-5 w-5 text-tech-purple" />
                      <p className="font-semibold text-dark-blue">
                        {instruction.title}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600">
                      {instruction.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
