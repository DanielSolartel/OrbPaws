import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProfessionalDashboard } from "./ProfessionalDashboard";
import {
  Eye,
  Shield,
  QrCode,
  Phone,
  MapPin,
  Lock,
  CheckCircle2,
  AlertTriangle,
  Syringe,
  ArrowRight,
  ArrowLeft,
  Scan,
  Database,
  Activity,
  User,
  Mail,
  KeyRound,
  Building,
  AlertCircle,
  Biohazard
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

interface QRScanExperienceProps {
  onBack?: () => void;
  initialCase?: "safe" | "risk";
}

export function QRScanExperience({ onBack, initialCase }: QRScanExperienceProps = {}) {
  const [scanningPhase, setScanningPhase] = useState<"selecting" | "scanning" | "complete">(
    initialCase ? "scanning" : "selecting"
  );
  const [selectedCase, setSelectedCase] = useState<"safe" | "risk" | null>(initialCase || null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    if (selectedCase && scanningPhase === "scanning") {
      const timer = setTimeout(() => {
        setScanningPhase("complete");
      }, 1500); // Reduced to 1.5 seconds for better UX
      return () => clearTimeout(timer);
    }
  }, [selectedCase, scanningPhase]);

  const handleCaseSelection = (caseType: "safe" | "risk") => {
    setSelectedCase(caseType);
    setScanningPhase("scanning");
  };

  const handleProfessionalLogin = () => {
    setShowLoginModal(false);
    setShowDashboard(true);
  };

  const handleBackFromDashboard = () => {
    setShowDashboard(false);
    setShowLoginModal(false);
  };

  const handleBackToSelection = () => {
    setScanningPhase("selecting");
    setSelectedCase(null);
    setShowLoginModal(false);
    setShowDashboard(false);
  };

  if (showDashboard && selectedCase) {
    return (
      <ProfessionalDashboard
        dogCase={selectedCase}
        onBack={handleBackFromDashboard}
      />
    );
  }

  // Case Selection Screen
  if (scanningPhase === "selecting") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0f1f3d] to-[#1e3a5f] flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          {onBack && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-white hover:bg-white/10 mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver
            </Button>
          )}

          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#00d9ff]/20 flex items-center justify-center">
              <Scan className="w-10 h-10 text-[#00d9ff]" />
            </div>
            <h1 className="text-4xl text-white mb-3">Simulación de Escaneo QR</h1>
            <p className="text-gray-300 text-lg">
              Selecciona el tipo de caso para experimentar el flujo completo
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Safe Case */}
            <Card
              className="p-6 cursor-pointer hover:shadow-2xl transition-all border-2 hover:border-[#00d9ff] group"
              onClick={() => handleCaseSelection("safe")}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl text-[#0f1f3d] mb-1">Caso Seguro</h3>
                  <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                    Sin riesgo zoonótico
                  </Badge>
                </div>
              </div>

              <p className="text-[#7a8394] mb-4">
                Experimenta el perfil de un perro rescatado con estado de salud estable, vacunas al día y elegible para adopción.
              </p>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-[#7a8394]">Perfil completo de Luna</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-[#7a8394]">Estado de vacunación actualizado</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="text-[#7a8394]">Panel profesional veterinario</span>
                </div>
              </div>

              <Button className="w-full bg-[#00d9ff] hover:bg-[#00d9ff]/90 text-[#0f1f3d] group-hover:shadow-lg">
                Escanear QR - Caso Seguro
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>

            {/* Risk Case */}
            <Card
              className="p-6 cursor-pointer hover:shadow-2xl transition-all border-2 hover:border-red-500 group"
              onClick={() => handleCaseSelection("risk")}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-xl bg-red-500/10 flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
                <div>
                  <h3 className="text-xl text-[#0f1f3d] mb-1">Caso de Riesgo</h3>
                  <Badge className="bg-red-500/10 text-red-700 border-red-500/20">
                    Alerta zoonótica
                  </Badge>
                </div>
              </div>

              <p className="text-[#7a8394] mb-4">
                Explora cómo el sistema maneja casos de posible riesgo zoonótico, con protocolos de seguridad y aislamiento activos.
              </p>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span className="text-[#7a8394]">Perfil de Rocky bajo observación</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span className="text-[#7a8394]">Protocolo de aislamiento activo</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span className="text-[#7a8394]">Dashboard de monitoreo crítico</span>
                </div>
              </div>

              <Button className="w-full bg-red-500 hover:bg-red-600 text-white group-hover:shadow-lg">
                Escanear QR - Caso Riesgo
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Card>
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-400 text-sm">
              Todos los datos son ficticios para propósitos demostrativos
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Scanning Animation
  if (scanningPhase === "scanning") {
    return (
      <div className={`min-h-screen ${selectedCase === "safe" ? "bg-gradient-to-br from-[#0f1f3d] to-[#1e3a5f]" : "bg-gradient-to-br from-red-900 to-orange-900"} flex items-center justify-center p-4`}>
        <div className="text-center">
          {/* QR Scan Animation */}
          <div className="relative w-64 h-64 mx-auto mb-8">
            <div className={`absolute inset-0 border-4 ${selectedCase === "safe" ? "border-[#00d9ff]" : "border-red-500"} rounded-3xl animate-pulse`} />
            <div className={`absolute inset-4 border-2 ${selectedCase === "safe" ? "border-[#00d9ff]/50" : "border-red-500/50"} rounded-2xl`} />

            <div className="absolute inset-8 bg-white rounded-xl flex items-center justify-center">
              <QrCode className="w-32 h-32 text-[#0f1f3d]" />
            </div>

            <div className="absolute inset-0 overflow-hidden rounded-3xl">
              <div className={`absolute w-full h-1 ${selectedCase === "safe" ? "bg-[#00d9ff]" : "bg-red-500"} shadow-lg animate-scan`} />
            </div>

            <div className={`absolute top-0 left-0 w-16 h-16 border-l-4 border-t-4 ${selectedCase === "safe" ? "border-[#ff8c42]" : "border-yellow-500"} rounded-tl-3xl`} />
            <div className={`absolute top-0 right-0 w-16 h-16 border-r-4 border-t-4 ${selectedCase === "safe" ? "border-[#ff8c42]" : "border-yellow-500"} rounded-tr-3xl`} />
            <div className={`absolute bottom-0 left-0 w-16 h-16 border-l-4 border-b-4 ${selectedCase === "safe" ? "border-[#ff8c42]" : "border-yellow-500"} rounded-bl-3xl`} />
            <div className={`absolute bottom-0 right-0 w-16 h-16 border-r-4 border-b-4 ${selectedCase === "safe" ? "border-[#ff8c42]" : "border-yellow-500"} rounded-br-3xl`} />
          </div>

          <div className="space-y-3">
            <div className={`flex items-center justify-center gap-2 ${selectedCase === "safe" ? "text-[#00d9ff]" : "text-red-300"}`}>
              <Scan className="w-5 h-5 animate-pulse" />
              <span className="text-lg">Escaneando código QR...</span>
            </div>
            <div className="text-gray-300 text-sm">
              Verificando identidad biométrica
            </div>
            {selectedCase === "risk" && (
              <div className="flex items-center justify-center gap-2 text-yellow-300 text-sm animate-pulse">
                <AlertTriangle className="w-4 h-4" />
                <span>Detectando alertas médicas...</span>
              </div>
            )}
            <div className="flex items-center justify-center gap-2 text-gray-400 text-xs mt-2">
              <Shield className="w-4 h-4" />
              <span>Identidad Verificada por Orbs Paws</span>
            </div>
            <div className="mt-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 text-green-300">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm">Identidad Verificada</span>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes scan {
            0% { top: 0; }
            50% { top: 100%; }
            100% { top: 0; }
          }
          .animate-scan {
            animation: scan 2s ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  // Profile View (Complete)
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={onBack || handleBackToSelection}
          className="bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver
        </Button>
      </div>

      {selectedCase === "safe" ? <SafeDogProfile onAccessProfessional={() => setShowLoginModal(true)} /> : <RiskDogProfile onAccessProfessional={() => setShowLoginModal(true)} />}

      {/* Professional Login Modal */}
      <Dialog open={showLoginModal} onOpenChange={setShowLoginModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl">
              <Shield className="w-6 h-6 text-[#00d9ff]" />
              Acceso Profesional Seguro
            </DialogTitle>
            <DialogDescription>
              Credenciales pre-cargadas para demo instantánea
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Institution Type - Pre-filled */}
            <div className="space-y-2">
              <Label htmlFor="institution" className="flex items-center gap-2">
                <Building className="w-4 h-4 text-[#00d9ff]" />
                Tipo de Institución
              </Label>
              <Select defaultValue="veterinary">
                <SelectTrigger id="institution" className="border-[#00d9ff]/30">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="veterinary">Hospital Veterinario</SelectItem>
                  <SelectItem value="shelter">Refugio</SelectItem>
                  <SelectItem value="government">Entidad Gubernamental</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Professional ID - Pre-filled */}
            <div className="space-y-2">
              <Label htmlFor="professional-id" className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#00d9ff]" />
                ID Profesional
              </Label>
              <Input
                id="professional-id"
                value="VET-OP-2026-001"
                readOnly
                className="border-[#00d9ff]/30 bg-green-50"
              />
            </div>

            {/* Email - Pre-filled */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00d9ff]" />
                Email Institucional
              </Label>
              <Input
                id="email"
                type="email"
                value="vet.huellitas@correo.com"
                readOnly
                className="border-[#00d9ff]/30 bg-green-50"
              />
            </div>

            {/* Credential Code - Pre-filled */}
            <div className="space-y-2">
              <Label htmlFor="credential" className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-[#00d9ff]" />
                Código de Credencial
              </Label>
              <Input
                id="credential"
                value="OP-SECURE-ACCESS"
                readOnly
                className="border-[#00d9ff]/30 bg-green-50"
              />
            </div>

            {/* Demo Verified Badge */}
            <Card className="p-4 bg-gradient-to-br from-green-50 to-[#00d9ff]/5 border-green-500/20">
              <div className="flex items-center gap-2 text-green-700 mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-medium">Credenciales Demo Verificadas</span>
              </div>
              <p className="text-xs text-green-600">
                Datos precargados para acceso instantáneo al panel profesional
              </p>
            </Card>

            {/* Access Button */}
            <Button
              className="w-full bg-[#00d9ff] hover:bg-[#00d9ff]/90 text-[#0f1f3d]"
              size="lg"
              onClick={handleProfessionalLogin}
            >
              Acceder al Panel Profesional
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            {/* Security Note */}
            <div className="flex items-start gap-2 p-3 rounded-lg bg-blue-50 border border-blue-200">
              <Database className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-blue-700">
                Acceso monitoreado y protegido a través de los protocolos de seguridad blockchain de Orbs Paws.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Safe Dog Profile Component
function SafeDogProfile({ onAccessProfessional }: { onAccessProfessional: () => void }) {
  return (
    <>
      {/* Header with Dog Photo */}
      <div className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1615221147599-d7cb3cd85478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoYXBweSUyMHJlc2N1ZWQlMjBkb2clMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzgxODI5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luna"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-transparent to-transparent" />

        {/* Iris Biometric Overlay */}
        <div className="absolute top-20 right-8 w-32 h-32 hidden sm:block">
          <div className="relative w-full h-full">
            <div className="absolute inset-0 rounded-full border-2 border-[#00d9ff] animate-pulse" />
            <div className="absolute inset-2 rounded-full border border-[#00d9ff]/50" />
            <Eye className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-[#00d9ff]" />
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-white bg-[#00d9ff]/90 px-2 py-1 rounded-full whitespace-nowrap">
              Iris Verificado
            </div>
          </div>
        </div>

        {/* Status Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <Badge className="bg-[#00d9ff] text-[#0f1f3d] shadow-lg">
            <Shield className="w-3 h-3 mr-1" />
            Protegida por Orbs Paws
          </Badge>
          <Badge className="bg-green-500 text-white shadow-lg">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Verificada & Monitoreada
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 -mt-20 relative z-10">
        {/* Dog Info Card */}
        <Card className="p-6 mb-6 shadow-xl">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl mb-1 text-[#0f1f3d]">Luna</h1>
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                Rescatada & Protegida
              </Badge>
            </div>
            <div className="text-right text-sm text-[#7a8394]">
              <div>ID: QR-2024-COL-8472</div>
              <div className="text-xs">Registrado: Ene 2024</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-[#7a8394]">Raza</div>
              <div className="text-[#0f1f3d]">Mestiza</div>
            </div>
            <div>
              <div className="text-[#7a8394]">Edad</div>
              <div className="text-[#0f1f3d]">3 años</div>
            </div>
            <div>
              <div className="text-[#7a8394]">Esterilizada</div>
              <div className="text-[#0f1f3d] flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                Sí
              </div>
            </div>
            <div>
              <div className="text-[#7a8394]">Refugio</div>
              <div className="text-[#0f1f3d] text-xs">Fundación Huellitas Popayán</div>
            </div>
          </div>
        </Card>

        {/* Quick Health Status Cards - Safe Version */}
        <div className="space-y-4 mb-6">
          {/* Vaccination Status */}
          <Card className="p-5 border-l-4 border-green-500">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center flex-shrink-0">
                <Syringe className="w-6 h-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#0f1f3d] mb-2">Estado de Vacunación</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#7a8394]">Rabia</span>
                    <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Actualizada
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#7a8394]">Parvovirus</span>
                    <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Actualizada
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#7a8394]">Moquillo</span>
                    <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Actualizada
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Behavior Alert */}
          <Card className="p-5 border-l-4 border-yellow-500">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#0f1f3d] mb-2">Información de Comportamiento</h3>
                <ul className="space-y-1 text-sm text-[#7a8394]">
                  <li>• Nerviosa con extraños</li>
                  <li>• Acercarse con calma</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Medical Status */}
          <Card className="p-5 border-l-4 border-blue-500">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#0f1f3d] mb-2">Estado Médico</h3>
                <p className="text-sm text-[#7a8394] mb-2">
                  Bajo tratamiento dermatológico
                </p>
                <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">
                  Condición no peligrosa
                </Badge>
              </div>
            </div>
          </Card>

          {/* Emergency Contact */}
          <Card className="p-5 border-l-4 border-red-500">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#0f1f3d] mb-2">Contacto de Emergencia</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#7a8394]">Refugio</span>
                    <a href="tel:+573125550123" className="text-[#00d9ff] hover:underline">
                      +57 (312) 555-0123
                    </a>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#7a8394]">Emergencia Vet</span>
                    <a href="tel:+573125550911" className="text-[#00d9ff] hover:underline">
                      +57 (312) 555-0911
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Public Health & Safety Section */}
        <Card className="p-6 mb-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-500/20">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
              <Shield className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-[#0f1f3d] mb-1">Información de Salud Pública y Seguridad</h3>
              <p className="text-sm text-[#7a8394]">Datos verificados por profesionales veterinarios</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#7a8394]">
                No se detectaron enfermedades zoonóticas peligrosas
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#7a8394]">
                El animal es monitoreado periódicamente
              </p>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-[#7a8394]">
                Seguro asistir con cuidado y respeto
              </p>
            </div>
          </div>
        </Card>

        {/* Last Veterinary Attention */}
        <Card className="p-6 mb-6">
          <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#00d9ff]" />
            Última Atención Veterinaria
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[#7a8394]">Fecha</span>
              <span className="text-[#0f1f3d]">Mayo 2, 2026</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7a8394]">Ubicación</span>
              <span className="text-[#0f1f3d]">Campaña Veterinaria Popayán</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7a8394]">Refugio Actual</span>
              <span className="text-[#0f1f3d]">Fundación Huellitas</span>
            </div>
          </div>
        </Card>

        {/* Restricted Access Section */}
        <Card className="p-6 bg-gradient-to-br from-[#0f1f3d] to-[#1e3a5f] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-32 h-32 border-2 border-white rounded-full" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-2 border-white rounded-full" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <Lock className="w-6 h-6 text-[#ff8c42]" />
              </div>
              <h3 className="text-xl">Historial Médico Restringido</h3>
            </div>

            <p className="text-gray-300 mb-6 text-sm">
              Los registros médicos detallados están protegidos y disponibles únicamente para personal veterinario autorizado y refugios registrados.
            </p>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-2">
                  <Shield className="w-6 h-6 text-[#00d9ff]" />
                </div>
                <div className="text-xs text-gray-400">Blockchain</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-2">
                  <Database className="w-6 h-6 text-[#00d9ff]" />
                </div>
                <div className="text-xs text-gray-400">Encrypted</div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-2">
                  <Eye className="w-6 h-6 text-[#00d9ff]" />
                </div>
                <div className="text-xs text-gray-400">Verified</div>
              </div>
            </div>

            <Button
              className="w-full bg-white text-[#0f1f3d] hover:bg-gray-100"
              size="lg"
              onClick={onAccessProfessional}
            >
              Acceder Portal Profesional
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <div className="mt-4 text-center text-xs text-gray-400">
              Solo personal autorizado • Acceso auditado
            </div>
          </div>
        </Card>

        {/* Footer Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-200">
            <Shield className="w-4 h-4 text-[#00d9ff]" />
            <span className="text-sm text-[#7a8394]">Powered by</span>
            <span className="text-[#0f1f3d]">Orbs Paws</span>
          </div>
        </div>
      </div>
    </>
  );
}

// Risk Dog Profile Component
function RiskDogProfile({ onAccessProfessional }: { onAccessProfessional: () => void }) {
  return (
    <>
      {/* Header with Dog Photo - Risk */}
      <div className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1589896635026-dffc89ffb669?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNjdWVkJTIwc3RyYXklMjBkb2clMjBjbG9zZSUyMHVwJTIwZXllJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4MTgyOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Rocky"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-red-900/20 to-transparent" />

        {/* Warning Banner */}
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-red-600 to-orange-600 text-white p-3">
          <div className="flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
            <span className="font-medium">Posible Riesgo Zoonótico Detectado</span>
          </div>
        </div>

        {/* Biohazard Indicator */}
        <div className="absolute top-20 right-8 w-32 h-32 hidden sm:block">
          <div className="relative w-full h-full">
            <div className="absolute inset-0 rounded-full border-2 border-red-500 animate-pulse" />
            <div className="absolute inset-2 rounded-full border border-red-500/50" />
            <Biohazard className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-red-500" />
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-white bg-red-500/90 px-2 py-1 rounded-full whitespace-nowrap">
              Bajo Observación
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <div className="absolute top-20 left-4">
          <Badge className="bg-red-500 text-white shadow-lg">
            <AlertTriangle className="w-3 h-3 mr-1" />
            Bajo Observación
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 -mt-20 relative z-10">
        {/* Dog Info Card */}
        <Card className="p-6 mb-6 shadow-xl border-2 border-red-500/20">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl mb-1 text-[#0f1f3d]">Rocky</h1>
              <Badge className="bg-red-500/10 text-red-700 border-red-500/20">
                Bajo Observación
              </Badge>
            </div>
            <div className="text-right text-sm text-[#7a8394]">
              <div>ID: QR-2026-COL-5894</div>
              <div className="text-xs">Registrado: Abr 2026</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-[#7a8394]">Raza</div>
              <div className="text-[#0f1f3d]">Mestizo</div>
            </div>
            <div>
              <div className="text-[#7a8394]">Edad</div>
              <div className="text-[#0f1f3d]">4 años (est.)</div>
            </div>
            <div>
              <div className="text-[#7a8394]">Estado</div>
              <div className="text-red-600 flex items-center gap-1">
                <AlertCircle className="w-4 h-4" />
                Aislamiento
              </div>
            </div>
            <div>
              <div className="text-[#7a8394]">Última Ubicación</div>
              <div className="text-[#0f1f3d] text-xs">Comuna 2, Popayán</div>
            </div>
          </div>
        </Card>

        {/* CRITICAL ALERT */}
        <Card className="p-6 mb-6 bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-500/30">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-7 h-7 text-red-600 animate-pulse" />
            </div>
            <div className="flex-1">
              <h3 className="text-red-900 mb-3 text-lg">Animal Bajo Observación Veterinaria</h3>
              <p className="text-red-700 mb-4">
                Este animal se encuentra actualmente bajo observación veterinaria debido a posible riesgo zoonótico.
              </p>
              <div className="bg-white/50 p-4 rounded-lg mb-4">
                <div className="text-sm text-red-900 mb-1">Condición Posible:</div>
                <div className="text-red-700 font-medium">Leptospirosis (Pendiente confirmación de laboratorio)</div>
              </div>
              <h4 className="text-red-900 mb-2 font-medium">Recomendaciones Públicas:</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-sm text-red-700">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>NO acercarse agresivamente</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-red-700">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>NO tocar saliva o heridas</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-red-700">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>NO intentar transportar el animal personalmente</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-red-700">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>Contactar personal de rescate inmediatamente</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Emergency Contact */}
        <Card className="p-6 mb-6 bg-gradient-to-br from-red-600 to-orange-600 text-white">
          <h3 className="text-xl mb-4 flex items-center gap-2">
            <Phone className="w-6 h-6" />
            Acción de Emergencia
          </h3>
          <p className="mb-4">
            Si observas a este animal, contacta inmediatamente la línea de emergencia veterinaria:
          </p>
          <Button
            size="lg"
            className="w-full bg-white text-red-600 hover:bg-gray-100"
            asChild
          >
            <a href="tel:+573219876543">
              <Phone className="mr-2 w-5 h-5" />
              +57 (321) 987-6543
            </a>
          </Button>
        </Card>

        {/* Medical Status */}
        <Card className="p-6 mb-6 border-l-4 border-orange-500">
          <h3 className="text-[#0f1f3d] mb-3 flex items-center gap-2">
            <Activity className="w-5 h-5 text-orange-600" />
            Estado Médico
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[#7a8394]">Protocolo Activo</span>
              <Badge className="bg-orange-500/10 text-orange-700 border-orange-500/20">
                Aislamiento Temporal
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7a8394]">Nivel de Riesgo</span>
              <Badge className="bg-red-500/10 text-red-700 border-red-500/20">
                En Espera de Confirmación
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#7a8394]">Monitoreo</span>
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                Autoridades Veterinarias
              </Badge>
            </div>
          </div>
        </Card>

        {/* Public Safety */}
        <Card className="p-6 mb-6 bg-yellow-50 border-2 border-yellow-500/30">
          <h3 className="text-[#0f1f3d] mb-3 flex items-center gap-2">
            <Shield className="w-5 h-5 text-yellow-600" />
            Seguridad Pública
          </h3>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800">
                Mantener distancia segura
              </p>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800">
                Reportar avistamientos a autoridades
              </p>
            </div>
            <div className="flex items-start gap-2">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800">
                Prevenir contacto con niños o mascotas
              </p>
            </div>
          </div>
        </Card>

        {/* Restricted Access Section */}
        <Card className="p-6 bg-gradient-to-br from-red-900 to-orange-900 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-32 h-32 border-2 border-white rounded-full" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-2 border-white rounded-full" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <Lock className="w-6 h-6 text-yellow-300" />
              </div>
              <h3 className="text-xl">Historial Médico Restringido</h3>
            </div>

            <p className="text-gray-200 mb-6 text-sm">
              Información médica detallada disponible solo para personal veterinario autorizado con credenciales verificadas.
            </p>

            <Button
              className="w-full bg-white text-red-900 hover:bg-gray-100"
              size="lg"
              onClick={onAccessProfessional}
            >
              Acceder Portal Profesional
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <div className="mt-4 text-center text-xs text-gray-300">
              Acceso monitoreado • Requiere autenticación
            </div>
          </div>
        </Card>

        {/* Footer Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-gray-200">
            <Shield className="w-4 h-4 text-red-600" />
            <span className="text-sm text-[#7a8394]">Powered by</span>
            <span className="text-[#0f1f3d]">Orbs Paws</span>
          </div>
        </div>
      </div>
    </>
  );
}
