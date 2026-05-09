import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Eye,
  Shield,
  Activity,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Syringe,
  Heart,
  Clock,
  User,
  ArrowLeft,
  Database,
  Lock,
  Fingerprint,
  TrendingUp,
  Microscope,
  Pill,
  ClipboardList,
  AlertCircle,
  Users,
  MapPin,
  Phone
} from "lucide-react";
import { Progress } from "./ui/progress";

interface ProfessionalDashboardProps {
  dogCase: "safe" | "risk";
  onBack: () => void;
}

export function ProfessionalDashboard({ dogCase, onBack }: ProfessionalDashboardProps) {
  const isSafe = dogCase === "safe";

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className={`${isSafe ? 'bg-gradient-to-r from-[#0f1f3d] to-[#1e3a5f]' : 'bg-gradient-to-r from-red-900 to-orange-900'} text-white p-6`}>
        <div className="max-w-6xl mx-auto">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/10 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Volver al Perfil Público
          </Button>

          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Shield className="w-8 h-8 text-[#00d9ff]" />
                <h1 className="text-2xl md:text-3xl">Panel Profesional Veterinario</h1>
              </div>
              <p className="text-gray-300">
                Acceso autorizado • Sistema Orbs Paws
              </p>
            </div>
            <Badge className={`${isSafe ? 'bg-green-500' : 'bg-red-500'} text-white`}>
              {isSafe ? 'Caso Estándar' : 'Alta Atención'}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {isSafe ? <SafeDogDashboard /> : <RiskDogDashboard />}
      </div>
    </div>
  );
}

