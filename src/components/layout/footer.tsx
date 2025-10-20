import { Link } from "react-router-dom"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-[#BF092F]/10 to-gray-900 text-white border-t border-[#BF092F]/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#BF092F] to-red-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#BF092F] to-red-600 bg-clip-text text-transparent">
                FOTOL JAY
              </span>
            </div>
            <p className="text-gray-200 text-sm leading-relaxed">
              La plateforme de confiance pour l'achat et la vente de produits d'occasion vérifiés par photo.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                 className="p-2 bg-[#BF092F]/20 rounded-full hover:bg-[#BF092F]/40 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                 className="p-2 bg-[#BF092F]/20 rounded-full hover:bg-[#BF092F]/40 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                 className="p-2 bg-[#BF092F]/20 rounded-full hover:bg-[#BF092F]/40 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Liens rapides</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/home" className="text-gray-200 hover:text-[#BF092F] transition-colors text-sm">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/products/add" className="text-gray-200 hover:text-[#BF092F] transition-colors text-sm">
                  Vendre un produit
                </Link>
              </li>
              <li>
                <Link to="/products/my" className="text-gray-200 hover:text-[#BF092F] transition-colors text-sm">
                  Mes produits
                </Link>
              </li>
              <li>
                <Link to="/notifications" className="text-gray-200 hover:text-[#BF092F] transition-colors text-sm">
                  Notifications
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Catégories</h3>
            <ul className="space-y-2">
              <li>
                <span className="text-gray-200 text-sm">Électronique</span>
              </li>
              <li>
                <span className="text-gray-200 text-sm">Meubles</span>
              </li>
              <li>
                <span className="text-gray-200 text-sm">Vêtements</span>
              </li>
              <li>
                <span className="text-gray-200 text-sm">Sports & Loisirs</span>
              </li>
              <li>
                <span className="text-gray-200 text-sm">Maison & Jardin</span>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#BF092F]/20 rounded-full">
                  <Mail className="h-4 w-4 text-[#BF092F]" />
                </div>
                <span className="text-gray-200 text-sm">contact@fotoljay.com</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#BF092F]/20 rounded-full">
                  <Phone className="h-4 w-4 text-[#BF092F]" />
                </div>
                <span className="text-gray-200 text-sm">+221 77 123 45 67</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#BF092F]/20 rounded-full">
                  <MapPin className="h-4 w-4 text-[#BF092F]" />
                </div>
                <span className="text-gray-200 text-sm">Dakar, Sénégal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-300 text-sm">
              © 2024 FOTOL JAY. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              <Link to="/privacy" className="text-gray-300 hover:text-[#BF092F] transition-colors text-sm">
                Politique de confidentialité
              </Link>
              <Link to="/terms" className="text-gray-300 hover:text-[#BF092F] transition-colors text-sm">
                Conditions d'utilisation
              </Link>
              <Link to="/help" className="text-gray-300 hover:text-[#BF092F] transition-colors text-sm">
                Aide
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}