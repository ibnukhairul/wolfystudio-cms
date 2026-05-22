import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase/client'
import ContactForm from '../components/ContactForm'
import ProjectSlideshow from '../components/ProjectSlideshow'

export default function HomePage() {
    const [projects, setProjects] = useState([])
    const [skills, setSkills] = useState([])
    const [processSteps, setProcessSteps] = useState([])
    const [siteConfig, setSiteConfig] = useState({})
    const [activeFilter, setActiveFilter] = useState('all')
    const [expandedId, setExpandedId] = useState(null)
    const [loading, setLoading] = useState(true)
    const [projectImages, setProjectImages] = useState({})

    // Fungsi untuk mengambil gambar setiap project
    const fetchAllProjectImages = async (projectsList) => {
        const imagesMap = {}
        for (const project of projectsList) {
            const { data } = await supabase
                .from('project_images')
                .select('*')
                .eq('project_id', project.id)
                .order('sort_order', { ascending: true })
            if (data && data.length > 0) {
                imagesMap[project.id] = data
            }
        }
        setProjectImages(imagesMap)
    }

    // Fetch data dari Supabase
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true)

            // Fetch projects
            const { data: projectsData } = await supabase
                .from('projects')
                .select('*')
                .eq('is_published', true)
                .order('sort_order', { ascending: true })

            // Fetch skills
            const { data: skillsData } = await supabase
                .from('skills')
                .select('*')
                .order('sort_order', { ascending: true })

            // Fetch process steps
            const { data: processData } = await supabase
                .from('process_steps')
                .select('*')
                .order('step_number', { ascending: true })

            // Fetch site config
            const { data: configData } = await supabase
                .from('site_config')
                .select('*')
                .single()

            setProjects(projectsData || [])
            setSkills(skillsData || [])
            setProcessSteps(processData || [])
            setSiteConfig(configData || {})
            
            // Fetch images untuk semua projects yang sudah di-load
            if (projectsData && projectsData.length > 0) {
                await fetchAllProjectImages(projectsData)
            }
            
            setLoading(false)
        }

        fetchData()
    }, [])

    const filters = [
        { value: 'all', label: 'Semua' },
        { value: 'web-app', label: 'Web App' },
        { value: 'e-commerce', label: 'E-Commerce' },
        { value: 'dashboard', label: 'Dashboard' },
        { value: 'landing', label: 'Landing Page' },
    ]

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter)

    if (loading) {
        return (
            <div className="min-h-screen bg-void flex items-center justify-center">
                <div className="w-12 h-12 border-3 border-purple-core border-t-transparent rounded-full animate-spin" />
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-void overflow-x-hidden">

            {/* HERO SECTION */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Background Orbs */}
                <div className="absolute w-[600px] h-[600px] rounded-full bg-purple-midnight/30 blur-[80px] -top-[100px] -left-[100px] animate-drift1" />
                <div className="absolute w-[400px] h-[400px] rounded-full bg-accent-cyan/15 blur-[80px] bottom-0 right-0 animate-drift2" />
                <div className="absolute w-[300px] h-[300px] rounded-full bg-purple-bright/20 blur-[80px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-drift3" />

                {/* Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(108,63,199,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(108,63,199,0.06)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

                {/* Hero Content */}
                <div className="relative z-10 text-center px-4 max-w-[900px]">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-core/15 border border-purple-core/35 text-purple-glow text-sm mb-8 animate-fade-up">
                        <span className="w-1.5 h-1.5 bg-purple-bright rounded-full animate-pulse" />
                        Available for Projects — 2025
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-text-primary mb-2 animate-fade-up">
                        {siteConfig.hero_title_line1 || 'WolfyStudio'}
                    </h1>
                    <p className="text-xl md:text-2xl text-purple-bright font-medium mb-6 animate-fade-up">
                        {siteConfig.hero_title_line2 || 'by Ibnu Khairul'}
                    </p>
                    <p className="text-text-secondary max-w-lg mx-auto text-base md:text-lg leading-relaxed animate-fade-up">
                        {siteConfig.hero_subtitle || 'Software House yang membangun solusi digital dengan presisi tinggi.'}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center justify-center gap-4 md:gap-8 mt-10 animate-fade-up">
                        <div className="text-center">
                            <div className="text-2xl md:text-3xl font-bold text-purple-bright">{siteConfig.project_count || projects.length}+</div>
                            <div className="text-xs text-text-muted uppercase tracking-wide">Projects</div>
                        </div>
                        <div className="w-px h-10 bg-border" />
                        <div className="text-center">
                            <div className="text-2xl md:text-3xl font-bold text-purple-bright">{siteConfig.tech_count || skills.length}+</div>
                            <div className="text-xs text-text-muted uppercase tracking-wide">Tech Stack</div>
                        </div>
                        <div className="w-px h-10 bg-border" />
                        <div className="text-center">
                            <div className="text-2xl md:text-3xl font-bold text-purple-bright">{siteConfig.exp_years || 3}+</div>
                            <div className="text-xs text-text-muted uppercase tracking-wide">Tahun Exp.</div>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                    <div className="w-px h-12 bg-gradient-to-b from-purple-core to-transparent animate-scroll" />
                    <span className="text-xs text-text-muted uppercase tracking-wider">Scroll</span>
                </div>
            </section>

            {/* ABOUT SECTION */}
            <section id="about" className="py-20 px-4 md:px-8 max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">
                            Membangun <span className="bg-gradient-to-r from-purple-core to-accent-cyan bg-clip-text text-transparent">produk digital</span> yang benar-benar bekerja
                        </h2>
                        <p className="text-text-secondary leading-relaxed mb-4">
                            Halo! Saya Ibnu Khairul, seorang web developer yang mendirikan WolfyStudio —
                            sebuah software house yang berfokus pada solusi web modern, scalable, dan berpusat pada kebutuhan pengguna nyata.
                        </p>
                        <p className="text-text-secondary leading-relaxed">
                            Setiap project yang saya tangani bukan sekadar kode — melainkan sebuah solusi terstruktur
                            untuk masalah bisnis yang konkret. Dari SaaS tools hingga sistem manajemen,
                            saya mengerjakan semua dengan standar produksi tinggi.
                        </p>
                        <div className="flex flex-wrap gap-2 mt-6">
                            {skills.map((skill, i) => (
                                <span key={i} className="text-sm px-3 py-1.5 rounded-full bg-purple-core/10 border border-purple-core/25 text-purple-glow">
                                    {skill.name}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="bg-surface border border-border rounded-2xl p-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-core via-purple-glow to-accent-cyan" />
                        <div className="space-y-4">
                            <div className="flex gap-3 pb-3 border-b border-border">
                                <div className="w-10 h-10 rounded-lg bg-purple-ghost border border-border flex items-center justify-center text-xl">🐺</div>
                                <div>
                                    <div className="text-xs text-text-muted uppercase tracking-wider">Studio</div>
                                    <div className="text-text-primary font-medium">WolfyStudio — Software House</div>
                                </div>
                            </div>
                            <div className="flex gap-3 pb-3 border-b border-border">
                                <div className="w-10 h-10 rounded-lg bg-purple-ghost border border-border flex items-center justify-center text-xl">📍</div>
                                <div>
                                    <div className="text-xs text-text-muted uppercase tracking-wider">Lokasi</div>
                                    <div className="text-text-primary font-medium">Indonesia</div>
                                </div>
                            </div>
                            <div className="flex gap-3 pb-3 border-b border-border">
                                <div className="w-10 h-10 rounded-lg bg-purple-ghost border border-border flex items-center justify-center text-xl">⚡</div>
                                <div>
                                    <div className="text-xs text-text-muted uppercase tracking-wider">Spesialisasi</div>
                                    <div className="text-text-primary font-medium">Full-Stack Web Development</div>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="w-10 h-10 rounded-lg bg-purple-ghost border border-border flex items-center justify-center text-xl">🎯</div>
                                <div>
                                    <div className="text-xs text-text-muted uppercase tracking-wider">Fokus</div>
                                    <div className="text-text-primary font-medium">Problem Solving & Scalable Systems</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROJECTS SECTION */}
            <section id="projects" className="py-20 px-4 md:px-8 max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <span className="text-purple-bright text-sm uppercase tracking-wider">Portfolio</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2">
                        Project yang <span className="bg-gradient-to-r from-purple-core to-purple-glow bg-clip-text text-transparent">Pernah Dibangun</span>
                    </h2>
                </div>

                {/* Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-2 mb-10">
                    {filters.map(filter => (
                        <button
                            key={filter.value}
                            onClick={() => setActiveFilter(filter.value)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                ${activeFilter === filter.value
                                    ? 'bg-purple-core text-white'
                                    : 'bg-transparent border border-border text-text-secondary hover:text-purple-glow'}`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>

                {/* Projects Grid */}
                {filteredProjects.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-text-secondary">No projects found in this category.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProjects.map(project => (
                            <div key={project.id} className="rounded-xl border border-border bg-surface overflow-hidden hover:border-purple-core/50 transition-all duration-300 hover:-translate-y-1">

                                {/* === THUMBNAIL / SLIDESHOW SECTION === */}
                                <div className="relative overflow-hidden">
                                    {projectImages[project.id] && projectImages[project.id].length > 0 ? (
                                        <ProjectSlideshow images={projectImages[project.id]} />
                                    ) : (
                                        <div className={`h-40 bg-gradient-to-br ${project.thumbnail_gradient || 'from-purple-midnight via-purple-core to-accent-cyan'} flex items-center justify-center text-5xl`}>
                                            {project.thumbnail_icon || '🚀'}
                                        </div>
                                    )}
                                    <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded-full bg-black/50 backdrop-blur-sm text-purple-glow border border-border z-10">
                                        {filters.find(f => f.value === project.category)?.label || project.category}
                                    </span>
                                </div>

                                {/* === CARD BODY === */}
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-text-primary mb-1">{project.title}</h3>
                                    <p className="text-text-secondary text-sm mb-3 line-clamp-2">{project.tagline}</p>

                                    {expandedId === project.id ? (
                                        <div className="space-y-3 mb-3">
                                            <div className="p-3 rounded-lg bg-purple-core/10 border border-purple-core/20">
                                                <div className="text-xs font-bold text-accent-rose mb-1">⚠ Problem</div>
                                                <p className="text-text-secondary text-xs leading-relaxed">{project.problem}</p>
                                            </div>
                                            <div className="p-3 rounded-lg bg-purple-core/10 border border-purple-core/20">
                                                <div className="text-xs font-bold text-accent-cyan mb-1">✓ Solution</div>
                                                <p className="text-text-secondary text-xs leading-relaxed">{project.solution}</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-wrap gap-1 mb-3">
                                            {project.tech_stack?.slice(0, 3).map((tech, i) => (
                                                <span key={i} className="text-xs px-2 py-0.5 rounded-full bg-panel border-border text-text-muted">
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.tech_stack?.length > 3 && (
                                                <span className="text-xs text-text-muted">+{project.tech_stack.length - 3}</span>
                                            )}
                                        </div>
                                    )}

                                    <div className="flex justify-between items-center pt-3 border-t border-border">
                                        <button
                                            onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
                                            className="text-xs font-semibold text-purple-bright hover:text-purple-glow transition"
                                        >
                                            {expandedId === project.id ? 'Tutup ↑' : 'Detail ↓'}
                                        </button>
                                        {project.live_url && (
                                            <a href={project.live_url} target="_blank" rel="noopener noreferrer"
                                                className="w-8 h-8 rounded-lg bg-panel border border-border flex items-center justify-center text-text-secondary hover:bg-purple-core hover:text-white transition">
                                                ↗
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* PROCESS SECTION */}
            <section id="process" className="py-20 px-4 md:px-8 bg-deep relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-purple-midnight/20 via-transparent to-accent-cyan/10" />
                <div className="relative z-10 max-w-5xl mx-auto text-center">
                    <span className="text-purple-bright text-sm uppercase tracking-wider">How I Work</span>
                    <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2 mb-12">
                        Proses Kerja <span className="bg-gradient-to-r from-purple-core to-purple-glow bg-clip-text text-transparent">WolfyStudio</span>
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">
                        {processSteps.map((step) => (
                            <div key={step.id} className="text-center">
                                <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-br from-purple-midnight to-purple-core border-2 border-purple-core flex items-center justify-center font-bold text-text-primary mb-4 shadow-lg shadow-purple-core/30">
                                    {step.step_number.toString().padStart(2, '0')}
                                </div>
                                <h3 className="font-bold text-text-primary mb-2">{step.title}</h3>
                                <p className="text-text-secondary text-sm">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CONTACT SECTION */}
            <section id="contact" className="py-20 px-4 md:px-8 max-w-3xl mx-auto">
                <span className="text-purple-bright text-sm uppercase tracking-wider">Collaboration</span>
                <h2 className="text-3xl md:text-4xl font-bold text-text-primary mt-2 mb-4">
                    Siap <span className="bg-gradient-to-r from-purple-core to-purple-glow bg-clip-text text-transparent">Berkolaborasi?</span>
                </h2>
                <p className="text-text-secondary mb-8 text-center">
                    WolfyStudio siap membantu mewujudkan visi digital Anda. Dari konsultasi gratis hingga pengembangan penuh — mari bicara.
                </p>

                <div className="bg-surface border border-border rounded-2xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-core to-transparent" />
                    <ContactForm />
                </div>
            </section>
        </div>
    )
}