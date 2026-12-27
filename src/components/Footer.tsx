import { Container } from "lucide-react"
import { LiaGithub, LiaLinkedin, LiaYoutube } from "react-icons/lia"

const Footer = () => {
    return (
        <footer className="footer  footer-center  p-10">
            <aside>
                <Container className='w-10 h-10' />

                <p className="font-bold">
                    SMG
                    <span className='text-accent'>DEV</span>
                </p>
                <p>Copyright © {new Date().getFullYear()} - Tous droits réservés</p>
            </aside>
            <nav>
                <div className="grid grid-flow-col gap-4">
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                        <LiaLinkedin className='w-10 h-10' />
                    </a>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                        <LiaGithub className='w-10 h-10' />
                    </a>
                    <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                        <LiaYoutube className='w-10 h-10' />
                    </a>
                </div>
            </nav>
        </footer>

    )
}

export default Footer