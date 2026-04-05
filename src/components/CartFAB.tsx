import { ShoppingCart } from 'lucide-react';
import { motion } from 'motion/react';

export default function CartFAB() {
  return (
    <motion.button 
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed right-6 bottom-32 w-16 h-16 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center z-40"
    >
      <ShoppingCart className="w-7 h-7" />
      <div className="absolute -top-1 -right-1 bg-secondary text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-bg-warm">
        2
      </div>
    </motion.button>
  );
}
