import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Residential Client',
    text: 'Evergreen Landscaping completely transformed our backyard into a beautiful oasis. Their attention to detail and professionalism exceeded our expectations. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    location: 'Commercial Property Manager',
    text: 'We\'ve been using their maintenance services for three years now. Always reliable, professional, and the grounds look immaculate. Best decision we made for our property.',
    rating: 5,
  },
  {
    name: 'Emily Rodriguez',
    location: 'Homeowner',
    text: 'From design to installation, the team was amazing. They listened to our ideas and created something even better than we imagined. Our home value increased significantly!',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-green-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-green-100">
            Don't just take our word for it
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="border-t pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
