import {
  FaTelegram,
  FaGithub,
  FaEnvelope
} from 'react-icons/fa'

export default function Contact() {
  return (
    <section className="bg-[#0A1931] py-20">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-[#4A7FA7] font-semibold">
            КОНТАКТЫ
          </p>

          <h2 className="text-4xl font-bold text-white mt-2">
            Связаться со мной
          </h2>
        </div>

        <div className="
          grid
          md:grid-cols-2
          gap-10
          items-center
        ">

          <div>
            <h3 className="
              text-3xl
              font-bold
              text-white
              mb-5
            ">
              Готова к новым проектам
            </h3>

            <p className="
              text-[#B3CFE5]
              leading-8
            ">
              Если у вас есть идея проекта или
              предложение о сотрудничестве,
              напишите мне.
            </p>

            <div className="
              flex
              gap-5
              mt-8
              text-3xl
            ">
              <a
                href="https://twitter.com/Djolchubeko_va"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-[#4A7FA7]
                  hover:scale-110
                  transition
                "
                title="Twitter"
              >
                <FaTelegram />
              </a>

              <a
                href="https://github.com/djolchubekovaaidai1-arch"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-[#4A7FA7]
                  hover:scale-110
                  transition
                "
                title="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="mailto:dzolcubekovaajdaj1@gmail.com"
                className="
                  text-[#4A7FA7]
                  hover:scale-110
                  transition
                "
                title="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          <form className="
            bg-[#1A3D63]
            p-8
            rounded-3xl
            border
            border-[#4A7FA7]/30
          ">

            <input
              type="text"
              placeholder="Ваше имя"
              className="
                w-full
                p-4
                rounded-xl
                mb-4
                bg-[#0A1931]
                text-white
                outline-none
              "
            />

            <input
              type="email"
              placeholder="Email"
              className="
                w-full
                p-4
                rounded-xl
                mb-4
                bg-[#0A1931]
                text-white
                outline-none
              "
            />

            <textarea
              rows="5"
              placeholder="Сообщение"
              className="
                w-full
                p-4
                rounded-xl
                bg-[#0A1931]
                text-white
                outline-none
                resize-none
              "
            />

            <button
              type="submit"
              className="
                mt-5
                w-full
                bg-[#4A7FA7]
                py-4
                rounded-xl
                text-white
                font-semibold
                hover:bg-[#B3CFE5]
                hover:text-[#0A1931]
                transition
              "
            >
              Отправить
            </button>

          </form>

        </div>

      </div>

    </section>
  )
}