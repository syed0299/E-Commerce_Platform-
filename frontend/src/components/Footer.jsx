import { Link } from 'react-router-dom';
import { FiTwitter, FiInstagram, FiGithub, FiMail, FiArrowRight } from 'react-icons/fi';
import { TbPackage } from 'react-icons/tb';

const footerLinks = {
  Shop: [
    { label: 'All Products', to: '/products' },
    { label: 'New Arrivals', to: '/products?sort=new' },
    { label: 'Best Sellers', to: '/products?sort=popular' },
  ],
  Account: [
    { label: 'My Dashboard', to: '/dashboard' },
    { label: 'My Orders', to: '/orders' },
    { label: 'Cart', to: '/cart' },
  ],
  Company: [
    { label: 'About Nexus', to: '#' },
    { label: 'Privacy Policy', to: '#' },
    { label: 'Terms of Service', to: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/60 bg-slate-950 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/30">
                <TbPackage className="w-5 h-5 text-white" />
              </div>
              <span className="font-extrabold text-xl text-white">Nexus<span className="text-brand-400">Store</span></span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-xs">
              Premium products for modern living. Curated with care, delivered with speed.
            </p>

            {/* Newsletter */}
            <div className="flex gap-2">
              <div className="relative flex-1">
                <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500/60 transition-colors"
                />
              </div>
              <button className="btn-primary py-2.5 px-4 rounded-xl text-sm shrink-0">
                <FiArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map(link => (
                  <li key={link.label}>
                    <Link to={link.to} className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="gradient-divider mt-12 mb-8" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">© 2026 Nexus Store. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[
              { icon: FiTwitter, href: '#' },
              { icon: FiInstagram, href: '#' },
              { icon: FiGithub, href: '#' },
            ].map(({ icon: Icon, href }, i) => (
              <a key={i} href={href} className="p-2 rounded-xl text-slate-600 hover:text-white hover:bg-slate-800 transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
