import { TreeDeciduous, Sprout, Droplets, Scissors, Fence, Sun } from 'lucide-react';

const services = [
  {
    icon: TreeDeciduous,
    title: 'Landscape Design',
    description: 'Custom landscape designs tailored to your property, style, and budget. We create outdoor spaces that enhance your home\'s beauty and value.',
  },
  {
    icon: Sprout,
    title: 'Garden Installation',
    description: 'Professional planting of trees, shrubs, flowers, and ground cover. We select plants that thrive in your climate and soil conditions.',
  },
  {
    icon: Droplets,
    title: 'Irrigation Systems',
    description: 'Efficient sprinkler and drip irrigation systems designed to keep your landscape healthy while conserving water and reducing costs.',
  },
  {
    icon: Scissors,
    title: 'Lawn Maintenance',
    description: 'Regular mowing, edging, fertilization, and weed control to keep your lawn looking pristine throughout every season.',
  },
  {
    icon: Fence,
    title: 'Hardscaping',
    description: 'Beautiful patios, walkways, retaining walls, and outdoor living spaces using quality stone, pavers, and materials.',
  },
  {
    icon: Sun,
    title: 'Seasonal Services',
    description: 'Spring cleanups, fall leaf removal, mulching, and winterization services to maintain your landscape year-round.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive landscaping solutions to create and maintain your perfect outdoor oasis
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className="bg-green-100 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
