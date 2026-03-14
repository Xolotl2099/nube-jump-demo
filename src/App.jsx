import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  Trophy, 
  Settings, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  ShoppingBag, 
  Zap, 
  ShieldCheck,
  Smartphone,
  Send,
  X,
  Package,
  Info,
  RefreshCw,
  Check
} from 'lucide-react';

// --- Componentes de Apoyo ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl border border-slate-200 shadow-sm ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    green: "bg-green-50 text-green-600 border-green-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- Modal de Productos del Proveedor ---

const ProductModal = ({ isOpen, onClose, supplier }) => {
  const [products, setProducts] = useState([
    { id: 1, name: "Mochila Urbana Pro", stock: 45, price: 12500, sku: "MOC-001", synced: false, syncing: false },
    { id: 2, name: "Mochila Tech Waterproof", stock: 12, price: 18900, sku: "MOC-042", synced: false, syncing: false },
    { id: 3, name: "Funda Laptop 15'", stock: 105, price: 4500, sku: "ACC-99", synced: true, syncing: false },
    { id: 4, name: "Organizador de Cables", stock: 0, price: 2100, sku: "ACC-12", synced: false, syncing: false },
  ]);

  if (!isOpen || !supplier) return null;

  const handleSyncItem = (id) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, syncing: true } : p));
    
    // Simulación de delay de API
    setTimeout(() => {
      setProducts(prev => prev.map(p => p.id === id ? { ...p, syncing: false, synced: true } : p));
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 text-slate-900">
      <Card className="w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold">{supplier.name}</h3>
            <p className="text-sm text-slate-500">Catálogo disponible para sincronizar</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg mb-6 flex gap-3">
            <Info className="text-blue-600 shrink-0" size={20} />
            <p className="text-sm text-blue-800">
              Puedes sincronizar el catálogo completo o elegir artículos individuales para tu tienda.
            </p>
          </div>

          <div className="space-y-4">
            {products.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center relative">
                    <Package className="text-slate-400" size={24} />
                    {product.synced && (
                      <div className="absolute -top-1 -right-1 bg-green-500 text-white rounded-full p-0.5 border-2 border-white">
                        <Check size={10} />
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{product.name}</h4>
                    <p className="text-xs text-slate-400">SKU: {product.sku} • <span className="text-blue-600 font-medium">${product.price.toLocaleString()}</span></p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className={`text-xs font-bold ${product.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                      Stock: {product.stock}
                    </p>
                  </div>
                  
                  {product.synced ? (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 bg-green-50 text-green-700 rounded-lg border border-green-100 text-xs font-bold">
                      <Check size={14} /> Sincronizado
                    </div>
                  ) : (
                    <button 
                      onClick={() => handleSyncItem(product.id)}
                      disabled={product.syncing || product.stock === 0}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                        product.syncing 
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                          : product.stock === 0
                            ? 'bg-slate-50 text-slate-300 cursor-not-allowed border border-slate-100'
                            : 'bg-white border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
                      }`}
                    >
                      {product.syncing ? (
                        <>
                          <RefreshCw size={14} className="animate-spin" /> Sincronizando...
                        </>
                      ) : (
                        <>
                          <Zap size={14} /> Sincronizar
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 flex gap-3 bg-slate-50/50">
          <button onClick={onClose} className="flex-1 py-2.5 border border-slate-200 rounded-lg font-semibold text-slate-600 hover:bg-white transition-colors bg-white">
            Cerrar
          </button>
          <button className="flex-1 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-md shadow-blue-200 transition-all flex items-center justify-center gap-2">
            Sincronizar Todo el Catálogo
          </button>
        </div>
      </Card>
    </div>
  );
};

// --- App Principal ---

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [questLevel, setQuestLevel] = useState(3);
  const [points, setPoints] = useState(750);
  const [selectedSupplier, setSelectedSupplier] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const storeName = 'Mercado Nube';
  const storeInitials = storeName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join('');

  // Simulación de chat de WhatsApp
  const [chatMessages, setChatMessages] = useState([
    { id: 1, text: "Hola, ¿tienen stock de la Mochila Pro negra?", sender: 'customer' },
    { id: 2, text: "¡Hola! Sí, tenemos stock disponible. ¿Te gustaría conocer las dimensiones?", sender: 'ai' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const simulateChat = () => {
    setIsTyping(true);
    setTimeout(() => {
      setChatMessages(prev => [...prev, 
        { id: Date.now(), text: "Sí, por favor. Y el costo de envío a Palermo.", sender: 'customer' }
      ]);
      setIsTyping(false);
      
      setTimeout(() => {
        setIsTyping(true);
        setTimeout(() => {
          setChatMessages(prev => [...prev, 
            { id: Date.now() + 1, text: "La mochila mide 45x30cm. El envío a Palermo es de $1.200 y llega hoy mismo. ¿Te genero el link de Pago Nube?", sender: 'ai' }
          ]);
          setIsTyping(false);
        }, 1500);
      }, 1000);
    }, 1000);
  };

  const SidebarItem = ({ icon: Icon, label, id }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
        activeTab === id 
          ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
          : 'text-slate-600 hover:bg-slate-100'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const handleOpenCatalog = (supplier) => {
    setSelectedSupplier(supplier);
    setIsModalOpen(true);
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900">
      {/* Modal de Productos */}
      <ProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        supplier={selectedSupplier} 
      />

      {/* Sidebar - Menú lateral simulando integración en Tiendanube */}
      <aside className="w-full max-w-xs bg-white border-r border-slate-200 flex flex-col">
        <div className="p-8 border-b border-[#E1E4E8] flex items-center gap-4">
          <img src="/logo.png" alt="Logo de NubeJump" className="w-20 h-20 object-contain" />
          <div>
            <span
              className="tracking-tight leading-none"
              style={{ fontFamily: '"Nunito", sans-serif', fontWeight: 900, fontSize: '1.4rem' }}
            >
              <span style={{ color: '#0F3FCF' }}>Nube</span>
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, #0F3FCF 0%, #2A86FF 100%)' }}>Jump</span>
            </span>
            <p className="text-[9px] font-black text-[#0038FF] tracking-[0.3em] uppercase truncate max-w-[120px]">
              {storeName}
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" id="dashboard" />
          <SidebarItem icon={Users} label="Directorio" id="directory" />
          <SidebarItem icon={MessageSquare} label="WhatsApp IA" id="bot" />
          <SidebarItem icon={Trophy} label="NubeQuest" id="quests" />
        </nav>

        <div className="border-t border-slate-100 pt-6">
          <SidebarItem icon={Settings} label="Configuración" id="settings" />
        </div>
      </aside>

      {/* Contenido Principal */}
      <main className="flex-1 overflow-y-auto p-8">
        
        {/* Header de la Pantalla Activa */}
        <header className="flex justify-between items-center mb-8 text-slate-900">
          <div>
            <h1 className="text-2xl font-bold capitalize">{activeTab.replace('bot', 'WhatsApp IA')}</h1>
            <p className="text-slate-500 text-sm">Gestión inteligente de tu ecosistema Tiendanube</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-semibold">{storeName}</p>
              <p className="text-xs text-slate-400">ID: 429381</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-sm font-black tracking-wide">
              {storeInitials}
            </div>
          </div>
        </header>

        {/* VISTAS DINÁMICAS */}

        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Widget NubeQuest - Gamificación */}
            <Card className="p-6 md:col-span-2">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-bold">NubeQuest: Nivel {questLevel}</h3>
                  <p className="text-sm text-slate-500">Estás a 250 pts del Nivel Plata</p>
                </div>
                <Trophy className="text-yellow-500" size={32} />
              </div>
              <div className="w-full bg-slate-100 h-3 rounded-full mb-6">
                <div 
                  className="bg-blue-600 h-3 rounded-full transition-all duration-1000" 
                  style={{ width: `${(points / 1000) * 100}%` }}
                ></div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-100 text-center">
                  <p className="text-xs text-blue-600 font-bold uppercase">Misiones Hoy</p>
                  <p className="text-xl font-bold">2/3</p>
                </div>
                <div className="p-3 bg-purple-50 rounded-lg border border-purple-100 text-center">
                  <p className="text-xs text-purple-600 font-bold uppercase">Insignias</p>
                  <p className="text-xl font-bold">12</p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg border border-green-100 text-center">
                  <p className="text-xs text-green-600 font-bold uppercase">Ventas IA</p>
                  <p className="text-xl font-bold">42</p>
                </div>
              </div>
            </Card>

            {/* Status del Bot */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Estado del Agente</h3>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-sm">Bot Activo en WhatsApp</span>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Consultas hoy</span>
                  <span className="font-bold">156</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Conversión</span>
                  <span className="font-bold text-green-600">18.5%</span>
                </div>
                <button 
                  onClick={() => setActiveTab('bot')}
                  className="w-full py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Ver Chats en Vivo
                </button>
              </div>
            </Card>

            {/* Proveedores Sugeridos */}
            <Card className="p-6 md:col-span-3">
              <div className="flex justify-between items-center mb-6 text-slate-900">
                <h3 className="text-lg font-bold">Proveedores Verificados (Dropshipping / Sourcing)</h3>
                <button 
                  onClick={() => setActiveTab('directory')}
                  className="text-blue-600 text-sm font-bold flex items-center gap-1 hover:underline"
                >
                  Ver todos <ArrowRight size={14} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: 'TechSync Distribuciones', cat: 'Electrónica', rating: '4.9', stock: 'Alto' },
                  { name: 'ModaLocal Express', cat: 'Indumentaria', rating: '4.7', stock: 'Medio' },
                  { name: 'GreenHome Co.', cat: 'Hogar', rating: '4.8', stock: 'Alto' }
                ].map((p, idx) => (
                  <div key={idx} className="p-4 border border-slate-100 rounded-xl hover:border-blue-200 transition-all group">
                    <div className="flex justify-between mb-2">
                      <Badge color="purple">{p.cat}</Badge>
                      <span className="text-xs text-yellow-600 font-bold">★ {p.rating}</span>
                    </div>
                    <h4 className="font-bold group-hover:text-blue-600 transition-colors text-slate-900">{p.name}</h4>
                    <p className="text-xs text-slate-500 mb-4">Stock: {p.stock}</p>
                    <button 
                      onClick={() => handleOpenCatalog(p)}
                      className="w-full py-2 border border-slate-200 rounded-lg text-sm font-semibold hover:bg-slate-50 flex items-center justify-center gap-2 group-hover:border-blue-300 transition-colors"
                    >
                      <ShoppingBag size={14} /> Conectar Productos
                    </button>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'directory' && (
          <div className="space-y-6">
            <div className="flex gap-4">
              <input 
                type="text" 
                placeholder="Buscar proveedores por categoría, producto o ubicación..." 
                className="flex-1 px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
              <select className="px-4 py-2 border border-slate-200 rounded-lg bg-white text-sm">
                <option>Todas las Categorías</option>
                <option>Electrónica</option>
                <option>Indumentaria</option>
              </select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'ProHogar SA', type: 'Fábrica Directa', location: 'Buenos Aires', tags: ['Hogar', 'Decoración'], connected: true },
                { name: 'MegaGadgets', type: 'Importador', location: 'Córdoba', tags: ['Tech', 'Accesorios'], connected: false },
                { name: 'BioCare Cosmética', type: 'Distribuidor', location: 'Santa Fe', tags: ['Belleza', 'Natural'], connected: false },
                { name: 'UrbanFit', type: 'Fábrica', location: 'Buenos Aires', tags: ['Deportes', 'Moda'], connected: false },
                { name: 'KidsWorld', type: 'Mayorista', location: 'Mendoza', tags: ['Juguetes', 'Niños'], connected: false },
              ].map((prov, i) => (
                <Card key={i} className="overflow-hidden flex flex-col">
                  <div className="h-2 bg-blue-600"></div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-slate-100 p-3 rounded-lg">
                        <ShoppingBag className="text-slate-500" size={24} />
                      </div>
                      <Badge color={prov.connected ? "green" : "blue"}>
                        {prov.connected ? "Conectado" : "Verificado"}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-1 text-slate-900">{prov.name}</h3>
                    <p className="text-sm text-slate-500 mb-4 flex items-center gap-1">
                      <ShieldCheck size={14} className="text-blue-500" /> {prov.type} • {prov.location}
                    </p>
                    <div className="flex gap-2 mb-6">
                      {prov.tags.map(t => <span key={t} className="text-[10px] bg-slate-100 px-2 py-1 rounded uppercase font-bold text-slate-600">{t}</span>)}
                    </div>
                    <div className="mt-auto pt-4 flex gap-2">
                      <button 
                        onClick={() => handleOpenCatalog(prov)}
                        className="flex-1 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                      >
                        {prov.connected ? 'Gestionar Stock' : 'Solicitar Catálogo'}
                      </button>
                      <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                        <ExternalLink size={18} className="text-slate-400" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bot' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-200px)]">
            {/* Panel de Control de IA */}
            <Card className="p-6 lg:col-span-1 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">Entrenamiento de la IA</h3>
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm font-semibold mb-2">Catálogo Sincronizado</p>
                  <div className="flex items-center justify-between text-xs">
                    <span>142 productos indexados</span>
                    <span className="text-blue-600 font-bold uppercase">Actualizado</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Tono de voz</label>
                  <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white">
                    <option>Cercano y Amigable</option>
                    <option>Profesional y Formal</option>
                    <option>Urgente (Promocional)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Reglas de Negocio</label>
                  <div className="space-y-2">
                    {[
                      'Ofrecer Pago Nube siempre',
                      'Priorizar productos en oferta',
                      'Sugerir envío rápido a CABA'
                    ].map((regla, r) => (
                      <div key={r} className="flex items-center gap-2 text-sm text-slate-600">
                        <CheckCircle2 size={16} className="text-green-500" />
                        {regla}
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={simulateChat}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
                >
                  <Smartphone size={18} /> Simular Interacción
                </button>
              </div>
            </Card>

            {/* Simulación de Celular WhatsApp */}
            <div className="lg:col-span-2 flex justify-center">
              <div className="w-80 h-[600px] bg-slate-900 rounded-[3rem] p-3 shadow-2xl relative border-[6px] border-slate-800">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl"></div>
                
                <div className="w-full h-full bg-[#e5ddd5] rounded-[2.2rem] overflow-hidden flex flex-col">
                  {/* WhatsApp Header */}
                  <div className="bg-[#075e54] p-4 pt-8 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20"></div>
                    <div>
                      <h4 className="text-white text-sm font-bold">IA NubeJump - [Tienda]</h4>
                      <p className="text-white/70 text-[10px]">En línea</p>
                    </div>
                  </div>

                  {/* Chat Area */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {chatMessages.map((msg) => (
                      <div key={msg.id} className={`max-w-[80%] p-2 rounded-lg text-xs shadow-sm ${
                        msg.sender === 'ai' 
                          ? 'bg-white ml-0 rounded-tl-none text-slate-800' 
                          : 'bg-[#dcf8c6] ml-auto rounded-tr-none text-slate-800'
                      }`}>
                        {msg.text}
                      </div>
                    ))}
                    {isTyping && (
                      <div className="bg-white p-2 rounded-lg text-[10px] w-12 animate-pulse text-slate-400">
                        Escribiendo...
                      </div>
                    )}
                  </div>

                  {/* Input simulado */}
                  <div className="bg-slate-100 p-3 flex gap-2">
                    <div className="flex-1 bg-white rounded-full px-4 py-2 text-[10px] text-slate-400">
                      Mensaje...
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#128c7e] flex items-center justify-center">
                      <Send size={14} className="text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quests' && (
          <div className="space-y-8">
            <Card className="p-8 bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-none shadow-xl shadow-blue-100">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Tu Camino al Crecimiento</h2>
                  <p className="text-blue-100 text-lg">Completa misiones, sube de nivel y desbloquea beneficios exclusivos.</p>
                </div>
                <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md">
                  <p className="text-sm font-bold uppercase tracking-wider">Puntos Actuales</p>
                  <p className="text-4xl font-black">{points}</p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2 text-slate-900">
                  <Zap className="text-yellow-500" fill="yellow" size={20} /> Misiones Activas
                </h3>
                {[
                  { title: 'Conexión Maestra', desc: 'Sincroniza 3 proveedores nuevos', xp: '+200 xp', progress: 66 },
                  { title: 'Vendedor IA', desc: 'Realiza 10 ventas vía WhatsApp Bot', xp: '+500 xp', progress: 40 },
                  { title: 'Optimización Pago Nube', desc: 'Logra un 50% de cobros con Pago Nube', xp: '+300 xp', progress: 90 },
                ].map((m, i) => (
                  <Card key={i} className="p-5 hover:shadow-md transition-all border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-slate-900">{m.title}</h4>
                        <p className="text-sm text-slate-500">{m.desc}</p>
                      </div>
                      <span className="text-blue-600 font-bold text-sm">{m.xp}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full" style={{ width: `${m.progress}%` }}></div>
                      </div>
                      <span className="text-xs font-bold text-slate-400">{m.progress}%</span>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2 text-slate-900">
                  <ShieldCheck className="text-blue-500" size={20} /> Tus Recompensas
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { name: 'Envíos Gold', status: 'Desbloqueado', desc: '5% extra de descuento en logística' },
                    { name: 'Soporte VIP', status: 'Nivel 5 Requerido', desc: 'Atención prioritaria 24/7' },
                    { name: 'Fee de Venta 0%', status: 'Nivel 10 Requerido', desc: 'Sin comisión de NubeJump' },
                    { name: 'Publicidad IA', status: 'Nivel 4 Requerido', desc: 'Créditos para Meta Ads' },
                  ].map((r, i) => (
                    <Card key={i} className={`p-4 transition-all ${r.status.includes('Requerido') ? 'opacity-50 grayscale bg-slate-50 border-slate-200' : 'bg-white border-green-100 ring-1 ring-green-50'}`}>
                      <p className={`text-[10px] font-bold uppercase mb-1 ${r.status.includes('Requerido') ? 'text-slate-400' : 'text-green-600'}`}>
                        {r.status}
                      </p>
                      <h4 className="font-bold text-sm mb-1 text-slate-900">{r.name}</h4>
                      <p className="text-xs text-slate-500">{r.desc}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}