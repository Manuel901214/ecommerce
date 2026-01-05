import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="flex flex-col items-start">
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-white rounded-lg p-1.5">
                <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
                  <circle cx="20" cy="20" r="18" fill="#FF6B35"/>
                  <path d="M15 18 L18 15 L21 18 M25 18 L28 15 L31 18" stroke="#000" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M15 25 Q20 30 25 25" stroke="#000" strokeWidth="2" strokeLinecap="round" fill="none"/>
                  <circle cx="18" cy="20" r="1.5" fill="#000"/>
                  <circle cx="28" cy="20" r="1.5" fill="#000"/>
                </svg>
              </div>
              <span className="text-xl font-bold">KEMIK</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Compra fácil, rápido y seguro. Paga en cuotas y aprovecha promociones.
            </p>
          </div>

          {/* Acerca de Kemik */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Acerca de Kemik</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/acerca-de" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Quiénes somos
                </Link>
              </li>
              <li>
                <Link to="/politicas-de-privacidad" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Políticas de privacidad
                </Link>
              </li>
              <li>
                <Link to="/politicas-de-garantia" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Políticas de garantía
                </Link>
              </li>
              <li>
                <Link to="/empleos" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Empleos
                </Link>
              </li>
              <li>
                <Link to="/b2b" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Ventas a empresas
                </Link>
              </li>
            </ul>
          </div>

          {/* Ayuda */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ayuda</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/preguntas-frecuentes" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Preguntas frecuentes
                </Link>
              </li>
              <li>
                <Link to="/como-comprar" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Cómo comprar en Kemik
                </Link>
              </li>
              <li>
                <Link to="/vende-con-nosotros" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Cómo vender en Kemik
                </Link>
              </li>
              <li>
                <Link to="/puntos" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Cómo ganar puntos Kemik
                </Link>
              </li>
              <li>
                <Link to="/envios" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Envíos a todo Guatemala
                </Link>
              </li>
              <li>
                <Link to="/my-account/orders" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Mis pedidos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contacto</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://wa.me/50230084094"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Escríbenos en WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="mailto:sac@kemik.gt"
                  className="text-gray-400 hover:text-white transition-colors text-sm"
                >
                  Envíanos un email
                </a>
              </li>
              <li>
                <Link to="/ubicaciones" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Ubicaciones y horarios
                </Link>
              </li>
              <li>
                <a href="tel:+50223005678" className="text-gray-400 hover:text-white transition-colors text-sm">
                  +502 2300-5678
                </a>
              </li>
            </ul>

            {/* Social Media */}
            <div className="mt-6">
              <div className="flex space-x-4">
                <a
                  href="https://www.instagram.com/kemik_com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Instagram className="h-6 w-6" />
                </a>
                <a
                  href="https://www.facebook.com/kemik.gt/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Facebook className="h-6 w-6" />
                </a>
                <a
                  href="https://twitter.com/kemikgt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Twitter className="h-6 w-6" />
                </a>
                <a
                  href="https://www.youtube.com/channel/UCzQBJ8JXYFuXwaQl6SuoWgA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Youtube className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* App Downloads */}
            <div className="mt-6">
              <p className="text-sm text-gray-400 mb-2">Descarga nuestra app:</p>
              <div className="flex flex-col space-y-2">
                <a
                  href="https://play.google.com/store/apps/details?id=gt.kemik.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src="https://www.kemik.gt/svg/store-googleplay.svg"
                    alt="Google Play"
                    className="h-10"
                  />
                </a>
                <a
                  href="https://apps.apple.com/app/apple-store/id1613578365"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <img
                    src="https://www.kemik.gt/svg/store-appstore.svg"
                    alt="App Store"
                    className="h-10"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2025 Kemik Guatemala. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;