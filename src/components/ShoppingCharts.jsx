import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, Cell, PieChart, Pie
} from 'recharts';



const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 rounded-xl text-xs font-mono"
        style={{
          background: 'rgba(8,8,14,0.95)',
          border: '1px solid rgba(34,211,238,0.2)',
          backdropFilter: 'blur(10px)',
        }}>
        {label && <p className="text-white/50 mb-1">{label}</p>}
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color || '#22d3ee' }}>
            {p.name}: {typeof p.value === 'number' && p.name?.includes('₹') ? `₹${p.value.toLocaleString()}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function ShoppingCharts({ result, budget }) {
  if (!result) return null;

  const items = result.selectedItems || [];
  const remaining = Number(budget) - result.totalCost;

  // Budget chart data
  const budgetData = [
    { name: 'Budget', '₹Budget': Number(budget), '₹Spent': 0 },
    { name: 'Spent', '₹Budget': 0, '₹Spent': result.totalCost },
    { name: 'Saved', '₹Budget': 0, '₹Spent': Math.max(0, remaining) },
  ];

  // Rating data per product
  const ratingData = items.slice(0, 6).map(item => ({
    name: item.name.length > 14 ? item.name.slice(0, 14) + '…' : item.name,
    Rating: item.rating,
    Price: Math.round(item.price / 100),
  }));

  // Pie data
  const pieData = [
    { name: 'Spent', value: result.totalCost, color: '#8b5cf6' },
    { name: 'Remaining', value: Math.max(0, remaining), color: '#22d3ee' },
  ];

  const selectionData = [
  {
    name: "Selected",
    value: result.selectedItems?.length || 0
  },
  {
    name: "Missing",
    value: result.missingProducts?.length || 0
  }
];

  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      {/* Row of charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Budget distribution pie */}
        <div className="cyber-card p-4">
          <h3 className="font-display text-sm font-semibold text-white/60 mb-4">Budget Distribution</h3>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie
                  data={pieData}
                  innerRadius={35}
                  outerRadius={55}
                  paddingAngle={3}
                  dataKey="value"
                  strokeWidth={0}
                >
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} opacity={0.85} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {pieData.map(d => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ background: d.color }} />
                  <div>
                    <div className="text-xs font-mono text-white/50">{d.name}</div>
                    <div className="text-sm font-display font-bold" style={{ color: d.color }}>
                      ₹{d.value.toLocaleString()}
                    </div>
                  </div>
                </div>
              ))}
              <div className="text-[10px] font-mono text-white/25 pt-1">
                {remaining >= 0
                  ? `${((remaining / Number(budget)) * 100).toFixed(0)}% saved`
                  : `${(Math.abs(remaining / Number(budget)) * 100).toFixed(0)}% over`}
              </div>
            </div>
          </div>
        </div>

        {/* Product ratings bar chart */}
        <div className="cyber-card p-4">
          <h3 className="font-display text-sm font-semibold text-white/60 mb-4">Product Ratings</h3>
          <ResponsiveContainer width="100%" height={120}>
            <BarChart data={ratingData} barSize={18}>
              <XAxis
                dataKey="name"
                tick={{ fill: 'rgba(226,226,240,0.3)', fontSize: 9, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                domain={[3.5, 5]}
                tick={{ fill: 'rgba(226,226,240,0.2)', fontSize: 9 }}
                axisLine={false}
                tickLine={false}
                width={30}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="Rating" radius={[4, 4, 0, 0]}>
                {ratingData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.Rating >= 4.5 ? '#34d399' : entry.Rating >= 4 ? '#22d3ee' : '#fbbf24'}
                    opacity={0.8}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Price vs rating scatter-like bar */}
      {items.length > 1 && (
        <div className="cyber-card p-4">
          <h3 className="font-display text-sm font-semibold text-white/60 mb-4">Price Comparison (₹×100)</h3>
          <ResponsiveContainer width="100%" height={100}>
            <BarChart data={ratingData} barSize={22} barCategoryGap="30%">
              <XAxis
                dataKey="name"
                tick={{ fill: 'rgba(226,226,240,0.3)', fontSize: 9, fontFamily: 'JetBrains Mono' }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                tick={{ fill: 'rgba(226,226,240,0.2)', fontSize: 9 }}
                axisLine={false} tickLine={false} width={28}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="Price" radius={[4, 4, 0, 0]} fill="url(#priceGrad)" opacity={0.75} />
              <defs>
                <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#22d3ee" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )
      
      }
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

  {/* Budget Utilization */}

  <div className="cyber-card p-4">

    <h3 className="font-display text-sm font-semibold text-white/60 mb-4">
      Budget Utilization
    </h3>

    <div className="w-full bg-slate-700 rounded-full h-4">

      <div
        className="bg-cyan-500 h-4 rounded-full"
        style={{
          width:
            `${result.analytics?.budgetUtilization || 0}%`
        }}
      />

    </div>

    <p className="text-cyan-400 text-xl font-bold mt-3">

      {result.analytics?.budgetUtilization?.toFixed(1)}%

    </p>

  </div>

  {/* Quality Score */}

  <div className="cyber-card p-4">

    <h3 className="font-display text-sm font-semibold text-white/60 mb-4">
      Quality Score
    </h3>

    <p className="text-4xl font-bold text-green-400">

      {result.analytics?.avgRating?.toFixed(2)}

    </p>

    <p className="text-white/40 text-xs mt-2">

      Average Product Rating

    </p>

  </div>

  {/* Selected vs Missing */}

  <div className="cyber-card p-4">

    <h3 className="font-display text-sm font-semibold text-white/60 mb-4">
      Selected vs Missing
    </h3>

    <ResponsiveContainer
      width="100%"
      height={180}
    >

      <PieChart>

        <Pie
          data={selectionData}
          dataKey="value"
          outerRadius={70}
        >

          <Cell fill="#22d3ee" />

          <Cell fill="#ef4444" />

        </Pie>

        <Tooltip />

      </PieChart>

    </ResponsiveContainer>

  </div>

</div>
    </motion.div>
  );
}
