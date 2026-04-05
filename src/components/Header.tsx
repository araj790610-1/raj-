import { MapPin } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-bg-warm/80 backdrop-blur-md flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="bg-primary-light/20 p-2 rounded-full">
          <MapPin className="w-5 h-5 text-primary" />
        </div>
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-wider font-bold text-primary/60 leading-none">Delivering to</span>
          <span className="font-headline font-bold text-lg text-primary">Telco Colony, Jamshedpur</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-light p-0.5">
          <img 
            alt="User Profile" 
            className="w-full h-full object-cover rounded-full" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC5RdDdBs2zM_7XNngB-q33ltRFheNsqZzxIymFOWHGhmzbgL_62tGA9E7yl154EIvF_pT0RlljuONAb7i9kIkL0RToeNK37gNBlSpI3azL1l3VHLwxMSZhrY7NjbhGO3wfsofar1XvHktDrGIVRvMD7kZJ5l5-H5r3KwuWAZSbnIJbmd6qMpTbQI-OcXfYAuslQh1YV0TH23lfD_LqGHBaNW2CGcGsPkFJ64uXQ4_1_1PKDXPg4FsmtUh2e77n0PxbmOwgebafyr1g"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </header>
  );
}
