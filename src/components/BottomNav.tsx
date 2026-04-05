import { Home, Search, ReceiptText, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-8 pt-3 bg-bg-warm/80 backdrop-blur-xl z-50 rounded-t-3xl shadow-[0_-8px_24px_rgba(139,75,0,0.08)]">
      <motion.a 
        whileTap={{ scale: 0.9 }}
        href="#" 
        className="flex flex-col items-center justify-center bg-surface text-primary rounded-2xl px-5 py-2"
      >
        <Home className="w-5 h-5 fill-primary" />
        <span className="font-body font-medium text-[10px] mt-1">Home</span>
      </motion.a>
      
      <motion.a 
        whileTap={{ scale: 0.9 }}
        href="#" 
        className="flex flex-col items-center justify-center text-primary/60 px-5 py-2"
      >
        <Search className="w-5 h-5" />
        <span className="font-body font-medium text-[10px] mt-1">Search</span>
      </motion.a>
      
      <motion.a 
        whileTap={{ scale: 0.9 }}
        href="#" 
        className="flex flex-col items-center justify-center text-primary/60 px-5 py-2"
      >
        <ReceiptText className="w-5 h-5" />
        <span className="font-body font-medium text-[10px] mt-1">Orders</span>
      </motion.a>
      
      <motion.a 
        whileTap={{ scale: 0.9 }}
        href="#" 
        className="flex flex-col items-center justify-center text-primary/60 px-5 py-2"
      >
        <User className="w-5 h-5" />
        <span className="font-body font-medium text-[10px] mt-1">Profile</span>
      </motion.a>
    </nav>
  );
}
