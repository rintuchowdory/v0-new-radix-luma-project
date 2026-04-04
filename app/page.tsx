"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const skills = [
  { name: "Docker & Kubernetes", level: 92, from: "#06b6d4", to: "#3b82f6", category: "Containers" },
  { name: "GitHub Actions / CI/CD", level: 88, from: "#8b5cf6", to: "#a855f7", category: "Automation" },
  { name: "Terraform / IaC", level: 85, from: "#10b981", to: "#34d399", category: "Infrastructure" },
  { name: "AWS / Azure / GCP", level: 83, from: "#f59e0b", to: "#fbbf24", category: "Cloud" },
  { name: "Prometheus & Grafana", level: 80, from: "#f43f5e", to: "#fb7185", category: "Monitoring" },
  { name: "Python & Bash", level: 87, from: "#84cc16", to: "#a3e635", category: "Scripting" },
]

const projects = [
  {
    id: "01", title: "DevOps Portfolio CI/CD",
    description: "Full-stack app with automated pipeline — Flask + Gunicorn + Nginx containerized with Docker Compose, deployed via GitHub Actions.",
    tags: ["Flask", "Docker", "Nginx", "GitHub Actions"],
    status: "Live", accent: "#06b6d4", github: "#", demo: "#",
  },
  {
    id: "02", title: "K8s Auto-Scaling Platform",
    description: "Microservices on Kubernetes with Horizontal Pod Autoscaler, custom Prometheus metrics, zero-downtime deployments via Helm.",
    tags: ["Kubernetes", "Helm", "Prometheus", "HPA"],
    status: "Live", accent: "#8b5cf6", github: "#", demo: "#",
  },
  {
    id: "03", title: "AWS Infrastructure as Code",
    description: "Fully automated AWS infra — VPC, ECS clusters, RDS, ALB — provisioned with Terraform modules and GitOps with state in S3.",
    tags: ["Terraform", "AWS ECS", "S3", "CloudWatch"],
    status: "Archived", accent: "#f59e0b", github: "#", demo: null,
  },
  {
    id: "04", title: "Global Observability Stack",
    description: "End-to-end observability: Prometheus metrics, Grafana dashboards, Loki log aggregation, PagerDuty alerting. MTTR reduced 60%.",
    tags: ["Prometheus", "Grafana", "Loki", "PagerDuty"],
    status: "Live", accent: "#10b981", github: "#", demo: "#",
  },
]

const experience = [
  {
    role: "Senior DevOps Engineer", company: "Tech Company", period: "2024 — Present", color: "#06b6d4",
    bullets: ["Architected Kubernetes clusters serving 10M+ requests/day", "Reduced deployment time by 70% redesigning the CI/CD pipeline", "Led migration from monolith to microservices on AWS EKS"],
  },
  {
    role: "DevOps Engineer", company: "Startup · Berlin", period: "2022 — 2024", color: "#8b5cf6",
    bullets: ["Built CI/CD pipelines with GitHub Actions for 15+ microservices", "Implemented IaC with Terraform across AWS and GCP", "Set up Prometheus + Grafana with 200+ custom alerts"],
  },
  {
    role: "Cloud & Systems Engineer", company: "Agency · Köln", period: "2021 — 2022", color: "#10b981",
    bullets: ["Managed Linux server infra for 30+ client applications", "Containerized legacy applications using Docker", "Automated ops tasks with Bash and Python scripts"],
  },
]

