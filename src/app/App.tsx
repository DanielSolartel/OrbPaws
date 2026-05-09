import { useState } from "react";
import { Button } from "./components/ui/button";
import { Card } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { QRScanExperience } from "./components/QRScanExperience";
import {
  Eye,
  Shield,
  QrCode,
  Activity,
  MapPin,
  Users,
  FileText,
  CheckCircle2,
  ArrowRight,
  Scan,
  Lock,
  Heart,
  TrendingUp,
  AlertCircle,
  Smartphone,
  Database,
  Zap,
  Globe
} from "lucide-react";

export default function App() {
  const [showQRExperience, setShowQRExperience] = useState(false);

  if (showQRExperience) {
    return <QRScanExperience onBack={() => setShowQRExperience(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1777292296745-9a50a46a89d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxyZXNjdWVkJTIwc3RyYXklMjBkb2clMjBjbG9zZSUyMHVwJTIwZXllJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4MTgyOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Rescued dog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1f3d]/95 via-[#0f1f3d]/80 to-transparent" />
        </div>

        {/* Iris Scan Overlay */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 hidden lg:block">
          <div className="relative w-full h-full">
            <div className="absolute inset-0 rounded-full border-4 border-[#00d9ff] animate-pulse" />
            <div className="absolute inset-4 rounded-full border-2 border-[#00d9ff]/50" />
            <div className="absolute inset-8 rounded-full border-2 border-[#00d9ff]/30" />
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[#00d9ff]" />
            <div className="absolute top-0 left-1/2 w-0.5 h-full bg-[#00d9ff]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[#00d9ff] text-xs backdrop-blur-sm bg-[#0f1f3d]/80 px-3 py-1 rounded-full">
              Escaneando iris...
            </div>
          </div>
        </div>

        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl">
            <Badge className="mb-6 bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/50">
              <Zap className="w-3 h-3 mr-1" />
              Tecnología Biométrica + Blockchain
            </Badge>
            <h1 className="text-5xl md:text-7xl text-white mb-8 leading-tight">
              Cada Perro Callejero Merece una Identidad
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed">
              Orbs Paws usa reconocimiento biométrico de iris y tecnología blockchain para crear identidades médicas seguras para perros callejeros en Colombia.
            </p>
          </div>

          {/* Floating UI Cards */}
          <div className="hidden xl:flex absolute right-20 top-1/4 flex-col gap-4">
            <Card className="p-4 backdrop-blur-xl bg-white/10 border-white/20 text-white w-72">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full bg-[#00d9ff]/20 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#00d9ff]" />
                </div>
                <div>
                  <div className="text-sm text-gray-300">Estado de Vacunas</div>
                  <div className="font-medium">Al día</div>
                </div>
              </div>
            </Card>

            <Card
              className="p-4 backdrop-blur-xl bg-white/10 border-white/20 text-white w-72 cursor-pointer hover:bg-white/20 transition-all"
              onClick={() => setShowQRExperience(true)}
            >
              <div className="flex items-center gap-3">
                <QrCode className="w-10 h-10 text-[#ff8c42]" />
                <div className="flex-1">
                  <div className="text-sm text-gray-300">Collar Inteligente</div>
                  <div className="font-mono text-xs">QR-2024-COL-8472</div>
                </div>
                <Scan className="w-5 h-5 text-[#00d9ff] animate-pulse" />
              </div>
              <div className="mt-2 text-xs text-[#00d9ff] text-center">
                ← Click para escanear
              </div>
            </Card>

            <Card className="p-4 backdrop-blur-xl bg-white/10 border-white/20 text-white w-72">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-10 h-10 text-[#ff8c42]" />
                <div>
                  <div className="text-sm text-gray-300">Alerta Médica</div>
                  <div className="text-sm">Requiere seguimiento</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Problem Statistics */}
      <section className="py-20 bg-[#f5f7fa]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 text-[#0f1f3d]">El Problema en Colombia</h2>
            <p className="text-xl text-[#7a8394] max-w-3xl mx-auto">
              Miles de perros abandonados carecen de registros médicos, dificultando su atención y propagando enfermedades
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-[#00d9ff]/20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#00d9ff]/20 to-[#1e3a5f]/20 flex items-center justify-center">
                <Eye className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <div className="text-4xl mb-2 text-[#0f1f3d]">12,000+</div>
              <div className="text-[#7a8394]">Perros Monitoreados</div>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-[#ff8c42]/20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#ff8c42]/20 to-[#1e3a5f]/20 flex items-center justify-center">
                <MapPin className="w-8 h-8 text-[#ff8c42]" />
              </div>
              <div className="text-4xl mb-2 text-[#0f1f3d]">85</div>
              <div className="text-[#7a8394]">Refugios Conectados</div>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-[#00d9ff]/20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#00d9ff]/20 to-[#1e3a5f]/20 flex items-center justify-center">
                <FileText className="w-8 h-8 text-[#00d9ff]" />
              </div>
              <div className="text-4xl mb-2 text-[#0f1f3d]">4,300</div>
              <div className="text-[#7a8394]">Historias Digitalizadas</div>
            </Card>

            <Card className="p-6 text-center hover:shadow-lg transition-shadow border-2 border-transparent hover:border-[#ff8c42]/20">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#ff8c42]/20 to-[#1e3a5f]/20 flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#ff8c42]" />
              </div>
              <div className="text-4xl mb-2 text-[#0f1f3d]">92%</div>
              <div className="text-[#7a8394]">Triage Más Rápido</div>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-[#0f1f3d]">Cómo Funciona Orbs Paws</h2>
            <p className="text-xl text-[#7a8394]">Cuatro pasos para proteger a cada perro</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="relative">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#00d9ff] to-[#1e3a5f] flex items-center justify-center text-white text-2xl">
                  1
                </div>
                <Scan className="w-12 h-12 mx-auto mb-4 text-[#00d9ff]" />
                <h3 className="text-xl mb-2 text-[#0f1f3d]">Registro de Iris</h3>
                <p className="text-[#7a8394]">
                  El iris del perro es escaneado usando el dispositivo biométrico Orb
                </p>
              </div>
              {/* Arrow */}
              <div className="hidden md:block absolute top-10 -right-4 text-[#00d9ff]">
                <ArrowRight className="w-8 h-8" />
              </div>
            </div>

            <div className="relative">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#00d9ff] to-[#1e3a5f] flex items-center justify-center text-white text-2xl">
                  2
                </div>
                <Shield className="w-12 h-12 mx-auto mb-4 text-[#00d9ff]" />
                <h3 className="text-xl mb-2 text-[#0f1f3d]">Identidad Blockchain</h3>
                <p className="text-[#7a8394]">
                  Se crea una identidad única y segura en la blockchain
                </p>
              </div>
              <div className="hidden md:block absolute top-10 -right-4 text-[#00d9ff]">
                <ArrowRight className="w-8 h-8" />
              </div>
            </div>

            <div className="relative">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#00d9ff] to-[#1e3a5f] flex items-center justify-center text-white text-2xl">
                  3
                </div>
                <QrCode className="w-12 h-12 mx-auto mb-4 text-[#ff8c42]" />
                <h3 className="text-xl mb-2 text-[#0f1f3d]">Collar QR Inteligente</h3>
                <p className="text-[#7a8394]">
                  Cada perro recibe un collar con código QR
                </p>
              </div>
              <div className="hidden md:block absolute top-10 -right-4 text-[#ff8c42]">
                <ArrowRight className="w-8 h-8" />
              </div>
            </div>

            <div>
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#ff8c42] to-[#1e3a5f] flex items-center justify-center text-white text-2xl">
                  4
                </div>
                <Activity className="w-12 h-12 mx-auto mb-4 text-[#ff8c42]" />
                <h3 className="text-xl mb-2 text-[#0f1f3d]">Monitoreo Veterinario</h3>
                <p className="text-[#7a8394]">
                  Veterinarios autorizados acceden al historial médico completo
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dog Profile Demo */}
      <section className="py-20 bg-gradient-to-br from-[#0f1f3d] to-[#1e3a5f]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/50">
              Demo de Perfil
            </Badge>
            <h2 className="text-4xl mb-4 text-white">Perfil Digital del Paciente</h2>
            <p className="text-xl text-gray-300">Información completa y segura de cada animal</p>
          </div>

          <Card className="max-w-5xl mx-auto p-8 bg-white/5 backdrop-blur-xl border-white/10">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left: Dog Info */}
              <div>
                <div className="relative rounded-2xl overflow-hidden mb-6 aspect-square">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1615221147599-d7cb3cd85478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoYXBweSUyMHJlc2N1ZWQlMjBkb2clMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzgxODI5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Luna"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-[#00d9ff] text-[#0f1f3d]">Rescatada</Badge>
                  </div>
                </div>

                <h3 className="text-3xl text-white mb-2">Luna</h3>
                <p className="text-gray-300 mb-4">3 años • Hembra • Mestiza</p>

                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-[#00d9ff]" />
                    <span>Vacunas al día</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <MapPin className="w-5 h-5 text-[#ff8c42]" />
                    <span>Fundación Huellitas Popayán</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <Activity className="w-5 h-5 text-[#00d9ff]" />
                    <span>Último tratamiento: Infección cutánea</span>
                  </div>
                </div>
              </div>

              {/* Right: Medical Data */}
              <div className="space-y-6">
                {/* QR Code */}
                <Card className="p-4 bg-white/10 border-white/20">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center">
                      <QrCode className="w-16 h-16 text-[#0f1f3d]" />
                    </div>
                    <div className="text-white">
                      <div className="text-sm text-gray-300">ID Collar</div>
                      <div className="font-mono text-sm">QR-2024-COL-8472</div>
                    </div>
                  </div>
                </Card>

                {/* Iris Scan */}
                <Card className="p-4 bg-white/10 border-white/20">
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 rounded-full border-2 border-[#00d9ff] flex items-center justify-center relative">
                      <Eye className="w-10 h-10 text-[#00d9ff]" />
                      <div className="absolute inset-0 rounded-full border border-[#00d9ff]/30 animate-ping" />
                    </div>
                    <div className="text-white">
                      <div className="text-sm text-gray-300">Iris Registrado</div>
                      <div className="text-sm">Verificado • 99.8% match</div>
                    </div>
                  </div>
                </Card>

                {/* Vaccination Status */}
                <Card className="p-4 bg-white/10 border-white/20">
                  <h4 className="text-white mb-3">Estado de Vacunación</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                      Rabia ✓
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                      Parvovirus ✓
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-300 border-green-500/30">
                      Moquillo ✓
                    </Badge>
                    <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30">
                      Próxima: Jun 2026
                    </Badge>
                  </div>
                </Card>

                {/* Risk Alerts */}
                <Card className="p-4 bg-[#ff8c42]/10 border-[#ff8c42]/30">
                  <h4 className="text-white mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-[#ff8c42]" />
                    Alertas de Comportamiento
                  </h4>
                  <ul className="space-y-2 text-gray-300 text-sm">
                    <li>• Nerviosa con extraños - acercarse con calma</li>
                    <li>• Bajo medicación hasta Mayo 20</li>
                    <li>• Requiere seguimiento dermatológico</li>
                  </ul>
                </Card>

                {/* Try QR Scan Button */}
                <Button
                  className="w-full bg-[#ff8c42] hover:bg-[#ff8c42]/90 text-white"
                  onClick={() => setShowQRExperience(true)}
                >
                  <Scan className="mr-2 w-5 h-5" />
                  Probar Escaneo QR Interactivo
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* QR Public vs Vet Access */}
      <section className="py-20 bg-[#f5f7fa]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 text-[#0f1f3d]">Acceso Inteligente y Seguro</h2>
            <p className="text-xl text-[#7a8394]">Información pública vs. datos clínicos protegidos</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Public QR Access */}
            <Card className="p-8 border-2 border-[#00d9ff]/20 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#00d9ff]/10 flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-[#00d9ff]" />
                </div>
                <h3 className="text-2xl text-[#0f1f3d]">Acceso Público QR</h3>
              </div>

              <p className="text-[#7a8394] mb-6">
                Cualquier persona puede escanear el collar para obtener información básica y segura
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#00d9ff]" />
                  <span>Nombre y foto del perro</span>
                </div>
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#00d9ff]" />
                  <span>Estado de vacunas</span>
                </div>
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#00d9ff]" />
                  <span>Contacto del refugio</span>
                </div>
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#00d9ff]" />
                  <span>Alertas preventivas</span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[#00d9ff]/5">
                <div className="text-sm text-[#7a8394]">
                  <Lock className="w-4 h-4 inline mr-2" />
                  Sin datos médicos sensibles
                </div>
              </div>
            </Card>

            {/* Veterinary Secure Access */}
            <Card className="p-8 border-2 border-[#ff8c42]/20 hover:shadow-xl transition-shadow bg-gradient-to-br from-white to-[#ff8c42]/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#ff8c42]/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#ff8c42]" />
                </div>
                <h3 className="text-2xl text-[#0f1f3d]">Acceso Veterinario</h3>
              </div>

              <p className="text-[#7a8394] mb-6">
                Profesionales autorizados acceden a información clínica completa mediante autenticación
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#ff8c42]" />
                  <span>Historial médico completo</span>
                </div>
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#ff8c42]" />
                  <span>Tratamientos y medicación</span>
                </div>
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#ff8c42]" />
                  <span>Monitoreo de enfermedades</span>
                </div>
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#ff8c42]" />
                  <span>Observaciones internas</span>
                </div>
                <div className="flex items-center gap-3 text-[#0f1f3d]">
                  <CheckCircle2 className="w-5 h-5 text-[#ff8c42]" />
                  <span>Resultados de laboratorio</span>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-[#ff8c42]/10 border border-[#ff8c42]/20">
                <div className="text-sm text-[#0f1f3d]">
                  <Shield className="w-4 h-4 inline mr-2 text-[#ff8c42]" />
                  Requiere autenticación blockchain
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Blockchain Security */}
      <section className="py-20 bg-gradient-to-br from-[#1e3a5f] to-[#0f1f3d] relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 border-2 border-[#00d9ff] rounded-full animate-pulse" />
          <div className="absolute bottom-20 right-20 w-40 h-40 border-2 border-[#ff8c42] rounded-full animate-pulse" style={{animationDelay: '1s'}} />
          <div className="absolute top-1/2 left-1/3 w-24 h-24 border-2 border-[#00d9ff] rounded-full animate-pulse" style={{animationDelay: '2s'}} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-[#00d9ff]/20 text-[#00d9ff] border-[#00d9ff]/50">
              <Database className="w-3 h-3 mr-1" />
              Seguridad Blockchain
            </Badge>
            <h2 className="text-4xl mb-4 text-white">Datos Inmutables y Protegidos</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              La tecnología blockchain garantiza que cada registro médico sea permanente, verificable y descentralizado
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="p-6 bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 transition-all">
              <div className="w-14 h-14 rounded-xl bg-[#00d9ff]/20 flex items-center justify-center mb-4">
                <Lock className="w-7 h-7 text-[#00d9ff]" />
              </div>
              <h3 className="text-xl text-white mb-3">Registros Inmutables</h3>
              <p className="text-gray-300">
                Una vez registrado, ningún historial médico puede ser alterado o eliminado
              </p>
            </Card>

            <Card className="p-6 bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 transition-all">
              <div className="w-14 h-14 rounded-xl bg-[#ff8c42]/20 flex items-center justify-center mb-4">
                <Shield className="w-7 h-7 text-[#ff8c42]" />
              </div>
              <h3 className="text-xl text-white mb-3">Identidad Segura</h3>
              <p className="text-gray-300">
                Cada perro tiene una identidad biométrica única imposible de falsificar
              </p>
            </Card>

            <Card className="p-6 bg-white/5 backdrop-blur-xl border-white/10 hover:bg-white/10 transition-all">
              <div className="w-14 h-14 rounded-xl bg-[#00d9ff]/20 flex items-center justify-center mb-4">
                <Globe className="w-7 h-7 text-[#00d9ff]" />
              </div>
              <h3 className="text-xl text-white mb-3">Red Descentralizada</h3>
              <p className="text-gray-300">
                Los datos están distribuidos, evitando pérdida de información entre refugios
              </p>
            </Card>
          </div>

          {/* Blockchain Visualization */}
          <div className="mt-12 flex items-center justify-center gap-4 flex-wrap">
            {[1, 2, 3, 4, 5].map((block) => (
              <div key={block} className="flex items-center">
                <Card className="w-24 h-24 bg-white/5 backdrop-blur-xl border-[#00d9ff]/30 flex items-center justify-center hover:bg-white/10 transition-all">
                  <div className="text-center">
                    <Database className="w-8 h-8 text-[#00d9ff] mx-auto mb-1" />
                    <div className="text-xs text-gray-400">Block {block}</div>
                  </div>
                </Card>
                {block < 5 && (
                  <div className="w-8 h-0.5 bg-gradient-to-r from-[#00d9ff] to-[#ff8c42]" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Network */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 text-[#0f1f3d]">Red de Protección en Colombia</h2>
            <p className="text-xl text-[#7a8394]">Refugios y centros veterinarios conectados</p>
          </div>

          <Card className="max-w-6xl mx-auto p-8 bg-gradient-to-br from-[#f5f7fa] to-white border-2 border-[#00d9ff]/10">
            <div className="aspect-video rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#0f1f3d] relative overflow-hidden">
              {/* Map visualization */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-center">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-[#00d9ff]" />
                  <h3 className="text-2xl mb-2">Red Activa en Popayán</h3>
                  <p className="text-gray-300">85 puntos de atención conectados</p>
                </div>
              </div>

              {/* Glowing location markers */}
              <div className="absolute top-1/4 left-1/4 w-4 h-4 rounded-full bg-[#00d9ff] shadow-lg shadow-[#00d9ff] animate-pulse" />
              <div className="absolute top-1/3 right-1/3 w-4 h-4 rounded-full bg-[#ff8c42] shadow-lg shadow-[#ff8c42] animate-pulse" style={{animationDelay: '0.5s'}} />
              <div className="absolute bottom-1/3 left-1/2 w-4 h-4 rounded-full bg-[#00d9ff] shadow-lg shadow-[#00d9ff] animate-pulse" style={{animationDelay: '1s'}} />
              <div className="absolute top-1/2 right-1/4 w-4 h-4 rounded-full bg-[#ff8c42] shadow-lg shadow-[#ff8c42] animate-pulse" style={{animationDelay: '1.5s'}} />
              <div className="absolute bottom-1/4 left-1/3 w-4 h-4 rounded-full bg-[#00d9ff] shadow-lg shadow-[#00d9ff] animate-pulse" style={{animationDelay: '2s'}} />
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="flex items-center gap-3">
                <MapPin className="w-8 h-8 text-[#00d9ff]" />
                <div>
                  <div className="text-[#0f1f3d]">43 Refugios</div>
                  <div className="text-sm text-[#7a8394]">Registrando perros</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Activity className="w-8 h-8 text-[#ff8c42]" />
                <div>
                  <div className="text-[#0f1f3d]">38 Veterinarias</div>
                  <div className="text-sm text-[#7a8394]">Atención autorizada</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Users className="w-8 h-8 text-[#00d9ff]" />
                <div>
                  <div className="text-[#0f1f3d]">4 Campañas Móviles</div>
                  <div className="text-sm text-[#7a8394]">Zonas de rescate</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[#f5f7fa]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4 text-[#0f1f3d]">Historias de Impacto</h2>
            <p className="text-xl text-[#7a8394]">Profesionales y voluntarios transformando vidas</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Testimonial 1 */}
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00d9ff] to-[#1e3a5f] flex items-center justify-center text-white text-xl">
                  MC
                </div>
                <div>
                  <div className="text-[#0f1f3d]">Dra. María Camila Ruiz</div>
                  <div className="text-sm text-[#7a8394]">Veterinaria, Popayán</div>
                </div>
              </div>
              <p className="text-[#7a8394] italic">
                "Antes perdíamos horas buscando historiales en papel. Ahora con Orbs Paws accedo al perfil completo en segundos. Salvamos más vidas."
              </p>
            </Card>

            {/* Testimonial 2 */}
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#ff8c42] to-[#1e3a5f] flex items-center justify-center text-white text-xl">
                  JA
                </div>
                <div>
                  <div className="text-[#0f1f3d]">Juan Andrés López</div>
                  <div className="text-sm text-[#7a8394]">Voluntario, Fundación Patitas</div>
                </div>
              </div>
              <p className="text-[#7a8394] italic">
                "Poder mostrar el QR a personas interesadas en adoptar, con todo el historial verificado, genera confianza inmediata."
              </p>
            </Card>

            {/* Testimonial 3 */}
            <Card className="p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00d9ff] to-[#1e3a5f] flex items-center justify-center text-white text-xl">
                  LG
                </div>
                <div>
                  <div className="text-[#0f1f3d]">Laura Gómez</div>
                  <div className="text-sm text-[#7a8394]">Directora, Huellitas Popayán</div>
                </div>
              </div>
              <p className="text-[#7a8394] italic">
                "La tecnología blockchain nos asegura que ningún perro pierda su identidad aunque cambie de refugio. Es revolucionario."
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-gradient-to-br from-[#0f1f3d] via-[#1e3a5f] to-[#0f1f3d] relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#00d9ff] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ff8c42] rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <Heart className="w-20 h-20 text-[#ff8c42] mx-auto mb-8 animate-pulse" />
            <h2 className="text-5xl md:text-6xl mb-8 text-white">Tecnología con Compasión</h2>
            <p className="text-2xl md:text-3xl text-gray-300 leading-relaxed">
              Dándole a cada perro rescatado una identidad segura, un historial médico y una segunda oportunidad
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1f3d] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Eye className="w-8 h-8 text-[#00d9ff]" />
                <span className="text-2xl">Orbs Paws</span>
              </div>
              <p className="text-gray-400 text-sm">
                Identidad biométrica para la protección animal en Colombia
              </p>
            </div>

            <div>
              <h4 className="mb-4">Plataforma</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Cómo Funciona</a></li>
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Tecnología</a></li>
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Casos de Éxito</a></li>
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Precios</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Comunidad</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Refugios</a></li>
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Veterinarios</a></li>
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Voluntarios</a></li>
                <li><a href="#" className="hover:text-[#00d9ff] transition-colors">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Contacto</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Popayán, Cauca, Colombia</li>
                <li>info@orbspaws.co</li>
                <li>+57 (312) 555-0123</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 Orbs Paws. Prototipo demo creado para innovación y bienestar animal.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-[#00d9ff] transition-colors">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00d9ff] transition-colors">
                <Heart className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-[#00d9ff] transition-colors">
                <Shield className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
