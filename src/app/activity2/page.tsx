export default function Page() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-8 bg-gradient-to-b from-green-500 to-emerald-500 rounded-full"></div>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--foreground)]">Biomass Biogas System</h1>
        </div>
        <p className="text-lg text-[var(--secondary)] max-w-3xl">
          Converting agricultural waste from a 100-cattle dairy farm into clean, renewable energy through anaerobic digestion.
        </p>
      </div>

      {/* Enhanced SVG Diagram */}
      <div className="bg-[var(--surface)] rounded-3xl border border-[var(--border)] p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-[var(--foreground)] mb-6 text-center">Biogas Production Process</h2>
        <svg viewBox="0 0 1200 420" className="w-full h-auto">
          <defs>
            {/* Enhanced Arrow Markers */}
            <marker id="arrow" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M 2 2 L 10 6 L 2 10 L 4 6 Z" fill="var(--accent)" stroke="none" />
            </marker>
            {/* Gradient Definitions */}
            <linearGradient id="brownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A16207" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
            <linearGradient id="greenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>
            <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1E40AF" />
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
            {/* Raw Materials */}
            <rect x="40" y="80" width="160" height="100" rx="16" fill="url(#brownGrad)" stroke="none" />
            <text x="120" y="115" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Cattle Manure</text>
            <text x="120" y="135" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">+</text>
            <text x="120" y="150" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">Washwater</text>
            <text x="120" y="165" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">100 Cattle Farm</text>
            
            {/* Flow Arrow 1 */}
            <line x1="200" y1="130" x2="260" y2="130" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="230" y="120" textAnchor="middle" fontSize="10" fill="var(--secondary)">Organic Matter</text>
            
            {/* Anaerobic Digester */}
            <rect x="260" y="60" width="170" height="140" rx="16" fill="url(#greenGrad)" stroke="none" />
            <text x="345" y="105" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Anaerobic</text>
            <text x="345" y="125" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Digester</text>
            <text x="345" y="145" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">CSTR Type</text>
            <text x="345" y="160" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">35-38°C</text>
            <text x="345" y="175" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Mesophilic Bacteria</text>
            <text x="345" y="190" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Methane Production</text>
            
            {/* Biogas Output */}
            <line x1="430" y1="110" x2="490" y2="110" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="460" y="100" textAnchor="middle" fontSize="10" fill="var(--secondary)">CH₄ Rich Gas</text>
            
            {/* Gas Storage */}
            <rect x="490" y="80" width="160" height="100" rx="16" fill="url(#blueGrad)" stroke="none" />
            <text x="570" y="115" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Biogas</text>
            <text x="570" y="135" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">Storage</text>
            <text x="570" y="150" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">55-65% CH₄</text>
            <text x="570" y="165" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Flexible Dome</text>
            
            {/* Power Generation */}
            <line x1="650" y1="130" x2="710" y2="130" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="680" y="120" textAnchor="middle" fontSize="10" fill="var(--secondary)">Clean Biogas</text>
            
            {/* Engine Generator */}
            <rect x="710" y="60" width="160" height="140" rx="16" fill="url(#orangeGrad)" stroke="none" />
            <text x="790" y="105" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Engine</text>
            <text x="790" y="125" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Generator</text>
            <text x="790" y="145" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">Spark Ignition</text>
            <text x="790" y="160" textAnchor="middle" fontSize="12" fill="rgba(255,255,255,0.8)">CHP System</text>
            <text x="790" y="175" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Combined Heat &amp;</text>
            <text x="790" y="190" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Power Generation</text>
            
            {/* Output */}
            <line x1="870" y1="130" x2="930" y2="130" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="900" y="120" textAnchor="middle" fontSize="10" fill="var(--secondary)">Clean Energy</text>
            
            {/* Final Output */}
            <rect x="930" y="80" width="160" height="100" rx="16" fill="url(#redGrad)" stroke="none" />
            <text x="1010" y="115" textAnchor="middle" fontSize="15" fontWeight="600" fill="white">Electricity</text>
            <text x="1010" y="135" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">+</text>
            <text x="1010" y="150" textAnchor="middle" fontSize="13" fill="rgba(255,255,255,0.8)">Waste Heat</text>
            <text x="1010" y="165" textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.7)">Grid Export</text>
            
            {/* Digestate Output */}
            <line x1="345" y1="200" x2="345" y2="250" stroke="var(--accent)" strokeWidth="3" markerEnd="url(#arrow)" />
            <text x="365" y="225" fontSize="10" fill="var(--secondary)">Nutrient-Rich Slurry</text>
            
            <rect x="260" y="250" width="170" height="80" rx="12" fill="var(--surface)" stroke="var(--border)" strokeWidth="2" />
            <text x="345" y="280" textAnchor="middle" fontSize="14" fontWeight="500" fill="var(--foreground)">Digestate</text>
            <text x="345" y="295" textAnchor="middle" fontSize="12" fill="var(--secondary)">Organic Fertilizer</text>
            <text x="345" y="310" textAnchor="middle" fontSize="11" fill="var(--secondary)">Liquid &amp; Solid Fractions</text>
            <text x="345" y="320" textAnchor="middle" fontSize="11" fill="var(--secondary)">Nutrient Recovery</text>
            
            {/* Heat Recovery Loop */}
            <path d="M 790 60 Q 790 30 700 30 Q 345 30 345 60" stroke="var(--accent)" strokeWidth="2" fill="none" strokeDasharray="5,5" markerEnd="url(#arrow)" />
            <text x="570" y="25" textAnchor="middle" fontSize="10" fill="var(--secondary)">Waste Heat Recovery for Digester Temperature Control</text>
          </g>
        </svg>
      </div>
      {/* Technical Details */}
      <div className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Energy Source */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-yellow-600 rounded-full"></div>
              <span>Energy Source</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              A 100-cattle dairy farm yields significant organic residues including manure, bedding, and washwater. 
              Under anaerobic conditions, microbes convert volatile solids to methane-rich biogas (55–65% CH₄).
            </p>
          </div>
          
          {/* Conversion Process */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Conversion Process</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              A CSTR digester maintains mesophilic temperatures (35–38°C). Biogas passes through cleaning systems 
              before fueling spark-ignition engines. Waste heat maintains digester temperature for optimal efficiency.
            </p>
          </div>
          
          {/* Output & Utilization */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Output & Utilization</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              Electricity offsets farm loads with surplus exported to the grid. Stabilized digestate provides 
              nutrient-rich liquid fertilizer and solid soil amendments, displacing synthetic fertilizers.
            </p>
          </div>
          
          {/* Real-world Relevance */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-[var(--foreground)] flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Real-world Relevance</span>
            </h3>
            <p className="text-[var(--secondary)] leading-relaxed">
              Biogas systems reduce odors, pathogens, and methane emissions while providing resilient on-site power. 
              Proper sizing and safety measures ensure reliable operation tailored to farm routines.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
