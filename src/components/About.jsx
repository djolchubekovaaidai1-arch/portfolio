import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { t } = useLanguage()

  return (
    <section className="bg-[#F6FAFD] py-20">

      <div className="
        max-w-7xl
        mx-auto
        px-6
        grid
        md:grid-cols-2
        gap-12
        items-center
      ">

        <div className="
          h-[350px]
          rounded-3xl
          bg-gradient-to-br
          from-[#4A7FA7]
          to-[#1A3D63]
          border
          border-[#B3CFE5]/20
        ">
        </div>

        <div>
          <span className="
            text-[#4A7FA7]
            font-semibold
          ">
            {t.about}
          </span>

          <h2 className="
            text-4xl
            font-bold
            mt-3
            text-[#0A1931]
          ">
            {t.heroTitle}
          </h2>

          <p className="
            mt-6
            text-gray-600
            leading-8
          ">
            {t.aboutText}
          </p>

          <div className="
            mt-8
            grid
            grid-cols-2
            gap-4
          ">

            <div className="
              bg-white
              p-5
              rounded-2xl
              shadow-md
            ">
              <h3 className="text-3xl font-bold text-[#4A7FA7]">
                10+
              </h3>
              <p className="text-gray-600">{t.projects}</p>
            </div>

            <div className="
              bg-white
              p-5
              rounded-2xl
              shadow-md
            ">
              <h3 className="text-3xl font-bold text-[#4A7FA7]">
                100%
              </h3>
              <p className="text-gray-600">Responsive</p>
            </div>

          </div>
        </div>

      </div>

    </section>
  )
}