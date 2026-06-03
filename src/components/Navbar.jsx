import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'

export default function Navbar() {
    const { t, setLang } = useLanguage()

    const [open, setOpen] = useState(false)

    const links = [
        t.home,
        t.about,
        t.skills,
        t.projects,
        t.contact
    ]
    return (
        <header className="bg-[#0A1931] text-white sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                <div className="flex items-center gap-3">
                    <div
                        className="
      w-10
      h-10
      rounded-full
      bg-[#4A7FA7]
      flex
      items-center
      justify-center
      font-bold
      text-white
    "
                    >
                        AJ
                    </div>

                    <span className="font-semibold text-lg">
                        Aida J
                    </span>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setLang('ru')}
                        className="px-2 py-1 rounded bg-[#1A3D63]"
                    >
                        RU
                    </button>

                    <button
                        onClick={() => setLang('en')}
                        className="px-2 py-1 rounded bg-[#1A3D63]"
                    >
                        EN
                    </button>

                    <button
                        onClick={() => setLang('kg')}
                        className="px-2 py-1 rounded bg-[#1A3D63]"
                    >
                        KG
                    </button>
                </div>

                <nav className="hidden md:flex gap-8">
                    {links.map(link => (
                        <a
                            key={link}
                            href="#"
                            className="hover:text-[#4A7FA7] transition"
                        >
                            {link}
                        </a>
                    ))}
                </nav>

                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden text-2xl"
                >
                    {open ? <FaTimes /> : <FaBars />}
                </button>
            </div>

            {open && (
                <div className="md:hidden bg-[#1A3D63]">
                    {links.map(link => (
                        <a
                            key={link}
                            href="#"
                            className="block px-6 py-4 border-b border-white/10"
                        >
                            {link}
                        </a>
                    ))}
                </div>
            )}
        </header>
    )
}