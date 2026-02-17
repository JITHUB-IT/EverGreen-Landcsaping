import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  {
    image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Modern Garden Design',
    category: 'Residential',
  },
  {
    image: 'https://images.pexels.com/photos/1619650/pexels-photo-1619650.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Luxury Backyard Oasis',
    category: 'Residential',
  },
  {
    image: 'https://images.pexels.com/photos/2291599/pexels-photo-2291599.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Commercial Landscape',
    category: 'Commercial',
  },
  {
    image: 'https://images.pexels.com/photos/2883049/pexels-photo-2883049.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Front Yard Transformation',
    category: 'Residential',
  },
  {
    image: 'https://images.pexels.com/photos/1876630/pexels-photo-1876630.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Patio & Hardscape',
    category: 'Hardscaping',
  },
  {
    image: 'https://images.pexels.com/photos/2880507/pexels-photo-2880507.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Garden Pathway',
    category: 'Hardscaping',
  },
];

const beforeAfterProjects = [
  {
    before: 'https://images.pexels.com/photos/1559827/pexels-photo-1559827.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/1105019/pexels-photo-1105019.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Complete Backyard Renovation',
    description: 'Transformed an overgrown yard into a stunning entertainment space with new plantings, lighting, and hardscaping.',
  },
  {
    before: 'https://images.pexels.com/photos/1427541/pexels-photo-1427541.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/1629581/pexels-photo-1629581.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Front Entry Curb Appeal',
    description: 'Enhanced home value with professional landscaping, new shrubs, mulch, and decorative lighting.',
  },
  {
    before: 'https://images.pexels.com/photos/1438761/pexels-photo-1438761.jpeg?auto=compress&cs=tinysrgb&w=800',
    after: 'https://images.pexels.com/photos/2880508/pexels-photo-2880508.jpeg?auto=compress&cs=tinysrgb&w=800',
    title: 'Patio & Garden Design',
    description: 'Created a beautiful outdoor living space with new patio, irrigation system, and seasonal plantings.',
  },
];

function BeforeAfterSlider({ before, after, title, description }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleMouseMove = (e) => {
    const container = e.currentTarget;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg">
      <div
        className="relative h-96 overflow-hidden cursor-col-resize"
        onMouseMove={handleMouseMove}
      >
        <img
          src={before}
          alt="Before"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ width: `${sliderPosition}%` }}
        >
          <img
            src={after}
            alt="After"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ width: `${100 / (sliderPosition / 100)}%` }}
          />
        </div>
        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-full p-2 shadow-lg">
            <ChevronLeft className="w-5 h-5 text-green-600 inline" />
            <ChevronRight className="w-5 h-5 text-green-600 inline" />
          </div>
        </div>
        <div className="absolute top-4 left-4 bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
          BEFORE
        </div>
        <div className="absolute top-4 right-4 bg-green-700 text-white px-3 py-1 rounded-full text-sm font-semibold">
          AFTER
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Work
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of beautiful landscapes and satisfied clients
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer h-80"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm font-semibold text-green-400 mb-2">
                      {project.category}
                    </p>
                    <h3 className="text-2xl font-bold">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="py-24 border-t">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Before & After
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              See the dramatic transformations we've created for our clients
            </p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
            {beforeAfterProjects.map((project, index) => (
              <BeforeAfterSlider
                key={index}
                before={project.before}
                after={project.after}
                title={project.title}
                description={project.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
