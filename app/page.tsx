import Image from "next/image";
import Link from "next/link";
import {
  QrCode,
  Shield,
  University,
  Users,
  CheckCircle,
  Sparkles,
  ArrowRight,
  Zap,
  Globe,
  Lock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-72 h-72 bg-tech-purple/10 rounded-full blur-3xl animate-float"></div>
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
        </div>

        <div className="relative container mx-auto px-6">
          <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
            <div className="space-y-8 lg:w-1/2 animate-fadeIn">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-tech-purple/10 to-blue-500/10 rounded-full border border-tech-purple/20">
                  <Sparkles className="h-4 w-4 text-tech-purple" />
                  <span className="text-sm font-medium text-tech-purple">
                    Révolution Blockchain
                  </span>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  <span className="gradient-text">Écosystème</span>
                  <br />
                  <span className="text-dark-blue">de Confiance</span>
                  <br />
                  <span className="text-gray-600 text-3xl lg:text-4xl font-normal">
                    pour les Diplômes Ivoiriens
                  </span>
                </h1>

                <p className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                  Une plateforme révolutionnaire qui combine{" "}
                  <span className="font-semibold text-tech-purple">
                    blockchain
                  </span>
                  ,
                  <span className="font-semibold text-tech-purple">
                    {" "}
                    intelligence artificielle
                  </span>{" "}
                  et
                  <span className="font-semibold text-tech-purple">
                    {" "}
                    QR code
                  </span>{" "}
                  pour sécuriser et vérifier l'authenticité des diplômes
                  universitaires.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-xl shadow-tech-purple/25 hover:shadow-tech-purple/40 transition-all duration-300 btn-modern group"
                >
                  <Link
                    href="/verification"
                    className="flex items-center gap-2"
                  >
                    Vérifier un Diplôme
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-tech-purple/30 text-tech-purple hover:bg-tech-purple/5 hover:border-tech-purple/50 transition-all duration-300 hover-lift bg-transparent"
                >
                  En savoir plus
                </Button>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">100+</div>
                  <div className="text-sm text-gray-600">Universités</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">10K+</div>
                  <div className="text-sm text-gray-600">
                    Diplômes Sécurisés
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold gradient-text">99.9%</div>
                  <div className="text-sm text-gray-600">Fiabilité</div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 animate-slideIn">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-tech-purple to-blue-600 rounded-3xl blur-3xl opacity-20 animate-pulse-glow"></div>
                <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20">
                  <Image
                    src="/images/diplomachain-logo.jpg"
                    alt="Logo DiplomaChain - Chaîne blockchain 3D représentant la sécurisation des diplômes"
                    width={500}
                    height={400}
                    className="w-full h-auto rounded-2xl"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Main Interfaces */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
              Deux Interfaces, Un Écosystème
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une solution complète qui connecte les universités, les
              entreprises et le grand public dans un écosystème de confiance
              numérique.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Interface 1 - Verification */}
            <Card className="group relative overflow-hidden border-0 shadow-2xl hover-lift hover-glow bg-gradient-to-br from-white to-blue-50/50 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-tech-purple/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="text-center relative z-10 pb-6">
                <div className="relative mx-auto mb-6">
                  <div className="bg-gradient-to-br from-tech-purple to-blue-600 p-6 rounded-2xl shadow-xl">
                    <QrCode className="text-white h-12 w-12" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-tech-purple to-blue-600 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
                </div>
                <CardTitle className="text-2xl font-bold text-dark-blue mb-2">
                  Vérification par QR Code
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Pour le grand public, institutions et recruteurs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 relative z-10">
                <div className="space-y-4">
                  {[
                    "Scan instantané de QR code",
                    "Vérification blockchain automatique",
                    "Résultats instantanés et fiables",
                  ].map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 group/item"
                    >
                      <div className="bg-gradient-to-r from-validation-green to-green-500 p-1 rounded-full">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern group/btn"
                >
                  <Link
                    href="/verification"
                    className="flex items-center justify-center gap-2"
                  >
                    Accéder à la Vérification
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Interface 2 - Universities */}
            <Card className="group relative overflow-hidden border-0 shadow-2xl hover-lift hover-glow bg-gradient-to-br from-white to-purple-50/50 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-dark-blue/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardHeader className="text-center relative z-10 pb-6">
                <div className="relative mx-auto mb-6">
                  <div className="bg-gradient-to-br from-dark-blue to-purple-600 p-6 rounded-2xl shadow-xl">
                    <University className="text-white h-12 w-12" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-dark-blue to-purple-600 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
                </div>
                <CardTitle className="text-2xl font-bold text-dark-blue mb-2">
                  Espace Universités
                </CardTitle>
                <CardDescription className="text-gray-600 text-lg">
                  Réservé aux établissements d'enseignement supérieur
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6 relative z-10">
                <div className="space-y-4">
                  {[
                    "Soumission sécurisée des diplômes",
                    "Extraction automatique par IA",
                    "Suivi des validations en temps réel",
                  ].map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 group/item"
                    >
                      <div className="bg-gradient-to-r from-validation-green to-green-500 p-1 rounded-full">
                        <CheckCircle className="h-4 w-4 text-white" />
                      </div>
                      <span className="text-gray-700 group-hover/item:text-gray-900 transition-colors">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                <Button
                  asChild
                  className="w-full bg-gradient-to-r from-dark-blue to-purple-600 hover:from-dark-blue/90 hover:to-purple-600/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 btn-modern group/btn"
                >
                  <Link
                    href="/universite/login"
                    className="flex items-center justify-center gap-2"
                  >
                    Connexion Université
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-blue-50/50"></div>
        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
              Comment ça fonctionne
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un processus simple et sécurisé en trois étapes pour garantir
              l'authenticité de vos diplômes
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: University,
                title: "1. Soumission",
                description:
                  "Les universités téléchargent les diplômes PDF. Notre IA extrait automatiquement toutes les informations.",
                color: "from-tech-purple to-blue-600",
              },
              {
                icon: Shield,
                title: "2. Validation",
                description:
                  "Validation rigoureuse puis inscription sécurisée dans la blockchain avec génération d'un QR code unique à imprimer sur le diplôme.",
                color: "from-blue-600 to-purple-600",
              },
              {
                icon: QrCode,
                title: "3. Vérification",
                description:
                  "Scan du QR code imprimé sur le diplôme physique pour vérification instantanée de l'authenticité via la signature blockchain.",
                color: "from-purple-600 to-pink-600",
              },
            ].map((step, index) => (
              <Card
                key={index}
                className="group relative overflow-hidden border-0 shadow-xl hover-lift bg-white/80 backdrop-blur-sm"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <CardContent className="p-8 relative z-10">
                  <div className="relative mb-6">
                    <div
                      className={`bg-gradient-to-br ${step.color} p-4 rounded-2xl shadow-lg w-fit`}
                    >
                      <step.icon className="text-white h-8 w-8" />
                    </div>
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-2xl blur-xl opacity-30 animate-pulse`}
                    ></div>
                  </div>
                  <h3 className="text-xl font-bold text-dark-blue mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-dark-blue via-dark-blue to-purple-900"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-20 left-20 w-64 h-64 bg-tech-purple rounded-full blur-3xl animate-float"></div>
            <div
              className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500 rounded-full blur-3xl animate-float"
              style={{ animationDelay: "2s" }}
            ></div>
          </div>
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
              Avantages de la Plateforme
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto">
              Une technologie de pointe au service de l'éducation et de la
              confiance numérique
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: Zap,
                title: "Technologie de pointe",
                description:
                  "Combinaison unique de blockchain, IA et QR code pour une sécurité maximale.",
                color: "from-yellow-400 to-orange-500",
              },
              {
                icon: Users,
                title: "Accessible à tous",
                description:
                  "Interface simple pour les universités et vérification instantanée pour le grand public.",
                color: "from-blue-400 to-cyan-500",
              },
              {
                icon: Lock,
                title: "Sécurité inviolable",
                description:
                  "Protection contre la falsification grâce à la technologie blockchain décentralisée.",
                color: "from-green-400 to-emerald-500",
              },
              {
                icon: Globe,
                title: "Écosystème complet",
                description:
                  "Solution end-to-end de la soumission à la vérification des diplômes.",
                color: "from-purple-400 to-pink-500",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start gap-6 p-6 rounded-2xl glass hover:bg-white/10 transition-all duration-300 hover-lift">
                  <div className="relative">
                    <div
                      className={`bg-gradient-to-br ${benefit.color} p-3 rounded-xl shadow-lg`}
                    >
                      <benefit.icon className="h-6 w-6 text-white" />
                    </div>
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${benefit.color} rounded-xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity`}
                    ></div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-white/90 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-white/80 leading-relaxed group-hover:text-white/70 transition-colors">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50 to-purple-50"></div>
        <div className="container mx-auto px-6 relative">
          <div className="text-center max-w-4xl mx-auto animate-fadeIn">
            <h2 className="text-4xl lg:text-5xl font-bold gradient-text mb-6">
              Prêt à Révolutionner la Certification ?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Rejoignez l'écosystème DiplomaChain et participez à la
              transformation numérique de l'éducation en Côte d'Ivoire.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-tech-purple to-blue-600 hover:from-tech-purple/90 hover:to-blue-600/90 text-white shadow-xl shadow-tech-purple/25 hover:shadow-tech-purple/40 transition-all duration-300 btn-modern group"
              >
                <Link href="/verification" className="flex items-center gap-2">
                  Commencer Maintenant
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-tech-purple/30 text-tech-purple hover:bg-tech-purple/5 hover:border-tech-purple/50 transition-all duration-300 bg-transparent"
              >
                <Link href="/universite/login">Espace Université</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
