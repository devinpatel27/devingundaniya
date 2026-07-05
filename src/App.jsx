import { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import About from './components/sections/About'
import Certificates from './components/sections/Certificates'
import Contact from './components/sections/Contact'
import Experience from './components/sections/Experience'
import Hero from './components/sections/Hero'
import Projects from './components/sections/Projects'
import Services from './components/sections/Services'
import Skills from './components/sections/Skills'

function App() {
    useEffect(() => {
        // Add smooth scroll polyfill behavior
        document.documentElement.style.scrollBehavior = 'smooth'
    }, [])

    return (
        <div className="min-h-screen bg-[#020617] text-white overflow-x-hidden">
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: '#0f172a',
                        color: '#f1f5f9',
                        border: '1px solid rgba(59, 130, 246, 0.2)',
                    },
                }}
            />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <Skills />
                <Services />
                <Projects />
                <Certificates />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}

export default App
