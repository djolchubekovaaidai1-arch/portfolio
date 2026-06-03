import { useLanguage } from '../context/LanguageContext'
import skills from '../data/skills'

export default function Skills() {
    const { t } = useLanguage()

    return (
        <section className="bg-[#0A1931] py-20">

            <div className="max-w-7xl mx-auto px-6">

                <h2 className="
          text-center
          text-white
          text-4xl
          font-bold
          mb-12
        ">
                    {t.skillsTitle || 'Навыки'}
                </h2>

                <div className="
          grid
          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-6
        ">

                    {skills.map((skill, index) => (
                        <div
                            key={index}
                            className="
                bg-[#1A3D63]
                rounded-3xl
                p-8
                text-center
                text-white
                hover:-translate-y-2
                transition
                duration-300
              "
                            title={skill.title}
                        >
                            <div className="
                text-5xl
                mb-4
                text-[#4A7FA7]
              ">
                                {skill.icon}
                            </div>

                            <h3 className="font-semibold text-sm">
                                {skill.title}
                            </h3>
                        </div>
                    ))}

                </div>

            </div>

        </section>
    )
}