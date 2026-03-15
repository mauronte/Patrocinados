import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header Corporativo */}
      <nav className="bg-[#0f172a] p-5 text-white flex justify-between items-center shadow-xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-sm"></div>
          <h1 className="text-2xl font-bold tracking-tighter">VIA ZAMBONI</h1>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-blue-400">Explorar</a>
          <a href="#" className="hover:text-blue-400">Cómo funciona</a>
          <button className="border border-blue-400 px-4 py-1 rounded-md text-blue-400">Ingreso Abogados</button>
        </div>
      </nav>

      {/* Hero: El Buscador de Matchmaking */}
      <section className="bg-white py-20 px-6 border-b border-slate-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold mb-6 text-slate-900">
            Tu respaldo legal en el norte de Chile
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Conecta con profesionales de sólidos conocimientos en Antofagasta y Coquimbo.
          </p>
          
          <div className="flex flex-col md:flex-row gap-0 shadow-2xl rounded-2xl overflow-hidden border border-slate-200">
            <select className="p-5 bg-slate-50 border-r border-slate-200 outline-none font-semibold">
              <option>Antofagasta</option>
              <option>Coquimbo</option>
              <option>Todo Chile</option>
            </select>
            <input 
              type="text" 
              placeholder="¿Qué servicio legal necesitas? (Ej: Escritura, Divorcio, Cobranza...)" 
              className="flex-grow p-5 outline-none"
            />
            <button className="bg-blue-600 text-white px-10 py-5 font-bold hover:bg-blue-700 transition-colors">
              Buscar Match
            </button>
          </div>
        </div>
      </section>

      {/* Grilla de Gigs (Servicios) */}
      <main className="max-w-7xl mx-auto py-16 px-6">
        <h3 className="text-2xl font-bold mb-10 text-slate-800">Servicios destacados en Antofagasta</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-2xl transition-all">
              <div className="h-48 bg-slate-200 relative">
                <div className="absolute top-3 left-3 bg-white/90 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                  Civil Patrimonial
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-slate-300"></div>
                  <div>
                    <p className="text-sm font-bold">Abogado Patrocinante</p>
                    <p className="text-xs text-slate-500">Sólidos conocimientos</p>
                  </div>
                </div>
                <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  Redacción y tramitación de mandato judicial preventivo
                </h4>
                <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                  <span className="text-yellow-500 font-bold">★ 5.0</span>
                  <p className="text-sm text-slate-500">Desde <span className="text-lg font-black text-slate-900">$45.000</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}