const stats = [
  { label: "Years Experience", value: "3+", color: "#06b6d4", bg: "rgba(6,182,212,0.1)" },
  { label: "Projects Deployed", value: "20+", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" },
  { label: "Uptime Achieved", value: "99.9%", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
  { label: "Certifications", value: "5", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
]

const techStack = [
  { name: "Docker", color: "#06b6d4" }, { name: "Kubernetes", color: "#326CE5" },
  { name: "Terraform", color: "#8b5cf6" }, { name: "Ansible", color: "#10b981" },
  { name: "AWS", color: "#f59e0b" }, { name: "Azure", color: "#0078D4" },
  { name: "GCP", color: "#ea4335" }, { name: "GitHub Actions", color: "#a855f7" },
  { name: "Jenkins", color: "#D33833" }, { name: "ArgoCD", color: "#ef7b4d" },
  { name: "Prometheus", color: "#f43f5e" }, { name: "Grafana", color: "#F46800" },
  { name: "Python", color: "#3776AB" }, { name: "Bash", color: "#10b981" },
  { name: "Linux", color: "#FCC624" }, { name: "Go", color: "#00ADD8" },
]

const globeNodes = [
  { lat: 51.5, lng: 0, label: "London", color: "#06b6d4" },
  { lat: 40.7, lng: -74, label: "New York", color: "#8b5cf6" },
  { lat: 35.7, lng: 139.7, label: "Tokyo", color: "#10b981" },
  { lat: 37.8, lng: -122.4, label: "SF", color: "#f59e0b" },
  { lat: -33.9, lng: 151.2, label: "Sydney", color: "#06b6d4" },
  { lat: 52.5, lng: 13.4, label: "Berlin", color: "#8b5cf6" },
  { lat: 1.3, lng: 103.8, label: "Singapore", color: "#10b981" },
  { lat: 48.9, lng: 2.3, label: "Paris", color: "#f59e0b" },
  { lat: 19.1, lng: 72.9, label: "Mumbai", color: "#06b6d4" },
  { lat: -23.5, lng: -46.6, label: "São Paulo", color: "#8b5cf6" },
]

function Globe() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const rotRef = React.useRef(0)
  const rafRef = React.useRef(0)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")!
    const W = canvas.width = 440
    const H = canvas.height = 440
    const cx = W / 2, cy = H / 2, R = 170

    const toXYZ = (lat: number, lng: number, r: number) => {
      const phi = (90 - lat) * Math.PI / 180
      const theta = lng * Math.PI / 180
      return { x: r * Math.sin(phi) * Math.cos(theta), y: r * Math.cos(phi), z: r * Math.sin(phi) * Math.sin(theta) }
    }

    const proj = (x: number, y: number, z: number, rot: number) => {
      const c = Math.cos(rot), s = Math.sin(rot)
      return { sx: cx + x * c - z * s, sy: cy - y, z: x * s + z * c }
    }

    const draw = (rot: number) => {
      ctx.clearRect(0, 0, W, H)

      // Glow base
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R)
      g.addColorStop(0, "rgba(6,182,212,0.06)")
      g.addColorStop(1, "rgba(0,0,0,0)")
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.fillStyle = g; ctx.fill()

      // Globe ring
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2)
      ctx.strokeStyle = "rgba(6,182,212,0.25)"; ctx.lineWidth = 1; ctx.stroke()

      // Grid lines
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath(); let f = true
        for (let lng = -180; lng <= 180; lng += 4) {
          const p = toXYZ(lat, lng, R), { sx, sy, z } = proj(p.x, p.y, p.z, rot)
          if (z > 0) { f ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy); f = false } else f = true
        }
        ctx.strokeStyle = "rgba(6,182,212,0.1)"; ctx.lineWidth = 0.5; ctx.stroke()
      }
      for (let lng = 0; lng < 180; lng += 30) {
        ctx.beginPath(); let f = true
        for (let lat = -90; lat <= 90; lat += 4) {
          const p = toXYZ(lat, lng, R), { sx, sy, z } = proj(p.x, p.y, p.z, rot)
          if (z > 0) { f ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy); f = false } else f = true
        }
        ctx.strokeStyle = "rgba(139,92,246,0.1)"; ctx.lineWidth = 0.5; ctx.stroke()
      }

      // Nodes
      const vis = globeNodes.map(n => {
        const p = toXYZ(n.lat, n.lng, R), pr = proj(p.x, p.y, p.z, rot)
        return { ...n, ...pr, visible: pr.z > -10 }
      })

      // Arcs
      vis.forEach((a, i) => {
        if (!a.visible) return
        vis.slice(i + 1).forEach(b => {
          if (!b.visible) return
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy)
          if (d > 180) return
          ctx.beginPath()
          ctx.moveTo(a.sx, a.sy)
          ctx.quadraticCurveTo((a.sx + b.sx) / 2, (a.sy + b.sy) / 2 - d * 0.25, b.sx, b.sy)
          ctx.strokeStyle = "rgba(6,182,212,0.12)"; ctx.lineWidth = 0.7; ctx.stroke()
        })
      })

      // Dots
      vis.forEach(n => {
        if (!n.visible) return
        const alpha = Math.max(0.4, (n.z + R) / (2 * R))
        // Pulse
        ctx.beginPath(); ctx.arc(n.sx, n.sy, 9, 0, Math.PI * 2)
        ctx.strokeStyle = n.color + "35"; ctx.lineWidth = 1; ctx.stroke()
        // Dot
        ctx.beginPath(); ctx.arc(n.sx, n.sy, 3.5, 0, Math.PI * 2)
        ctx.fillStyle = n.color; ctx.globalAlpha = alpha; ctx.fill(); ctx.globalAlpha = 1
        // Label
        if (n.z > 60) {
          ctx.fillStyle = n.color; ctx.font = "9px monospace"
          ctx.fillText(n.label, n.sx + 7, n.sy - 3)
        }
      })
    }

    const animate = () => { rotRef.current += 0.004; draw(rotRef.current); rafRef.current = requestAnimationFrame(animate) }
    animate()
    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return <canvas ref={canvasRef} className="w-full max-w-[440px]"
    style={{ filter: "drop-shadow(0 0 50px rgba(6,182,212,0.25))" }} />
}

