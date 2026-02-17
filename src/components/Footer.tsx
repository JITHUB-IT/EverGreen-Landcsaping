import { Leaf, Facebook, Instagram, Twitter, Mail, Star, Eye, TrendingUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const stats = [
    {
      icon: Eye,
      value: '15.2K',
      label: 'Monthly Visits',
      color: 'bg-blue-600',
    },
    {
      icon: Star,
      value: '4.9',
      label: 'Average Rating',
      color: 'bg-yellow-600',
    },
    {
      icon: TrendingUp,
      value: '98%',
      label: 'Client Satisfaction',
      color: 'bg-green-600',
    },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 border-b border-gray-800">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Our Performance</h3>
            <p className="text-gray-400">Trusted by thousands of satisfied customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-gray-800 rounded-lg p-8 text-center hover:bg-gray-700 transition-colors">
                  <div className={`${stat.color} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-green-600 p-2 rounded-full">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">Evergreen</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Creating beautiful landscapes that enhance your property and lifestyle since 2009.
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="text-gray-400 hover:text-green-400 transition-colors">Services</a></li>
                <li><a href="#gallery" className="text-gray-400 hover:text-green-400 transition-colors">Gallery</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-green-400 transition-colors">About Us</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-green-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Services</h4>
              <ul className="space-y-2">
                <li className="text-gray-400">Landscape Design</li>
                <li className="text-gray-400">Garden Installation</li>
                <li className="text-gray-400">Lawn Maintenance</li>
                <li className="text-gray-400">Hardscaping</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Connect With Us</h4>
              <div className="flex gap-4 mb-4">
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="mailto:info@evergreenlandscaping.com" className="bg-gray-800 p-2 rounded-full hover:bg-green-600 transition-colors">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
              <p className="text-gray-400 text-sm">
                Licensed & Insured<br />
                Professional Landscaping Services
              </p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {currentYear} Evergreen Landscaping. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
