import Title from "./Title"
import { ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa"

import img1 from '../assets/projects/1.png';
import img2 from '../assets/projects/2.png';
import img3 from '../assets/projects/3.png';
import img4 from '../assets/projects/4.png';

const projects = [
    {
        id: 1,
        title: 'SchoolPay',
        category: 'Gestion scolaire',
        description: 'SchoolPay est une plateforme de gestion des paiements scolaires conçue pour simplifier le suivi des frais de scolarité. Elle intègre un tableau de bord interactif, la gestion des paiements et des reçus, le suivi des impayés ainsi que des relances via WhatsApp. Son interface responsive facilite le travail des administrateurs scolaires sur ordinateur et mobile.',
        technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel', 'CSS'],
        demolink: 'https://schoolpaysn.com',
        repolink: 'https://github.com/Sokhna-28/schoolpay-admin',
        image: img1,
    },
    {
        id: 2,
        title: 'MyAI',
        category: 'Intelligence artificielle',
        description: 'MyAI est un assistant conversationnel intelligent propulsé par Gemini. Il propose une interface moderne avec affichage progressif des réponses grâce au streaming, gestion des conversations et historique local. Conçu pour offrir une expérience fluide et réactive, il permet de répondre à des questions, de générer du contenu et d’accompagner les utilisateurs dans leurs tâches quotidiennes.',
        technologies: ['Java', 'Spring Boot', 'Spring AI', 'Gemini', 'Docker'],
        demolink: 'https://myai-pnht.onrender.com',
        repolink: 'https://github.com/Sokhna-28/MyAI',
        image: img2,
    },
    {
        id: 3,
        title: 'Ruban',
        category: 'Gestion d’atelier de couture',
        description: "Application web (PWA) pour les tailleurs, couturières et stylistes d'Afrique. Elle gère les commandes avec photo du modèle, les mesures des clients (avec dictée vocale), la caisse et les paiements, les relances WhatsApp, l'équipe avec des rôles (couturier, caissière, magasinier), les tissus, la mercerie et une vitrine en ligne. Le tout est sécurisé par atelier et pensé pour être simple à utiliser.",
        technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
        demolink: 'https://tailleurpro-phi.vercel.app',
        repolink: 'https://github.com/Sokhna-28/tailleurpro',
        image: img3,
    },
    {
        id: 4,
        title: 'SERA',
        category: 'Marketplace',
        description: 'Marketplace de bétail en ligne qui connecte éleveurs, acheteurs et intermédiaires de livraison, avec authentification par code OTP, paiement en ligne sécurisé et suivi des commandes en temps réel.',
        technologies: ['React', 'TypeScript', 'Spring Boot', 'PostgreSQL'],
        repolink: 'https://github.com/Sokhna-28/Back-end-SERA',
        image: img4,
    }
]

export const Projects = () => {
  return (
    <div id="Projects" className="mt-10">
      <Title title="Mes Projets" />
      <div className="flex flex-col gap-16 md:gap-24 mt-10">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="group grid md:grid-cols-5 gap-6 md:gap-10 items-center"
          >
            {/* Image entière, jamais recadrée. Un projet sur deux passe à droite. */}
            <div
              className={`md:col-span-3 overflow-hidden rounded-xl border border-white/10 shadow-2xl transition-transform duration-300 group-hover:-translate-y-1 ${
                index % 2 === 1 ? 'md:order-2' : ''
              }`}
            >
              <img
                src={project.image}
                alt={`Aperçu de ${project.title}`}
                loading="lazy"
                className="block w-full h-auto"
              />
            </div>

            <div className="md:col-span-2">
              <p className="text-sm font-medium text-accent">{project.category}</p>
              <h3 className="text-2xl md:text-3xl font-bold mt-1">{project.title}</h3>
              <p className="text-sm leading-relaxed opacity-80 mt-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mt-6">
                {project.demolink && (
                  <a
                    href={project.demolink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Voir le site
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={project.repolink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-neutral btn-sm"
                >
                  <FaGithub className="w-4 h-4" />
                  Code
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

export default Projects