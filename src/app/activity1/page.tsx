export default function Page() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-8 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full"></div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">Tidal Power Plant</h1>
        </div>
        <p className="text-lg text-[var(--secondary)] max-w-3xl">
          Harnessing the predictable power of ocean tides through engineered barrage systems and turbine technology.
        </p>
      </div>

      {/* Enhanced SVG Diagram */}
      <div className="bg-[var(--surface)] rounded-3xl border border-[var(--border)] p-8 shadow-sm hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
        <h2 className="text-xl font-semibold text-[var(--foreground)] mb-6 text-center">System Architecture</h2>
        <svg viewBox="0 0 1100 380" className="w-full h-auto">
          <defs>
            {/* Enhanced Arrow Markers */}
            <marker id="arrow" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M 2 2 L 10 6 L 2 10 L 4 6 Z" fill="var(--accent)" stroke="none" />
            </marker>
            {/* Gradient Definitions */}
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
            <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          
          {/* Main Flow */}
          <g>
            {/* Tidal Basin */}
            <rect x="60" y="80" width="160" height="90" rx="16" fill="url(#blueGrad)" stroke="none" />
            <text x="140" y="115" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Tidal Basin</text>
            <text x="140" y="135" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">Barrage System</text>
            <text x="140" y="150" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Water Storage</text>
            
            {/* Flow Arrow 1 */}
            <line x1="220" y1="125" x2="280" y2="125" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="250" y="115" textAnchor="middle" fontSize="11" fontWeight="500" fill="var(--accent)">Water Flow</text>
            <text x="250" y="140" textAnchor="middle" fontSize="9" fill="var(--secondary)">Hydraulic Head</text>
            
            {/* Turbine & Generator */}
            <rect x="280" y="80" width="160" height="90" rx="16" fill="url(#greenGrad)" stroke="none" />
            <text x="360" y="110" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Turbine</text>
            <text x="360" y="130" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">&</text>
            <text x="360" y="145" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">Generator</text>
            <text x="360" y="160" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Low-head Axial</text>
            
            {/* Flow Arrow 2 */}
            <line x1="440" y1="125" x2="500" y2="125" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="470" y="115" textAnchor="middle" fontSize="11" fontWeight="500" fill="var(--accent)">AC Power</text>
            <text x="470" y="140" textAnchor="middle" fontSize="9" fill="var(--secondary)">3-Phase</text>
            
            {/* Power Conditioning */}
            <rect x="500" y="80" width="160" height="90" rx="16" fill="url(#orangeGrad)" stroke="none" />
            <text x="580" y="110" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Power</text>
            <text x="580" y="128" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">Conditioning</text>
            <text x="580" y="145" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">&amp; Control</text>
            <text x="580" y="160" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Transformer</text>
            
            {/* Flow Arrow 3 */}
            <line x1="660" y1="125" x2="730" y2="125" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="695" y="115" textAnchor="middle" fontSize="11" fontWeight="500" fill="var(--accent)">Clean Power</text>
            <text x="695" y="140" textAnchor="middle" fontSize="9" fill="var(--secondary)">Grid Ready</text>
            
            {/* Grid Connection */}
            <rect x="730" y="100" width="120" height="50" rx="12" fill="url(#redGrad)" stroke="none" />
            <text x="790" y="130" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Grid</text>
            <text x="790" y="143" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Distribution</text>
            
            {/* Control System */}
            <line x1="140" y1="170" x2="140" y2="220" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="160" y="195" fontSize="10" fill="var(--secondary)">Control Signal</text>
            
            <rect x="70" y="220" width="140" height="70" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
            <text x="140" y="245" textAnchor="middle" fontSize="14" fontWeight="500" fill="var(--foreground)">Sluice Gates</text>
            <text x="140" y="260" textAnchor="middle" fontSize="12" fill="var(--secondary)">&amp;</text>
            <text x="140" y="275" textAnchor="middle" fontSize="12" fill="var(--secondary)">Flow Control</text>
            
            {/* Tidal Cycle Indicator */}
            <rect x="870" y="80" width="160" height="90" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
            <text x="950" y="110" textAnchor="middle" fontSize="14" fontWeight="500" fill="var(--foreground)">Tidal Cycles</text>
            <text x="950" y="130" textAnchor="middle" fontSize="11" fill="var(--secondary)">Predictable</text>
            <text x="950" y="145" textAnchor="middle" fontSize="11" fill="var(--secondary)">12.5 hour cycles</text>
            <text x="950" y="160" textAnchor="middle" fontSize="11" fill="var(--secondary)">Renewable Energy</text>
          </g>
        </svg>
      </div>
      {/* Technical Details */}
      <div className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Energy Source */}
          <div className="space-y-4 group hover:bg-[var(--surface)]/50 p-6 rounded-2xl transition-all duration-300 hover:shadow-sm">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full transition-all duration-300 group-hover:scale-150 group-hover:shadow-lg group-hover:shadow-blue-500/50"></div>
              <span>Energy Source</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              Tidal energy harnesses the predictable power of ocean tides, generated by gravitational forces from the moon and sun. 
              A tidal barrage creates a dam across estuaries, storing water during high tide in a reservoir. As tides recede, 
              the stored water flows through turbines, creating a hydraulic head that drives electricity generation. This renewable 
              source offers exceptional predictability with 12.5-hour tidal cycles, making it ideal for grid planning and energy forecasting.
            </p>
          </div>
          
          {/* Conversion Process */}
          <div className="space-y-4 group hover:bg-[var(--surface)]/50 p-6 rounded-2xl transition-all duration-300 hover:shadow-sm">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full transition-all duration-300 group-hover:scale-150 group-hover:shadow-lg group-hover:shadow-green-500/50"></div>
              <span>Conversion Process</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              The hydraulic head drives specialized low-head axial or bulb turbines optimized for tidal conditions, 
              directly coupled to synchronous generators. Generated AC electricity passes through switchgear, transformers, 
              and power conditioning systems for voltage regulation and grid synchronization. Automated sluice gates provide 
              precise flow control, balancing energy production with environmental protection through fish-friendly passage systems 
              and sediment management protocols.
            </p>
          </div>
          
          {/* Output & Utilization */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span>Output & Utilization</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              The plant exports electricity to local distribution networks serving coastal communities. Output is predictable 
              through tidal cycles, with scheduling and limited storage improving demand matching.
            </p>
          </div>
          
          {/* Real-world Relevance */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Real-world Relevance</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              Tidal barrages offer long lifetimes and forecastable generation well-suited to coastal communities. 
              Modern fish-friendly turbines and adaptive gate control reduce environmental impact.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
