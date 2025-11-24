"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Scale, TrendingUp, Shield, FileText, Users, Award, ArrowRight, CheckCircle } from "lucide-react"

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll(".observe-entry").forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <FloatingCube delay={0} size="w-32 h-32" position="top-20 left-10" rotation="slow" />
        <FloatingCube delay={2} size="w-24 h-24" position="top-40 right-20" rotation="medium" />
        <FloatingCube delay={4} size="w-20 h-20" position="bottom-40 left-1/4" rotation="fast" />
        <FloatingCube delay={1} size="w-28 h-28" position="bottom-20 right-1/3" rotation="slow" />
        <FloatingCube delay={3} size="w-16 h-16" position="top-1/2 left-1/2" rotation="medium" />
        <FloatingCube delay={5} size="w-36 h-36" position="top-60 right-10" rotation="fast" />
        <FloatingCube delay={2.5} size="w-20 h-20" position="bottom-60 left-20" rotation="slow" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border animate-slide-down">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center animate-rotate-slow">
                <Scale className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-serif font-bold text-foreground">LexFinance</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#servicios" className="text-muted-foreground hover:text-foreground transition-colors">
                Servicios
              </a>
              <a href="#expertise" className="text-muted-foreground hover:text-foreground transition-colors">
                Expertise
              </a>
              <a href="#contacto" className="text-muted-foreground hover:text-foreground transition-colors">
                Contacto
              </a>
            </div>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform">
              Agendar Consulta
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </nav>
      </header>

      <section ref={heroRef} className="relative h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full border border-accent/30 animate-bounce-subtle">
              <Award className="w-4 h-4 text-accent-foreground animate-spin-slow" />
              <span className="text-sm text-accent-foreground">+15 años de experiencia en el sector</span>
            </div>

            {/* Main Heading */}
            <h1
              className="text-6xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight animate-scale-in"
              style={{ animationDelay: "0.2s" }}
            >
              Asesoría que <span className="text-primary animate-text-glow">impulsa</span> tu crecimiento
            </h1>

            <p
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              Soluciones estratégicas en finanzas y derecho para empresas que buscan excelencia y seguridad en cada
              decisión.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6 hover:scale-110 transition-transform animate-pulse-subtle"
              >
                Comenzar Ahora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 bg-transparent hover:scale-105 transition-transform"
              >
                Ver Casos de Éxito
              </Button>
            </div>

            <div
              className="grid grid-cols-3 gap-8 pt-12 max-w-3xl mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="text-center observe-entry opacity-0">
                <div className="text-4xl font-bold text-primary mb-2 animate-count-up">500+</div>
                <div className="text-sm text-muted-foreground">Clientes Atendidos</div>
              </div>
              <div className="text-center observe-entry opacity-0">
                <div className="text-4xl font-bold text-primary mb-2 animate-count-up">98%</div>
                <div className="text-sm text-muted-foreground">Satisfacción</div>
              </div>
              <div className="text-center observe-entry opacity-0">
                <div className="text-4xl font-bold text-primary mb-2 animate-count-up">$2B+</div>
                <div className="text-sm text-muted-foreground">Gestionado</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5 z-0">
          <DiceElementEnhanced />
        </div>

        <div className="absolute top-20 right-20 pointer-events-none opacity-10">
          <div className="w-24 h-24 border-4 border-primary rounded-full animate-spin-very-slow" />
        </div>
        <div className="absolute bottom-20 left-20 pointer-events-none opacity-10">
          <div
            className="w-32 h-32 border-4 border-secondary animate-pulse-slow"
            style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
          />
        </div>
      </section>

      <section id="servicios" className="py-32 bg-muted/30 relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
          <div className="absolute top-40 left-10 w-64 h-64 border-8 border-primary rounded-full animate-float" />
          <div
            className="absolute bottom-20 right-20 w-80 h-80 bg-secondary/20 animate-rotate-very-slow"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-20 observe-entry opacity-0">
            <h2 className="text-5xl font-serif font-bold text-foreground mb-6 animate-slide-up">
              Servicios Especializados
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Soluciones integrales diseñadas para proteger y hacer crecer tu patrimonio empresarial.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <ServiceCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Asesoría Financiera"
              description="Estrategias de inversión, planificación fiscal y optimización de recursos para maximizar rentabilidad."
              delay={0}
            />
            <ServiceCard
              icon={<Scale className="w-8 h-8" />}
              title="Derecho Corporativo"
              description="Estructuración legal, contratos comerciales y protección jurídica integral para tu empresa."
              delay={0.2}
            />
            <ServiceCard
              icon={<Shield className="w-8 h-8" />}
              title="Compliance"
              description="Cumplimiento normativo, gestión de riesgos y auditorías para garantizar tu tranquilidad."
              delay={0.4}
            />
            <ServiceCard
              icon={<FileText className="w-8 h-8" />}
              title="Due Diligence"
              description="Análisis exhaustivo de operaciones, fusiones y adquisiciones con máximo detalle."
              delay={0.6}
            />
            <ServiceCard
              icon={<Users className="w-8 h-8" />}
              title="Consultoría Estratégica"
              description="Planes de crecimiento, reestructuración y optimización de procesos empresariales."
              delay={0.8}
            />
            <ServiceCard
              icon={<Award className="w-8 h-8" />}
              title="Litigios Especializados"
              description="Representación legal en disputas comerciales, financieras y corporativas complejas."
              delay={1}
            />
          </div>
        </div>
      </section>

      {/* Expertise Section with 3D Elements */}
      <section id="expertise" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            <div className="space-y-8 observe-entry opacity-0">
              <h2 className="text-5xl font-serif font-bold text-foreground leading-tight animate-slide-right">
                Experiencia que marca la diferencia
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Nuestro equipo multidisciplinario combina expertise técnico con visión estratégica para ofrecer
                soluciones que trascienden lo convencional.
              </p>

              <div className="space-y-4">
                <ExpertiseItem text="Certificaciones internacionales en finanzas y derecho" />
                <ExpertiseItem text="Tecnología de vanguardia para análisis predictivo" />
                <ExpertiseItem text="Red global de contactos institucionales" />
                <ExpertiseItem text="Respuesta ágil con equipos dedicados 24/7" />
              </div>

              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform"
              >
                Conocer al Equipo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="relative perspective observe-entry opacity-0">
              <div className="preserve-3d animate-float-tilt">
                <Card className="p-8 bg-card border-border shadow-2xl hover:shadow-3xl transition-shadow duration-500 animate-card-entrance">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 animate-rotate-slow">
                        <TrendingUp className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-card-foreground mb-2">ROI Promedio</h3>
                        <div className="text-4xl font-bold text-primary animate-pulse-subtle">+127%</div>
                        <p className="text-sm text-muted-foreground mt-2">En estrategias de inversión implementadas</p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                          <div className="text-2xl font-bold text-card-foreground">$850M</div>
                          <div className="text-sm text-muted-foreground">Capital protegido</div>
                        </div>
                        <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                          <div className="text-2xl font-bold text-card-foreground">200+</div>
                          <div className="text-sm text-muted-foreground">Casos ganados</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contacto" className="py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 animate-dice">
            <div className="w-32 h-32 bg-secondary-foreground/20 rounded-lg" />
          </div>
          <div className="absolute bottom-10 right-10 animate-dice" style={{ animationDelay: "2s" }}>
            <div className="w-24 h-24 bg-secondary-foreground/20 rounded-lg" />
          </div>
          <div className="absolute top-1/2 left-1/4 animate-float" style={{ animationDelay: "1s" }}>
            <div className="w-20 h-20 border-4 border-secondary-foreground/30 rounded-full" />
          </div>
          <div className="absolute top-20 right-1/4 animate-spin-very-slow">
            <div
              className="w-28 h-28 bg-secondary-foreground/20"
              style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
            />
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 observe-entry opacity-0">
            <h2 className="text-5xl md:text-6xl font-serif font-bold leading-tight animate-scale-in">
              ¿Listo para transformar tu estrategia?
            </h2>
            <p className="text-xl opacity-90 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Agenda una consulta sin compromiso y descubre cómo podemos optimizar tus decisiones financieras y
              jurídicas.
            </p>
            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Button
                size="lg"
                variant="outline"
                className="bg-background text-foreground hover:bg-background/90 text-lg px-8 py-6 border-2 hover:scale-110 transition-transform"
              >
                Agendar Consulta Gratuita
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-secondary-foreground hover:bg-secondary-foreground/10 text-lg px-8 py-6 hover:scale-105 transition-transform"
              >
                +1 (555) 123-4567
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Scale className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-serif font-bold">LexFinance</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Excelencia en asesoría técnica financiera y jurídica desde 2008.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Servicios</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Asesoría Financiera
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Derecho Corporativo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Compliance
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Sobre Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Equipo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Carreras
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Términos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 LexFinance. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FloatingCube({
  delay,
  size,
  position,
  rotation,
}: { delay: number; size: string; position: string; rotation: "slow" | "medium" | "fast" }) {
  const rotationClass =
    rotation === "slow" ? "animate-rotate3d-slow" : rotation === "medium" ? "animate-rotate3d" : "animate-rotate3d-fast"

  return (
    <div
      className={`absolute ${position} ${size} opacity-20 animate-float preserve-3d`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div
        className={`w-full h-full bg-primary/30 backdrop-blur-sm rounded-lg border border-primary/40 shadow-2xl ${rotationClass}`}
      />
    </div>
  )
}

function DiceElementEnhanced() {
  return (
    <div className="w-96 h-96 preserve-3d animate-dice-complex">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm rounded-3xl border-4 border-primary/30 shadow-2xl" />
      <div className="absolute inset-4 bg-primary/5 rounded-2xl" />
      <div className="absolute inset-8 bg-primary/10 rounded-xl" />
    </div>
  )
}

// Service Card Component
function ServiceCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode
  title: string
  description: string
  delay: number
}) {
  return (
    <Card
      className="p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:scale-105 bg-card border-border group animate-slide-up observe-entry opacity-0"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-card-foreground mb-4">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </Card>
  )
}

// Expertise Item Component
function ExpertiseItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 animate-fade-in-left hover:translate-x-2 transition-transform">
      <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1 animate-bounce-subtle" />
      <p className="text-muted-foreground">{text}</p>
    </div>
  )
}
