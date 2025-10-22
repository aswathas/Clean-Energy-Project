export default function Page() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-8 bg-gradient-to-b from-red-500 to-orange-500 rounded-full"></div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">Geothermal Power Plant</h1>
        </div>
        <p className="text-lg text-[var(--secondary)] max-w-3xl">
          Tapping into Earth's internal heat through deep wells and advanced steam turbine technology for reliable baseload power.
        </p>
      </div>

      {/* Enhanced SVG Diagram */}
      <div className="bg-[var(--surface)] rounded-3xl border border-[var(--border)] p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-[var(--foreground)] mb-6 text-center">Geothermal Energy Conversion</h2>
        <svg viewBox="0 0 1200 480" className="w-full h-auto">
          <defs>
            {/* Enhanced Arrow Markers */}
            <marker id="arrow" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M 2 2 L 10 6 L 2 10 L 4 6 Z" fill="var(--accent)" stroke="none" />
            </marker>
            {/* Gradient Definitions */}
            <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
            <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E40AF" />
            </linearGradient>
            <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="grayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6B7280" />
              <stop offset="100%" stopColor="#4B5563" />
            </linearGradient>
          </defs>
          
          {/* Main Flow */}
          <g>
            {/* Production Well */}
            <rect x="40" y="60" width="160" height="110" rx="16" fill="url(#redGrad)" stroke="none" />
            <text x="120" y="95" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Production</text>
            <text x="120" y="115" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Well</text>
            <text x="120" y="135" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Hot Water/Steam</text>
            <text x="120" y="150" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">150-350°C</text>
            
            {/* Flow Arrow 1 */}
            <line x1="200" y1="115" x2="260" y2="115" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="230" y="105" textAnchor="middle" fontSize="11" fill="var(--secondary)">Geothermal Fluid</text>
            
            {/* Separator */}
            <rect x="260" y="60" width="160" height="110" rx="16" fill="url(#orangeGrad)" stroke="none" />
            <text x="340" y="95" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Steam</text>
            <text x="340" y="115" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Separator</text>
            <text x="340" y="135" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Flash Steam System</text>
            
            {/* Steam to Turbine */}
            <line x1="420" y1="85" x2="480" y2="85" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="450" y="75" textAnchor="middle" fontSize="11" fill="var(--secondary)">High-P Steam</text>
            
            {/* Steam Turbine */}
            <rect x="480" y="40" width="160" height="110" rx="16" fill="url(#blueGrad)" stroke="none" />
            <text x="560" y="85" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Steam Turbine</text>
            <text x="560" y="105" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Multi-stage Expansion</text>
            
            {/* Generator Connection */}
            <line x1="560" y1="150" x2="560" y2="200" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="580" y="175" fontSize="11" fill="var(--secondary)">Mechanical Power</text>
            
            {/* Generator */}
            <rect x="500" y="200" width="140" height="80" rx="12" fill="url(#greenGrad)" stroke="none" />
            <text x="570" y="235" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Generator</text>
            <text x="570" y="255" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Synchronous AC</text>
            
            {/* Exhaust Steam */}
            <line x1="640" y1="95" x2="720" y2="95" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="680" y="85" textAnchor="middle" fontSize="11" fill="var(--secondary)">Exhaust Steam</text>
            
            {/* Condenser */}
            <rect x="720" y="60" width="160" height="90" rx="16" fill="url(#grayGrad)" stroke="none" />
            <text x="800" y="100" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Condenser</text>
            <text x="800" y="120" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Surface Cooling</text>
            
            {/* Cooling Water */}
            <line x1="800" y1="150" x2="800" y2="200" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="820" y="175" fontSize="11" fill="var(--secondary)">Cooling Water</text>
            
            {/* Cooling Tower */}
            <rect x="740" y="200" width="140" height="80" rx="12" fill="url(#blueGrad)" stroke="none" />
            <text x="810" y="235" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Cooling Tower</text>
            <text x="810" y="255" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Evaporative</text>
            
            {/* Electricity Output */}
            <line x1="600" y1="260" x2="900" y2="260" stroke="var(--accent)" strokeWidth="4" markerEnd="url(#arrow)" />
            <text x="750" y="250" textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--accent)">ELECTRICITY TO GRID</text>
            
            {/* Grid Connection */}
            <rect x="900" y="230" width="120" height="60" rx="12" fill="url(#greenGrad)" stroke="none" />
            <text x="960" y="265" textAnchor="middle" fontSize="14" fontWeight="600" fill="white">Grid</text>
            
            {/* Reinjection Well */}
            <line x1="360" y1="170" x2="300" y2="320" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="270" y="230" fontSize="11" fill="var(--secondary)">Brine & Condensate</text>
            
            <rect x="200" y="320" width="200" height="100" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
            <text x="300" y="355" textAnchor="middle" fontSize="15" fontWeight="500" fill="var(--foreground)">Reinjection Well</text>
            <text x="300" y="375" textAnchor="middle" fontSize="12" fill="var(--secondary)">Reservoir Pressure</text>
            <text x="300" y="395" textAnchor="middle" fontSize="12" fill="var(--secondary)">Sustainability</text>
          </g>
        </svg>
      </div>
      {/* Technical Details */}
      <div className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Energy Source */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Energy Source</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              Geothermal reservoirs deliver hot water and steam from deep formations through production wells. 
              Thermal energy originates from Earth's internal heat and regional hydrothermal circulation systems.
            </p>
          </div>
          
          {/* Conversion Process */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Conversion Process</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              In flash-steam plants, two-phase fluid is separated and steam expands through turbines coupled to generators. 
              Exhaust is condensed using surface condensers and cooling towers for maximum efficiency.
            </p>
          </div>
          
          {/* Output & Utilization */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Output & Utilization</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              Electrical power feeds local loads and distribution grids. Waste heat supports district heating, 
              aquaculture, or industrial drying processes, improving overall plant utilization.
            </p>
          </div>
          
          {/* Real-world Relevance */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span>Real-world Relevance</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              Geothermal provides consistent baseload, low-emission generation. With proper reservoir management 
              and reinjection, plants achieve high capacity factors and reliable weather-independent operation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
