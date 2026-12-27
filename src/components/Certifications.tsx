import Title from "./Title"

import imgHTML from "../assets/techno/html.png";
import imgCSS from "../assets/techno/css.png";
import imgJS from "../assets/techno/js.png";
import imgREACT from "../assets/techno/react.png";
import imgFLUTTER from "../assets/techno/flutter.png";
import imgNODE from "../assets/techno/node-js.png";
import imgNEXT from "../assets/techno/next-js.webp";
import imgJAVA from "../assets/techno/java.png";
import imgJHISPTER from "../assets/techno/jhispter.png";

import ibm from "../assets/companies/ibm.png";
import redhat from "../assets/companies/redhat.png";

const skills = [
    {id: 1, name: "HTML", image: imgHTML },
    {id: 2, name: "CSS", image: imgCSS },
    {id: 3, name: "JavaScript", image: imgJS },
    {id: 4, name: "React", image: imgREACT },
    {id: 5, name: "Flutter", image: imgFLUTTER },
    {id: 6, name: "Node.js", image: imgNODE},
    {id: 7, name: "Java", image: imgJAVA},
    {id: 8, name: "Next.js", image: imgNEXT},
    {id: 9, name: "Jhispter", image: imgJHISPTER},
];

const certifications = [
  {
    id: 1,
    company: "IBM",
    image: ibm,
    role: "Enterprise Design Thinking Practitioner",
    period: "Juin 2025",
    description: [
      "Méthodologie Design Thinking pour concevoir des solutions centrées utilisateur.",
      "De l'idéation au prototypage."
    ],
    link: "https://www.credly.com/badges/b9e314e8-e594-40f6-9a21-9eb7ec7af919"
  },
  {
    id: 2,
    company: "IBM SkillsBuild",
    image: ibm,
    role: "Data Classification and Summarization Using IBM Granite",
    period: "Avril 2025",
    description: [
      "Certification en IA générative avec IBM Granite et LLMs.",
      "Techniques de prompt engineering pour l'analyse et le résumé de données."
    ],
    link: "https://www.credly.com/badges/a8bd1b44-dcb3-48cb-ba65-d790c01ce8ae"
  },
  {
    id: 3,
    company: "Red Hat",
    image: redhat,
    role: "Red Hat System Administration I (RH124 - RHA) - Ver. 9.3",
    period: "2025",
    description: [
      "Administration Linux (RHEL 9).",
      "Systèmes de fichiers et stockage."
    ],
    link: "https://www.credly.com/badges/469708b8-09fc-41f9-8e37-d8250290be4c"
  }
];

const Certifications = () => {
  return (
    <div id="Certifications">
         <Title title="Certifications"/>
         <div className="flex flex-col-reverse md:flex-row justify-center items-center">
            <div className="flex flex-wrap gap-4 justify-center items-center 
            md:w-1/3 mt-4 md:mt-0">
                {skills.map((skill)=>(
                    <div key={skill.id} className="flex justify-center items-center 
                    flex-col">
                     <div className="w-24 h-24 p-2 rounded-full border-2 border-accent">
                       <img src={skill.image} alt={skill.name}
                       className="object-cover rounded-full h-full w-full"
                        />
                     </div>
                     <span className="mt-2 text-sm">{skill.name}</span>
                    </div>
                ))}
            </div>
            <div className="md:ml-4 flex flex-col space-y-4">
              {certifications.map((cert) =>(
            <div key={cert.id}
            className="flex flex-col bg-base-200 p-5 rounded-xl shadow-lg">
             <div className="flex items-center">
                <img src={cert.image} alt={cert.company} 
                className="object-cover h-10 w-10
                "/>
               <div className="ml-4">
                <h1 className="text-xl text-accent font-bold">
                  {cert.role}
                </h1>
                <span className="text-sm">{cert.company} · {cert.period}</span>
               </div>
             </div>
             <ul className="list-disc ml-16 mt-2">
              {
                cert.description.map((desc , index)=> (
                  <li key={index}>
                    {desc}
                  </li>
                )) }
             </ul>
             <a 
               href={cert.link} 
               target="_blank" 
               rel="noopener noreferrer"
               className="ml-16 mt-3 text-accent underline text-sm w-fit"
             >
               Voir le diplôme
             </a>
            </div> 
            ))}
            </div>
         </div>
    </div>
  )
}

export default Certifications