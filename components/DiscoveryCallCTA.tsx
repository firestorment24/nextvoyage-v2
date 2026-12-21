'use client';

import Link from 'next/link';  
import { usePathname } from 'next/navigation';

const HIDDEN_ON = ['/celebrating-her', '/inquiry'];

export default function DiscoveryCallCTA() {  
const pathname = usePathname();

if (pathname && (HIDDEN_ON.includes(pathname) || pathname.startsWith('/internal/'))) return null;

return (  
<div className="nv-discovery-float fixed bottom-16 right-4 z-50 sm:bottom-8 sm:right-8">  
<Link  
href="https://cal.com/nexvoyagecollective/discovery-call"  
target="_blank"  
rel="noopener noreferrer"  
className="group relative flex items-center gap-3 bg-[#C8A96E] text-[#0A0A0A]  
px-4 py-3 sm:pl-5 sm:pr-7 sm:py-3.5 rounded-full font-medium text-xs sm:text-sm tracking-[0.1em] sm:tracking-[0.15em] uppercase  
shadow-[0_4px_20px_rgba(200,169,110,0.3)]  
hover:shadow-[0_6px_30px_rgba(200,169,110,0.5)]  
hover:bg-[#D4B87A] hover:scale-[1.02]  
active:scale-[0.98]  
transition-all duration-300 ease-out"  
>  
<span className="w-2 h-2 bg-[#0A0A0A] rounded-full group-hover:animate-pulse" />  
Schedule a Discovery Call  
</Link>  
</div>  
);  
}  
