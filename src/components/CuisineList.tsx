import { motion } from 'motion/react';

const cuisines = [
  { name: 'North Indian', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC26AAeFApNBzfzjOkLeiQd87prMEPQhxVWRu9moIVj8ax19qDCBwVEmV3-PhebKoXcqesF3GfyZyF4M7Yna5e9h_g6oxBwwFWrvuzoyyaXm73FJoByZOXDi8tvff1cx1LTFqi5f392bANtGEO4soHG980Dwj485mDrLErV4PBS2SoSp4cjD1FVVzXWU8h-z6Kb2OVrblPMWT3iiy1Pw5HZMJDN9m7ze3t_Ul3EqRn3bgxDWZeoLl754iAlaj2csCfjtTIQKIfV-ysq' },
  { name: 'Chinese', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCKDugL53raodmbZPxMzwrE73_sswJBtpYBCCksmiHw7q2pKdInJl4Q9q7-ciwvZP8O2AfKfqLeQXT6JzJxGDTDrhXrWMylUczx_nhceyDbeGOvZ2eAN7c6gTaQOu9ony1szCqumNHfsip9wh1q9CWqLWeK1wAGizU90ZnXHmmt1tg7xjRLPaBFTG4o8RRzgfAPIb1MUXLVFXBt2w-HLhCBlNnmra3-nV1gfp2eBf-WGtAVpq9cf1KeLgWUISOM6tD4uGEw6aK_VzCX' },
  { name: 'Fast Food', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfwNVlS6hRg0ir2xA4HPBoVnvGIn6NjZ_i-0shYSHKdBCNS6A3uoBd3juImn4w7nL4slp1lfyl4WE3tN3gj75IRHZ9Ojdr2vb_wLfoV3ySXnV30snMGePlK0vj5LF5yqMbH549jsWKEazyTud-hmSdZ5Zqa1z1a4XPA-NEMoRWjw0gsL0dWdz-757-0Fc6_6OTuxNQqRaiXEGFR3eWRSG5QT38Jzvxe2rle6Tkc0mE4P489Q1WMATG3Iyqud7HORYThsZx-XA8TRkd' },
  { name: 'South Indian', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiQoMBA2cmqSeQHPcteDOVdwEbDPW0zEB78H-7hmv48Nj4p5bIDwp_Q_DNtv25wjoMvjsgSUc1AdqJGwT7e23tTseDeqNeqG-1U195G-ntq8zMG8AYYbEHeQPpwpztv63BrplJt-DanowfS-9nfrEqvF91AwPkc7ROUamLVaspZ2vscGJIQu1n8IlD2T9syj_0E6q9_umENQxwtoyRBftaFcKeYcDCaGdeOXiaMgm7WtE8aSbSR1p9s4dmj2frFUw5ll7OU-bVuA4G' },
  { name: 'Desserts', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNVoVjch0N0mF3Wwx3M33ngwJmGJJfCEjzCpkMpIuuYwQuwJZa6epfnL6D9m6OA8cFFHrDyRn0C1vWgR0K9iyRMRrg-m9J7fRfj1M6y8GJTQ9JDNpeFzGM02QVf0-2KW6LwottwlLclyl250gadLqcKKJq2X6Ztq-LyTzSy3BCPXXph1M1sgSSMs26YeCL6AqCdNZUSYGwgxFfMNbRaQlP-tstaUMcIfC12CcDrRSMMhflkjliwy0bBO6OtnAeGTFBN-gOtjAd_iVy' },
];

export default function CuisineList() {
  return (
    <section className="mt-10 overflow-hidden">
      <div className="flex items-baseline justify-between px-6 mb-4">
        <h2 className="font-headline font-bold text-xl text-primary">Browse Cuisines</h2>
        <button className="text-sm font-semibold text-primary-light hover:underline">See All</button>
      </div>
      <div className="flex overflow-x-auto gap-6 px-6 hide-scrollbar pb-2">
        {cuisines.map((cuisine, idx) => (
          <motion.div 
            key={idx}
            whileTap={{ scale: 0.95 }}
            className="flex-shrink-0 flex flex-col items-center gap-3 cursor-pointer"
          >
            <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden border border-primary/5">
              <img 
                className="w-full h-full object-cover" 
                src={cuisine.img} 
                alt={cuisine.name}
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-body font-bold text-xs text-primary">{cuisine.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
