import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import img from "../assets/img3.jpg";

const Home = () => {
  return (
    <div
      id="Home"
      className="flex flex-col-reverse lg:flex-row justify-between items-center gap-8 lg:gap-16 my-8 lg:my-20"
    >
      <div className="flex flex-col items-center lg:items-start lg:flex-1 min-w-0">
        <h1 className="text-4xl md:text-5xl font-bold text-center lg:text-left">
          Bonjour, je suis <br />
          <span className="text-accent">Sokhna Mbene GAYE</span>
        </h1>

        <p className="my-5 max-w-lg text-sm md:text-base leading-relaxed text-center lg:text-left">
          Développeuse full-stack spécialisée en React, Next.js et Java/Spring Boot,
          je conçois des applications web complètes, de l'idée à la mise en ligne,
          et je suis familière avec la méthode Agile Scrum. <br />
          Actuellement à la recherche d'un emploi, je suis disponible pour en discuter.
        </p>

        <div className="flex flex-wrap justify-center lg:justify-start gap-3">
          <a
            href="https://wa.me/221775515746"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-accent"
          >
            <FaWhatsapp className="w-5 h-5" />
            Contactez-moi
          </a>
          <a href="tel:+221775515746" className="btn btn-outline btn-accent">
            <Phone className="w-5 h-5" />
            +221 77 551 57 46
          </a>
        </div>
      </div>

      <div className="shrink-0">
        <img
          src={img}
          alt="Sokhna Mbene GAYE devant son ordinateur"
          className="w-56 h-56 lg:w-72 lg:h-72 object-cover object-top border-4 border-accent shadow-xl"
          style={{ borderRadius: "30% 70% 70% 30% / 67% 62% 38% 33%" }}
        />
      </div>
    </div>
  );
};

export default Home;