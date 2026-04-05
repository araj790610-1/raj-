import { Search } from 'lucide-react';

export default function SearchBar() {
  return (
    <section className="mt-8 px-6">
      <h1 className="font-headline font-extrabold text-4xl text-primary leading-tight tracking-tight mb-6">
        What are we <br/><span className="text-primary-light italic">cooking</span> today?
      </h1>
      <div className="relative group transition-all duration-300">
        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-primary/40" />
        </div>
        <input 
          className="w-full h-16 pl-14 pr-6 bg-surface border-none rounded-2xl font-body text-primary focus:ring-2 focus:ring-primary-light transition-all placeholder:text-primary/30" 
          placeholder="Search for Purbi Biryani or Mutton Handi..." 
          type="text"
        />
      </div>
    </section>
  );
}
