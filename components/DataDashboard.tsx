
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, Legend, Cell, PieChart, Pie 
} from 'recharts';
import { MONTHLY_WASTE_STATS } from '../constants';

const DataDashboard: React.FC = () => {
  const pieData = [
    { name: 'Plastik', value: 25, color: '#3b82f6' },
    { name: 'Organik', value: 45, color: '#10b981' },
    { name: 'Kertas', value: 15, color: '#f59e0b' },
    { name: 'Lainnya', value: 15, color: '#94a3b8' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Statistik Sampah Bandung</h2>
        <p className="text-gray-600 italic">Data aktual pengelolaan sampah per semester 1 2024</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Trend Tonnage */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 text-gray-700">Volume Sampah Masuk TPA (Ton)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_WASTE_STATS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="tonnage" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Plastic Percentage Trend */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold mb-6 text-gray-700">Persentase Sampah Plastik (%)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_WASTE_STATS}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="plasticPercentage" stroke="#3b82f6" strokeWidth={3} dot={{ r: 6 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 md:col-span-1">
            <h3 className="text-lg font-bold mb-6 text-gray-700">Komposisi Sampah</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
         </div>

         <div className="md:col-span-2 space-y-4">
            <div className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
              <h4 className="text-blue-800 font-bold text-lg mb-2">Fakta Plastik Bandung</h4>
              <p className="text-blue-700 leading-relaxed">
                Rata-rata warga Bandung menghasilkan 0.7kg sampah per hari. Sebanyak 17-20% diantaranya adalah sampah plastik yang sebagian besar berakhir di TPA Sarimukti atau sungai Citarum jika tidak dikelola dengan benar.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-100 p-6 rounded-2xl">
              <h4 className="text-amber-800 font-bold text-lg mb-2">Target Zero Waste</h4>
              <p className="text-amber-700 leading-relaxed">
                Melalui Gerakan Kang Pisman, Pemkot Bandung menargetkan pengurangan sampah hingga 20% langsung dari level rumah tangga melalui pemilahan dan penyetoran ke Bank Sampah terdekat.
              </p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default DataDashboard;
