import { useLanguage } from '../context/LanguageContext'
import projects from '../data/projects'

export default function Projects() {
  const { lang } = useLanguage()

  const getDescription = (project) => {
    if (lang === 'ru') return project.descriptionRu
    if (lang === 'kg') return project.descriptionKg
    return project.description
  }

  return (
    <section className="bg-[#F6FAFD] py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-[#4A7FA7] font-semibold">
            МОИ РАБОТЫ
          </p>

          <h2 className="text-4xl font-bold text-[#0A1931] mt-2">
            Последние проекты
          </h2>
        </div>

        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          xl:grid-cols-2
          gap-8
        ">

          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:-translate-y-2
                hover:shadow-2xl
                transition-all
                duration-300
                block
              "
            >

              <div className="h-60 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-110
                    transition-all
                    duration-500
                  "
                />
              </div>

              <div className="p-6">

                <h3 className="
                  text-2xl
                  font-bold
                  text-[#0A1931]
                ">
                  {project.title}
                </h3>

                <p className="
                  text-gray-600
                  mt-3
                  leading-7
                ">
                  {getDescription(project)}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags && project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="
                        text-xs
                        bg-[#4A7FA7]
                        text-white
                        px-3
                        py-1
                        rounded-full
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="
                  mt-6
                  bg-[#4A7FA7]
                  text-white
                  px-5
                  py-3
                  rounded-xl
                  hover:bg-[#1A3D63]
                  transition
                  w-full
                ">
                  Смотреть
                </button>

              </div>

            </a>
          ))}

        </div>

      </div>

    </section>
  )
}