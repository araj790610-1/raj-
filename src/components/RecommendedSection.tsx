import { Star, Bike, Clock, Tag } from 'lucide-react';
import { motion } from 'motion/react';

const recommendations = [
  {
    name: 'Purbi Biryani House',
    rating: '4.5',
    tags: 'Biryani, Mughlai • ₹400 for two',
    delivery: 'Free Delivery',
    time: '22 mins',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwGIfP6nYP3sbvcqGZUWn00-4qu0QMFZ9pn6k34wGIEw1KDS9sXeYKJ_S5h9e6DmhnU0wobHSYWosHXK75hEUWRcT-7WoeZOT0gDSa-IkEg3kyc0yltWj-hhufEarcFetuO_Y5b-Qw-G6zP-VOOCV1W04bj95hEz9KJO1YG1YlUDEmNLeOgaFAQWNauU7YlewnsOw--ncMRZLvrjRrb-KBcDwNycc5HIocoB_p-PKLUUEY-UGTS5WtkXKmQ_TcPipzQTGfuiy2j5cP'
  },
  {
    name: 'The Wok Station',
    rating: '4.2',
    tags: 'Chinese, Asian • ₹300 for two',
    offer: '50% OFF',
    time: '30 mins',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB66Ou-EOPNhyvTJc9nDGBANl-PzFZ2ZzU6vmb4haNZfMDGqjB-3XBOFXwWCzdyu5siZeDepeX7Jqtqeb-HoClWTUxfJelBOg_nx9CZLK1R8czU_MXa_A7QLr30MU7Fao3vy9-8ao0gVSh768UoKmY7rwf4ZSydQzpDCB94OqQwDw6BzWnuuQhbzYt3Cnd9mQ9rr0NUZm_D6l1bzdrqC21HZZV8gErn0ZW11f_BQ4Ti5_9RifJ3tTgulQkbQnOF1dIhHjLFzl7iHlAT'
  }
];

export default function RecommendedSection() {
  return (
    <section className="mt-12 px-6 pb-12">
      <h2 className="font-headline font-bold text-xl text-primary mb-6">Recommended for You</h2>
      <div className="space-y-6">
        {recommendations.map((item, idx) => (
          <motion.div 
            key={idx}
            whileHover={{ scale: 1.02 }}
            className="flex gap-4 bg-white p-4 rounded-3xl shadow-sm border border-primary/5 cursor-pointer"
          >
            <div className="w-28 h-28 rounded-2xl overflow-hidden flex-shrink-0">
              <img 
                className="w-full h-full object-cover" 
                src={item.img} 
                alt={item.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col justify-between py-1 flex-grow">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="font-headline font-bold text-primary">{item.name}</h3>
                  <div className="bg-secondary-light/30 px-2 py-0.5 rounded-lg flex items-center gap-1">
                    <Star className="w-3 h-3 fill-secondary text-secondary" />
                    <span className="text-[10px] font-extrabold text-secondary">{item.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-primary/60 font-medium mt-1">{item.tags}</p>
              </div>
              <div className="flex items-center gap-4">
                {item.delivery ? (
                  <div className="flex items-center gap-1">
                    <Bike className="w-3 h-3 text-primary-light" />
                    <span className="text-[10px] font-bold text-primary">{item.delivery}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-secondary">
                    <Tag className="w-3 h-3" />
                    <span className="text-[10px] font-bold">{item.offer}</span>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3 text-primary/40" />
                  <span className="text-[10px] font-bold text-primary">{item.time}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