export default function Page() {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => { setMounted(true); document.documentElement.classList.add("dark") }, [])

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-zinc-950 text-zinc-100">

        {/* Ambient glow */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full opacity-[0.07]"
            style={{ background: "radial-gradient(circle, #06b6d4, transparent)", filter: "blur(100px)" }} />
          <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full opacity-[0.07]"
            style={{ background: "radial-gradient(circle, #8b5cf6, transparent)", filter: "blur(80px)" }} />
          <div className="absolute top-2/3 left-0 w-72 h-72 rounded-full opacity-[0.06]"
            style={{ background: "radial-gradient(circle, #10b981, transparent)", filter: "blur(70px)" }} />
        </div>

        {/* NAV */}
        <nav className="sticky top-0 z-50 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
            <div className="flex items-center gap-3">
              <div className="size-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}>RC</div>
              <span className="font-semibold text-zinc-100">Rintu Chowdory</span>
              <Badge className="text-xs border-cyan-500/30 text-cyan-400 bg-cyan-500/10 hidden sm:flex">DevOps Engineer</Badge>
            </div>
            <div className="hidden md:flex items-center gap-1">
              {["About", "Skills", "Projects", "Experience"].map(s => (
                <Button key={s} variant="ghost" size="sm"
                  className="text-xs text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60"
                  onClick={() => document.getElementById(s.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}>
                  {s}
                </Button>
              ))}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button size="sm" className="text-black font-semibold text-xs"
                  style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}>
                  Hire Me ↓
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-700/60">
                <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer">📧 Email Me</DropdownMenuItem>
                <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer">💼 LinkedIn</DropdownMenuItem>
                <DropdownMenuSeparator className="bg-zinc-700/60" />
                <DropdownMenuItem className="text-zinc-300 hover:text-white hover:bg-zinc-800 cursor-pointer">📄 Download CV</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </nav>

        <main className="mx-auto max-w-6xl px-6 py-16 space-y-24 relative">

          {/* HERO */}
          <section id="about" className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[85vh]">
            <div className="space-y-7">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-zinc-500">Available for new opportunities</span>
              </div>
              <div className="space-y-2">
                <p className="text-xs font-mono tracking-[0.2em] uppercase" style={{ color: "#06b6d4" }}>
                  // DevOps Engineer & Cloud Architect
                </p>
                <h1 className="text-6xl lg:text-7xl font-bold tracking-tight leading-[1.0]">
                  <span className="text-zinc-100">Rintu</span><br />
                  <span style={{ background: "linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #10b981 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Chowdory
                  </span>
                </h1>
              </div>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-md">
                I build the infrastructure that keeps software running — automating deployments,
                designing CI/CD pipelines, and ensuring high availability at scale.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="text-black font-semibold"
                  style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)" }}
                  onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                  View Projects →
                </Button>
                <Button size="lg" variant="outline"
                  className="border-zinc-700 text-zinc-300 hover:bg-zinc-800/60 hover:text-white hover:border-zinc-500">
                  Download CV
                </Button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {stats.map(s => (
                  <div key={s.label} className="rounded-xl p-3 text-center border border-zinc-800"
                    style={{ background: s.bg }}>
                    <p className="text-2xl font-bold" style={{ color: s.color }}>{s.value}</p>
                    <p className="text-[11px] text-zinc-500 mt-0.5 leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Globe */}
            <div className="flex flex-col items-center gap-5">
              {mounted && <Globe />}
              <div className="text-center space-y-1">
                <p className="text-xs font-mono tracking-widest uppercase" style={{ color: "#06b6d4" }}>Global Infrastructure Network</p>
                <p className="text-xs text-zinc-600">10 active nodes across 4 continents</p>
              </div>
            </div>
          </section>

          {/* Tech Stack */}
          <div className="space-y-3">
            <p className="text-xs font-mono text-zinc-600 uppercase tracking-[0.2em]">// Tech Stack</p>
            <div className="flex flex-wrap gap-2">
              {techStack.map(t => (
                <Tooltip key={t.name}>
                  <TooltipTrigger asChild>
                    <span className="px-3 py-1 rounded-full text-xs border cursor-default transition-all duration-200 hover:scale-105"
                      style={{ borderColor: t.color + "35", color: t.color, background: t.color + "0f" }}>
                      {t.name}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="bg-zinc-800 border-zinc-700 text-zinc-200 text-xs">{t.name}</TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>

          <Separator className="bg-zinc-800/60" />

          {/* SKILLS */}
          <section id="skills" className="space-y-8">
            <div>
              <p className="text-xs font-mono tracking-[0.2em] uppercase mb-1" style={{ color: "#06b6d4" }}>// Expertise</p>
              <h2 className="text-4xl font-bold text-zinc-100">Skills & Technologies</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map(skill => (
                <div key={skill.name}
                  className="rounded-xl p-5 border border-zinc-800/60 bg-zinc-900/40 space-y-3 hover:border-zinc-700 transition-colors">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-zinc-100 text-sm">{skill.name}</p>
                      <p className="text-xs text-zinc-600 mt-0.5">{skill.category}</p>
                    </div>
                    <span className="text-sm font-bold tabular-nums" style={{ color: skill.from }}>{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${skill.level}%`, background: `linear-gradient(90deg, ${skill.from}, ${skill.to})` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Separator className="bg-zinc-800/60" />

          {/* PROJECTS */}
          <section id="projects" className="space-y-8">
            <div>
              <p className="text-xs font-mono tracking-[0.2em] uppercase mb-1" style={{ color: "#06b6d4" }}>// Work</p>
              <h2 className="text-4xl font-bold text-zinc-100">Featured Projects</h2>
            </div>
            <Tabs defaultValue="all">
              <TabsList className="bg-zinc-900/80 border border-zinc-800/60">
                {["all", "live", "archived"].map(t => (
                  <TabsTrigger key={t} value={t}
                    className="capitalize text-zinc-500 data-[state=active]:bg-zinc-700/80 data-[state=active]:text-zinc-100">
                    {t}
                  </TabsTrigger>
                ))}
              </TabsList>
              {["all", "live", "archived"].map(tab => (
                <TabsContent key={tab} value={tab} className="mt-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {projects.filter(p => tab === "all" || p.status.toLowerCase() === tab).map(project => (
                      <div key={project.id}
                        className="rounded-xl p-6 border bg-zinc-900/50 hover:bg-zinc-900/80 transition-all duration-200 hover:scale-[1.01] group"
                        style={{ borderColor: project.accent + "25" }}>
                        <div className="flex items-start justify-between mb-3">
                          <span className="text-xs font-mono text-zinc-700">{project.id}</span>
                          <span className="flex items-center gap-1.5 text-xs px-2.5 py-0.5 rounded-full"
                            style={{
                              color: project.status === "Live" ? "#10b981" : "#6b7280",
                              background: project.status === "Live" ? "rgba(16,185,129,0.1)" : "rgba(107,114,128,0.08)",
                            }}>
                            {project.status === "Live" && <span className="size-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />}
                            {project.status}
                          </span>
                        </div>
                        <h3 className="font-bold text-zinc-100 mb-2 text-base">{project.title}</h3>
                        <p className="text-sm text-zinc-500 leading-relaxed mb-4">{project.description}</p>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.tags.map(tag => (
                            <span key={tag} className="text-xs px-2 py-0.5 rounded-md font-mono"
                              style={{ color: project.accent, background: project.accent + "12", border: `1px solid ${project.accent}25` }}>
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline"
                            className="text-xs border-zinc-700/60 text-zinc-500 hover:text-white hover:bg-zinc-800/60 hover:border-zinc-600">
                            GitHub ↗
                          </Button>
                          {project.demo && (
                            <Button size="sm" className="text-xs text-black font-semibold"
                              style={{ background: project.accent }}>
                              Live Demo ↗
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </section>

          <Separator className="bg-zinc-800/60" />

          {/* EXPERIENCE */}
          <section id="experience" className="space-y-8">
            <div>
              <p className="text-xs font-mono tracking-[0.2em] uppercase mb-1" style={{ color: "#06b6d4" }}>// Career</p>
              <h2 className="text-4xl font-bold text-zinc-100">Work Experience</h2>
            </div>
            <div className="space-y-4">
              {experience.map((job, i) => (
                <div key={i}
                  className="rounded-xl p-6 border border-zinc-800/60 bg-zinc-900/40 hover:border-zinc-700 transition-colors"
                  style={{ borderLeftColor: job.color, borderLeftWidth: "2px" }}>
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div>
                      <h3 className="font-bold text-zinc-100">{job.role}</h3>
                      <p className="text-sm text-zinc-500">{job.company}</p>
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-full border w-fit"
                      style={{ color: job.color, borderColor: job.color + "30", background: job.color + "0f" }}>
                      {job.period}
                    </span>
                  </div>
                  <ul className="space-y-2">
                    {job.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2 text-sm text-zinc-400">
                        <span className="shrink-0 mt-0.5" style={{ color: job.color }}>▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <Separator className="bg-zinc-800/60" />

          {/* CONTACT */}
          <section id="contact" className="text-center space-y-6 py-14">
            <p className="text-xs font-mono tracking-[0.2em] uppercase text-zinc-600">// Let's work together</p>
            <h2 className="text-5xl font-bold">
              <span style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6, #10b981)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Have a project<br />in mind?
              </span>
            </h2>
            <p className="text-zinc-500 max-w-sm mx-auto text-sm leading-relaxed">
              Open to freelance projects, full-time roles, and interesting collaborations.
            </p>
            <a href="mailto:myemail@example.com"
              className="text-xl font-bold transition-opacity hover:opacity-70 block"
              style={{ color: "#06b6d4" }}>
              myemail@example.com
            </a>
            <div className="flex justify-center gap-3 flex-wrap">
              {["⬡ GitHub", "in LinkedIn", "✦ Blog", "𝕏 Twitter"].map(s => (
                <Button key={s} variant="outline"
                  className="border-zinc-700/60 text-zinc-500 hover:text-white hover:bg-zinc-800/60 hover:border-zinc-500 text-sm">
                  {s}
                </Button>
              ))}
            </div>
          </section>
        </main>

        <footer className="border-t border-zinc-800/50">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-xs text-zinc-700">
            <span>© 2026 Rintu Chowdory. All rights reserved.</span>
            <span style={{ color: "#06b6d420" }}>Next.js · shadcn/ui · Tailwind CSS</span>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  )
}
