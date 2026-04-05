import { Star, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function FeaturedSection() {
  return (
    <section className="mt-12 px-6">
      <h2 className="font-headline font-bold text-xl text-primary mb-6">Featured This Week</h2>
      <div className="grid grid-cols-2 gap-4">
        {/* Large Card */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="col-span-2 relative h-56 rounded-3xl overflow-hidden group shadow-lg cursor-pointer"
        >
          <img 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIR07rRzU6M7OAUek8tP8NTBUSjsUvOGqxZVh0yBcO5vaJbiuNV3PqUFHLTBz0HbZT7NtK68TavcDz4HhtGMDXihSJH8PhHCYSkXOQ7KlppOvvLk5_3N37U_xF-K-Idvz_36SQmO-Exm0lI0FGE5QwV129LTal6v7YQeriZwW57vheuZnn92UwPK1AxNzaIEHr4c4EsVb6UcWJf8tZjc4hlZrJnTR2OjCZ-fEMTu7m5d99Q8MFucEceYHDgksUUj3LXuMmp768FN97" 
            alt="Mani's Grand Kitchen"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-6">
            <span className="bg-secondary text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase mb-2 inline-block">Best Seller</span>
            <h3 className="text-white font-headline font-bold text-2xl">Mani's Grand Kitchen</h3>
            <p className="text-white/80 text-sm font-body">Authentic Flavors of Jamshedpur</p>
          </div>
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1">
            <Star className="w-3 h-3 text-primary-light fill-primary-light" />
            <span className="text-xs font-bold text-primary">4.8</span>
          </div>
        </motion.div>

        {/* Small Cards */}
        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-white rounded-3xl p-4 shadow-sm border border-primary/5 cursor-pointer"
        >
          <div className="h-32 rounded-2xl overflow-hidden mb-3">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQSUfuqPhwFSczD6MNGWmiEUTUjc_viCpbWsKv8s3mD4Eg0ID50mtkKfyq_TabqlSHwAGC8K3s88E8rDbDkFKi2qh1iKw5Ox-bY1_8GDvclwLImJ7ThbC9Is91SWm_mop3eni2_1PlNQIZL3Hp9jjTXam_uGLvlS54obiWrqi_523VHRZndDfZSXumYQ92mBQAFb11IWaWvJbIBcIC4mVSIClzm7er-EAd93TwgcjyTNDrnklNXRVQtg2zjWPAPRbbfbxPYbk1D12X" 
              alt="Telco Chaat Corner"
              referrerPolicy="no-referrer"
            />
          </div>
          <h4 className="font-bold text-sm text-primary line-clamp-1">Telco Chaat Corner</h4>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[10px] font-medium text-primary/60 flex items-center gap-1">
              <Clock className="w-3 h-3" /> 15-20 min
            </span>
          </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -4 }}
          className="bg-white rounded-3xl p-4 shadow-sm border border-primary/5 cursor-pointer"
        >
          <div className="h-32 rounded-2xl overflow-hidden mb-3">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgwvnKt7mADyUjTHhfCnQF3b-awxISte_384qwfmqlXtIQxFkjdrnf1TlOXEyrxH-ACAUeiky-HzVfBxq663XCfKjcXnNZDo5L4RmJa7Vy843NjnhFkmySu9JfukAQMWr9aPOtv18r7eBUJeo9OSGqFncRySriuqmtfDI_xku4hLO6mwkOcekxS1lM0HX3HTdY9bBImt_jA0NEXop-XmFG4hUcuvrzX18GYcD7q_iD5D1CJjjAMAF3ZUDAr8cyfqIgkJA8r2kzSZ5a" 
              alt="Plaza Pizzeria"
              referrerPolicy="no-referrer"
            />
          </div>
          <h4 className="font-bold text-sm text-primary line-clamp-1">Plaza Pizzeria</h4>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-[10px] font-medium text-primary/60 flex items-center gap-1">
              <Clock className="w-3 h-3" /> 25-30 min
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
