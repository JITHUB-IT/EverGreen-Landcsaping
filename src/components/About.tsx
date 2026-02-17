import { Award, Users, Clock, CheckCircle } from 'lucide-react';

const stats = [
  { icon: Award, value: '15+', label: 'Years Experience' },
  { icon: Users, value: '500+', label: 'Happy Clients' },
  { icon: Clock, value: '24/7', label: 'Support Available' },
  { icon: CheckCircle, value: '1000+', label: 'Projects Completed' },
];

const values = [
  'Premium quality materials and workmanship',
  'Experienced and certified professionals',
  'Eco-friendly and sustainable practices',
  'Customized solutions for every budget',
  'Comprehensive warranty on all work',
  'Transparent pricing with no hidden fees',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Creating Beautiful Landscapes Since 2009
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Evergreen Landscaping, we're passionate about transforming outdoor spaces into stunning environments that enhance your property and lifestyle. Our team of experienced professionals brings creativity, expertise, and attention to detail to every project.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From initial design consultation to final installation and ongoing maintenance, we're committed to exceeding your expectations and delivering results that last for years to come.
            </p>

            <div className="space-y-3 mb-8">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/2132227/pexels-photo-2132227.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Professional landscaping team"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl">
              <p className="text-green-600 font-semibold mb-1">Trusted by</p>
              <p className="text-3xl font-bold text-gray-900">500+ Clients</p>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-24">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 text-center shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-green-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
