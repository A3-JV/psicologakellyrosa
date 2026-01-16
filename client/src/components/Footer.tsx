import { Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-border">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                <span className="text-white font-serif font-bold">KR</span>
              </div>
              <div>
                <h3 className="font-serif font-bold">Kelly Rosa</h3>
                <p className="text-xs text-muted-foreground">Psicóloga</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              Transformando vidas através da psicoterapia acolhedora e profissional.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#hero" className="hover:text-accent transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-accent transition-colors">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Serviços
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-semibold mb-4">Serviços</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Terapia Cognitivo-Comportamental
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Terapia de Casal
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Atendimento Online
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold mb-4">Contato</h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/5519993798148?text=Ol%C3%A1!%20Quero%20saber%20mais%20sobre%20a%20terapia"
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              >
                <Phone size={16} />
                (19) 99379-8148
              </a>
              <a
                href="mailto:contato@kellyrosapsi.com"
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              >
                <Mail size={16} />
                contato@kellyrosapsi.com
              </a>
              <a
                href="https://instagram.com/psi.kellyrosaa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm hover:text-accent transition-colors"
              >
                <Instagram size={16} />
                @psi.kellyrosaa
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>
            Copyright &copy; {currentYear} Kelly Rosa. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-accent transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Termos de Serviço
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
