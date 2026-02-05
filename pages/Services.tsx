import React from 'react';

const ServiceCard: React.FC<{
  title: string;
  description: string;
  icon: string;
  number: string;
  delay: string;
  colorClass: string;
  hoverColorClass: string;
}> = ({ title, description, icon, number, delay, colorClass, hoverColorClass }) => (
  <div className="glass-panel p-10 rounded-3xl flex flex-col items-start relative group overflow-hidden transition-all duration-500 hover:translate-y-[-5px]">
    {/* Hover Gradient */}
    <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
    
    {/* Floating Sphere Icon */}
    <div className="w-20 h-20 mb-8 rounded-full metallic-sphere flex items-center justify-center animate-float z-10" style={{ animationDelay: delay }}>
        <span className="material-symbols-outlined text-3xl text-gray-800 z-10 opacity-70">{icon}</span>
    </div>
    
    <h3 className={`text-4xl font-bold text-white/90 mb-4 tracking-tight ${hoverColorClass} transition-colors z-10`}>{title}</h3>
    <p className="text-white/60 mb-8 leading-relaxed z-10">
        {description}
    </p>
    
    <div className="mt-auto pt-6 border-t border-white/10 w-full flex justify-between items-center z-10">
        <span className="text-xs font-bold text-white/40 tracking-widest uppercase">{number} Service</span>
        <button className={`w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all ${hoverColorClass.replace('group-hover:text', 'group-hover:border')} group-hover:bg-transparent`}>
            <span className="material-symbols-outlined text-lg">arrow_outward</span>
        </button>
    </div>
  </div>
);

const Services: React.FC = () => {
  return (
    <div className="relative w-full mesh-bg-services min-h-screen overflow-hidden py-24 px-4 sm:px-10">
        {/* Noise Overlay */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.07] z-0" 
             style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDpIdHu_wgo1PFbQgZH2ELVbicTHWxFbGEwj5SiQn8RbUUzlePpqO3cu2kJnA8GHvLO6rQiBcQvru_nCnKGhYD3NHLC4gCzcFyAXzoBKZfD2bN2D306ggFhSzdsMsWkhHBkqMzCG4WLrNjDi9IO52-IMoHWNPmq9TC0w1fUcrOrRpUIL8gLsHmA26zSQwVmbhUUPsFfE3I0RRgxND1qlrSVHs-nRqAT0-scEd1KzuLh_1UQJi-gWKKXitbCne7iONKNTOkN1nvnim8')"}}>
        </div>

        <div className="relative z-10 text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
                <span className="text-xs font-bold uppercase tracking-widest text-white/70">Our Expertise</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50 drop-shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                Futuristic Services
            </h1>
            <p className="text-lg text-white/60 leading-relaxed max-w-xl mx-auto">
                Elevating digital experiences through cutting-edge design, immersive motion, and strategic innovation tailored for the next web era.
            </p>
        </div>

        {/* Abstract Floating BG SVG */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full h-[600px] pointer-events-none opacity-40 mix-blend-screen">
             <svg className="w-full h-full" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="sw-gradient" x1="0" x2="1" y1="1" y2="0">
                        <stop offset="0%" stopColor="rgba(217, 70, 239, 0.2)"></stop>
                        <stop offset="100%" stopColor="rgba(59, 130, 246, 0.2)"></stop>
                    </linearGradient>
                </defs>
                <path d="M22.4,-33.2C28.6,-28.3,32.7,-20.5,35.6,-12.3C38.5,-4.1,40.2,4.6,38.1,12.5C36,20.4,30.1,27.5,23.1,32.3C16.1,37.1,8,39.6,0.3,39.1C-7.4,38.6,-14.8,35.1,-21.8,30.3C-28.8,25.5,-35.4,19.4,-38.3,11.8C-41.2,4.2,-40.4,-4.9,-36.4,-12.4C-32.4,-19.9,-25.2,-25.8,-17.9,-30.1C-10.6,-34.4,-3.2,-37.1,2.8,-41.5L8.3,-45.9" fill="url(#sw-gradient)" transform="translate(500 500) scale(12)" className="animate-pulse-slow"></path>
            </svg>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1280px] mx-auto w-full relative z-10">
            <ServiceCard 
                title="UI/UX Design"
                description="Crafting intuitive interfaces with glassmorphic aesthetics that blur the line between reality and digital interaction."
                icon="design_services"
                number="01"
                delay="0s"
                colorClass="from-pink-500/10 to-transparent"
                hoverColorClass="group-hover:text-primary"
            />
            <ServiceCard 
                title="3D Motion"
                description="Bringing static concepts to life with fluid motion graphics and photorealistic 3D rendering for maximum impact."
                icon="3d_rotation"
                number="02"
                delay="1.5s"
                colorClass="from-blue-500/10 to-transparent"
                hoverColorClass="group-hover:text-blue-400"
            />
            <ServiceCard 
                title="Brand Strategy"
                description="Defining the voice of tomorrow. We build resilient brand identities that resonate in a crowded digital landscape."
                icon="lightbulb"
                number="03"
                delay="3s"
                colorClass="from-purple-500/10 to-transparent"
                hoverColorClass="group-hover:text-purple-400"
            />
        </div>
    </div>
  );
};

export default Services;