function SafeDogDashboard() {
  return (
    <div className="space-y-6">
      {/* Patient Header */}
      <Card className="p-6">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <div className="relative rounded-xl overflow-hidden aspect-square mb-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1615221147599-d7cb3cd85478?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoYXBweSUyMHJlc2N1ZWQlMjBkb2clMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzgxODI5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Luna"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                <Badge className="bg-green-500 text-white">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Verificada
                </Badge>
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-2xl text-[#0f1f3d] mb-1">Luna</h2>
              <p className="text-[#7a8394]">ID: QR-2024-COL-8472</p>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[#0f1f3d] mb-4">Información del Paciente</h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="text-sm text-[#7a8394]">Especie</div>
                <div className="text-[#0f1f3d]">Canino</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Raza</div>
                <div className="text-[#0f1f3d]">Mestiza</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Edad</div>
                <div className="text-[#0f1f3d]">3 años</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Sexo</div>
                <div className="text-[#0f1f3d]">Hembra</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Peso</div>
                <div className="text-[#0f1f3d]">12.5 kg</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Esterilizada</div>
                <div className="text-[#0f1f3d]">Sí</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Fecha de Rescate</div>
                <div className="text-[#0f1f3d]">15 Ene 2024</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Refugio</div>
                <div className="text-[#0f1f3d] text-sm">Fund. Huellitas</div>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                Vacunas al día
              </Badge>
              <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">
                Tratamiento activo
              </Badge>
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                Elegible para adopción
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Medical Timeline */}
      <Card className="p-6">
        <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-[#00d9ff]" />
          Línea de Tiempo Médica Completa
        </h3>
        <div className="space-y-4">
          <div className="relative pl-8 pb-4 border-l-2 border-[#00d9ff]">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-[#00d9ff] border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Mayo 2, 2026</div>
            <div className="text-[#0f1f3d]">Chequeo dermatológico de seguimiento</div>
            <div className="text-sm text-[#7a8394]">Mejoría significativa en lesiones cutáneas</div>
          </div>
          <div className="relative pl-8 pb-4 border-l-2 border-gray-300">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-gray-400 border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Abril 18, 2026</div>
            <div className="text-[#0f1f3d]">Inicio tratamiento dermatológico</div>
            <div className="text-sm text-[#7a8394]">Prescripción de antibiótico tópico</div>
          </div>
          <div className="relative pl-8 pb-4 border-l-2 border-gray-300">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-green-500 border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Marzo 10, 2026</div>
            <div className="text-[#0f1f3d]">Vacunación anual completa</div>
            <div className="text-sm text-[#7a8394]">Rabia, Parvovirus, Moquillo</div>
          </div>
          <div className="relative pl-8 pb-4 border-l-2 border-gray-300">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-gray-400 border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Febrero 5, 2026</div>
            <div className="text-[#0f1f3d]">Esterilización quirúrgica</div>
            <div className="text-sm text-[#7a8394]">Procedimiento exitoso, recuperación normal</div>
          </div>
          <div className="relative pl-8">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-[#ff8c42] border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Enero 15, 2024</div>
            <div className="text-[#0f1f3d]">Rescate inicial</div>
            <div className="text-sm text-[#7a8394]">Centro, Popayán • Registro biométrico completado</div>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Current Treatments */}
        <Card className="p-6">
          <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
            <Pill className="w-5 h-5 text-[#00d9ff]" />
            Tratamientos Actuales
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-[#0f1f3d]">Antibiótico Tópico</div>
                <Badge className="bg-blue-500/10 text-blue-700 border-blue-500/20">
                  Activo
                </Badge>
              </div>
              <div className="text-sm text-[#7a8394] mb-2">Aplicar 2x al día</div>
              <Progress value={65} className="h-2" />
              <div className="text-xs text-[#7a8394] mt-1">Día 13 de 20</div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="text-[#0f1f3d]">Suplemento Vitamínico</div>
                <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                  Activo
                </Badge>
              </div>
              <div className="text-sm text-[#7a8394]">1 tableta diaria con alimento</div>
            </div>
          </div>
        </Card>

        {/* Lab Results */}
        <Card className="p-6">
          <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
            <Microscope className="w-5 h-5 text-[#00d9ff]" />
            Resultados de Laboratorio
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="text-[#0f1f3d] text-sm">Hemograma Completo</div>
                <div className="text-xs text-[#7a8394]">Abril 18, 2026</div>
              </div>
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                Normal
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="text-[#0f1f3d] text-sm">Cultivo de Piel</div>
                <div className="text-xs text-[#7a8394]">Abril 20, 2026</div>
              </div>
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                Negativo
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="text-[#0f1f3d] text-sm">Perfil Metabólico</div>
                <div className="text-xs text-[#7a8394]">Marzo 10, 2026</div>
              </div>
              <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
                Estable
              </Badge>
            </div>
          </div>
        </Card>
      </div>

      {/* Clinical Notes */}
      <Card className="p-6">
        <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-[#00d9ff]" />
          Notas Clínicas Profesionales
        </h3>
        <div className="space-y-4">
          <div className="p-4 border-l-4 border-[#00d9ff] bg-blue-50">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-[#7a8394]" />
              <span className="text-sm text-[#7a8394]">Dra. María Camila Ruiz • Mayo 2, 2026</span>
            </div>
            <p className="text-[#0f1f3d]">
              Paciente responde positivamente al tratamiento dermatológico. Comportamiento tranquilo durante la última intervención. Lesiones cutáneas muestran mejoría significativa. Se recomienda continuar tratamiento por 7 días adicionales.
            </p>
          </div>
          <div className="p-4 border-l-4 border-gray-300 bg-gray-50">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-[#7a8394]" />
              <span className="text-sm text-[#7a8394]">Dr. Juan Andrés López • Abril 18, 2026</span>
            </div>
            <p className="text-[#0f1f3d]">
              Infección cutánea superficial diagnosticada. Iniciado tratamiento antibiótico tópico. Pronóstico favorable. Paciente nerviosa pero cooperativa.
            </p>
          </div>
        </div>
      </Card>

      {/* Adoption Readiness */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-white border-2 border-green-500/20">
        <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
          <Heart className="w-5 h-5 text-green-600" />
          Estado de Adopción
        </h3>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <div className="text-[#0f1f3d] mb-2">Elegible para Proceso de Adopción</div>
            <p className="text-sm text-[#7a8394] mb-3">
              La paciente cumple con todos los requisitos médicos y de comportamiento para iniciar el proceso de adopción responsable.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-[#7a8394]">Vacunas completas y vigentes</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-[#7a8394]">Esterilización completada</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-[#7a8394]">Salud general estable</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span className="text-[#7a8394]">Evaluación de comportamiento aprobada</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Biometrics & Blockchain */}
      <Card className="p-6 bg-gradient-to-br from-[#0f1f3d] to-[#1e3a5f] text-white">
        <h3 className="mb-4 flex items-center gap-2">
          <Fingerprint className="w-5 h-5 text-[#00d9ff]" />
          Biometría y Blockchain
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="text-sm text-gray-300 mb-2">ID Biométrico de Iris</div>
            <div className="font-mono text-xs bg-white/10 p-3 rounded-lg mb-4">
              IRIS-2024-COL-8472-A3F9
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Eye className="w-4 h-4 text-[#00d9ff]" />
              <span>Precisión de coincidencia: 99.8%</span>
            </div>
          </div>
          <div>
            <div className="text-sm text-gray-300 mb-2">Hash de Registro Blockchain</div>
            <div className="font-mono text-xs bg-white/10 p-3 rounded-lg mb-4 break-all">
              0x7f9a2b...c4e8d1
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Shield className="w-4 h-4 text-[#00d9ff]" />
              <span>Verificado en red Ethereum</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function RiskDogDashboard() {
  return (
    <div className="space-y-6">
      {/* Patient Header - Risk Case */}
      <Card className="p-6 border-2 border-red-500/20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-1">
            <div className="relative rounded-xl overflow-hidden aspect-square mb-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1589896635026-dffc89ffb669?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNjdWVkJTIwc3RyYXklMjBkb2clMjBjbG9zZSUyMHVwJTIwZXllJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc4MTgyOTYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Rocky"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 right-3">
                <Badge className="bg-red-500 text-white">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  Bajo Observación
                </Badge>
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-2xl text-[#0f1f3d] mb-1">Rocky</h2>
              <p className="text-[#7a8394]">ID: QR-2026-COL-5894</p>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <h3 className="text-[#0f1f3d]">Información del Paciente</h3>
              <Badge className="bg-red-500/10 text-red-700 border-red-500/20">
                Alta Prioridad
              </Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <div className="text-sm text-[#7a8394]">Especie</div>
                <div className="text-[#0f1f3d]">Canino</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Raza</div>
                <div className="text-[#0f1f3d]">Mestizo</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Edad</div>
                <div className="text-[#0f1f3d]">4 años (estimado)</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Sexo</div>
                <div className="text-[#0f1f3d]">Macho</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Peso</div>
                <div className="text-[#0f1f3d]">18.2 kg</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Estado</div>
                <div className="text-red-600">Aislamiento</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Fecha de Rescate</div>
                <div className="text-[#0f1f3d]">28 Abr 2026</div>
              </div>
              <div>
                <div className="text-sm text-[#7a8394]">Ubicación</div>
                <div className="text-[#0f1f3d] text-sm">Comuna 2</div>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <Badge className="bg-red-500/10 text-red-700 border-red-500/20">
                Riesgo zoonótico sospechado
              </Badge>
              <Badge className="bg-orange-500/10 text-orange-700 border-orange-500/20">
                Protocolo de aislamiento
              </Badge>
              <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                Resultados pendientes
              </Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Critical Alert */}
      <Card className="p-6 bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-500/30">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-red-900 mb-2 text-lg">Alerta de Riesgo Zoonótico</h3>
            <p className="text-red-700 mb-3">
              Este animal se encuentra bajo observación veterinaria por posible riesgo zoonótico.
            </p>
            <div className="bg-white/50 p-4 rounded-lg mb-3">
              <div className="text-sm text-red-900 mb-1">Condición Sospechada:</div>
              <div className="text-red-700">Leptospirosis (En espera de confirmación de laboratorio)</div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-red-700">
                <AlertCircle className="w-4 h-4" />
                <span>Requiere equipo de protección personal (EPP)</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-red-700">
                <AlertCircle className="w-4 h-4" />
                <span>Manejo restringido - Solo personal autorizado</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-red-700">
                <AlertCircle className="w-4 h-4" />
                <span>Supervisión veterinaria obligatoria</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Clinical Timeline */}
      <Card className="p-6">
        <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-red-600" />
          Línea de Tiempo Clínica
        </h3>
        <div className="space-y-4">
          <div className="relative pl-8 pb-4 border-l-2 border-red-500">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-red-500 border-4 border-white animate-pulse" />
            <div className="text-sm text-[#7a8394] mb-1">Mayo 7, 2026 • Ahora</div>
            <div className="text-[#0f1f3d]">Monitoreo activo continúa</div>
            <div className="text-sm text-[#7a8394]">Paciente estable, esperando resultados</div>
          </div>
          <div className="relative pl-8 pb-4 border-l-2 border-orange-500">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-orange-500 border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Mayo 5, 2026</div>
            <div className="text-[#0f1f3d]">Solicitud de pruebas de laboratorio especializadas</div>
            <div className="text-sm text-[#7a8394]">PCR para Leptospirosis, Cultivos</div>
          </div>
          <div className="relative pl-8 pb-4 border-l-2 border-yellow-500">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-yellow-500 border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Mayo 3, 2026</div>
            <div className="text-[#0f1f3d]">Síntomas observados - Activación de protocolo</div>
            <div className="text-sm text-[#7a8394]">Fatiga, deshidratación, lesiones sospechosas</div>
          </div>
          <div className="relative pl-8 pb-4 border-l-2 border-gray-300">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-gray-400 border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Abril 30, 2026</div>
            <div className="text-[#0f1f3d]">Ingreso a protocolo de aislamiento</div>
            <div className="text-sm text-[#7a8394]">Instalaciones de cuarentena</div>
          </div>
          <div className="relative pl-8">
            <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-[#ff8c42] border-4 border-white" />
            <div className="text-sm text-[#7a8394] mb-1">Abril 28, 2026</div>
            <div className="text-[#0f1f3d]">Rescate de emergencia</div>
            <div className="text-sm text-[#7a8394]">Comuna 2, Popayán • Registro biométrico completado</div>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Symptoms */}
        <Card className="p-6 border-l-4 border-orange-500">
          <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-orange-600" />
            Síntomas Observados
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-[#0f1f3d]">Fatiga y letargo</div>
                <div className="text-sm text-[#7a8394]">Observado desde Mayo 1</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-[#0f1f3d]">Deshidratación moderada</div>
                <div className="text-sm text-[#7a8394]">Tratado con fluidos IV</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-[#0f1f3d]">Lesiones cutáneas sospechosas</div>
                <div className="text-sm text-[#7a8394]">Muestras enviadas a laboratorio</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
              <div>
                <div className="text-[#0f1f3d]">Temperatura elevada</div>
                <div className="text-sm text-[#7a8394]">39.2°C • Monitoreando</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Lab Results */}
        <Card className="p-6 border-l-4 border-yellow-500">
          <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
            <Microscope className="w-5 h-5 text-yellow-600" />
            Resultados de Laboratorio
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div>
                <div className="text-[#0f1f3d] text-sm">PCR Leptospirosis</div>
                <div className="text-xs text-[#7a8394]">Solicitado: Mayo 5</div>
              </div>
              <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                <Clock className="w-3 h-3 mr-1" />
                Pendiente
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
              <div>
                <div className="text-[#0f1f3d] text-sm">Cultivo Bacteriano</div>
                <div className="text-xs text-[#7a8394]">Solicitado: Mayo 5</div>
              </div>
              <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                <Clock className="w-3 h-3 mr-1" />
                Pendiente
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <div className="text-[#0f1f3d] text-sm">Hemograma Completo</div>
                <div className="text-xs text-[#7a8394]">Mayo 3, 2026</div>
              </div>
              <Badge className="bg-orange-500/10 text-orange-700 border-orange-500/20">
                Anormal
              </Badge>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
              <Clock className="w-4 h-4 inline mr-2" />
              Resultados esperados en 24-48 horas
            </div>
          </div>
        </Card>
      </div>

      {/* Isolation Protocol */}
      <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-500/30">
        <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-orange-600" />
          Protocolo de Aislamiento Activo
        </h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span className="text-[#0f1f3d]">Área de cuarentena designada</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span className="text-[#0f1f3d]">EPP obligatorio para todo contacto</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span className="text-[#0f1f3d]">Desinfección rigurosa de ambiente</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span className="text-[#0f1f3d]">Acceso restringido autorizado</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span className="text-[#0f1f3d]">Monitoreo vital cada 6 horas</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-orange-600" />
              <span className="text-[#0f1f3d]">Registro de manipulación digital</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Veterinary Notes */}
      <Card className="p-6">
        <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#00d9ff]" />
          Notas Veterinarias Internas
        </h3>
        <div className="space-y-4">
          <div className="p-4 border-l-4 border-red-500 bg-red-50">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-[#7a8394]" />
              <span className="text-sm text-[#7a8394]">Dr. Carlos Mendoza • Mayo 7, 2026</span>
            </div>
            <p className="text-[#0f1f3d]">
              Paciente permanece estable pero bajo estricta observación. Interacción pública restringida hasta confirmación de laboratorio. Equipo de rescate notificado. Mantener protocolo de aislamiento. Próxima evaluación en 12 horas.
            </p>
          </div>
          <div className="p-4 border-l-4 border-orange-500 bg-orange-50">
            <div className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-[#7a8394]" />
              <span className="text-sm text-[#7a8394]">Dra. Ana Pérez • Mayo 5, 2026</span>
            </div>
            <p className="text-[#0f1f3d]">
              Síntomas compatibles con leptospirosis. Solicitadas pruebas especializadas. Iniciada fluidoterapia y soporte sintomático. Animal cooperativo a pesar del malestar. Pronóstico reservado pendiente resultados.
            </p>
          </div>
        </div>
      </Card>

      {/* Response Coordination */}
      <Card className="p-6">
        <h3 className="text-[#0f1f3d] mb-4 flex items-center gap-2">
          <Users className="w-5 h-5 text-[#00d9ff]" />
          Coordinación de Respuesta
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <div className="text-sm text-[#0f1f3d]">Autoridad Veterinaria</div>
            </div>
            <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Notificada
            </Badge>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Users className="w-5 h-5 text-blue-600" />
              <div className="text-sm text-[#0f1f3d]">Equipo de Rescate</div>
            </div>
            <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Asignado
            </Badge>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-blue-600" />
              <div className="text-sm text-[#0f1f3d]">Monitoreo</div>
            </div>
            <Badge className="bg-green-500/10 text-green-700 border-green-500/20">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Activo
            </Badge>
          </div>
        </div>
      </Card>

      {/* Blockchain Audit Trail */}
      <Card className="p-6 bg-gradient-to-br from-[#0f1f3d] to-[#1e3a5f] text-white">
        <h3 className="mb-4 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#00d9ff]" />
          Registro de Auditoría Blockchain
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
            <div>
              <div className="text-gray-300">Actualización de estado médico</div>
              <div className="text-xs text-gray-400">Dr. Carlos Mendoza</div>
            </div>
            <div className="text-xs text-gray-400">Mayo 7, 14:23</div>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
            <div>
              <div className="text-gray-300">Solicitud de laboratorio registrada</div>
              <div className="text-xs text-gray-400">Dra. Ana Pérez</div>
            </div>
            <div className="text-xs text-gray-400">Mayo 5, 09:15</div>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
            <div>
              <div className="text-gray-300">Activación protocolo aislamiento</div>
              <div className="text-xs text-gray-400">Sistema Automático</div>
            </div>
            <div className="text-xs text-gray-400">Abr 30, 16:42</div>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
            <div>
              <div className="text-gray-300">Registro biométrico inicial</div>
              <div className="text-xs text-gray-400">Equipo de Rescate</div>
            </div>
            <div className="text-xs text-gray-400">Abr 28, 11:30</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
