import { useLanguage } from '../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section
      id="home"
      className="bg-[#0A1931] min-h-[calc(100vh-80px)] flex items-center"
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-16
          grid
          lg:grid-cols-2
          gap-16
          items-center
        "
      >
        {/* LEFT */}
        <div>
          <span
            className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-[#1A3D63]
              text-[#B3CFE5]
              text-sm
              mb-6
            "
          >
            Frontend Developer
          </span>

          <h1
            className="
              text-5xl
              sm:text-6xl
              lg:text-7xl
              font-black
              text-[#F6FAFD]
              leading-tight
            "
          >
            Aida J
          </h1>

          <h2
            className="
              text-2xl
              sm:text-3xl
              font-semibold
              text-[#4A7FA7]
              mt-4
            "
          >
            {t.heroTitle}
          </h2>

          <p
            className="
              mt-6
              text-[#B3CFE5]
              text-lg
              leading-8
              max-w-xl
            "
          >
            {t.heroText}
          </p>

          <div
            className="
              flex
              flex-wrap
              gap-4
              mt-10
            "
          >
            <a
              href="#projects"
              className="
                px-8
                py-4
                rounded-2xl
                bg-[#4A7FA7]
                text-white
                font-semibold
                hover:scale-105
                transition
              "
            >
              {t.viewProjects}
            </a>

            <a
              href="/resume.pdf"
              download
              className="
                px-8
                py-4
                rounded-2xl
                border-2
                border-[#4A7FA7]
                text-[#F6FAFD]
                font-semibold
                hover:bg-[#1A3D63]
                transition
              "
            >
              {t.downloadCV}
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex justify-center">
          <div className="relative">
            <div
              className="
                absolute
                inset-0
                blur-3xl
                opacity-40
                bg-[#4A7FA7]
                rounded-full
              "
            />

            <div
              className="
                relative
                w-72
                h-72
                sm:w-80
                sm:h-80
                lg:w-96
                lg:h-96
                rounded-full
                bg-gradient-to-br
                from-[#4A7FA7]
                to-[#1A3D63]
                border
                border-[#B3CFE5]/20
                flex
                items-center
                justify-center
                shadow-2xl
              "
            >
              <span
                className="
                  text-[90px]
                  sm:text-[120px]
                  lg:text-[150px]
                  font-black
                  text-[#F6FAFD]
                  tracking-wider
                "
              >
                AJ
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}