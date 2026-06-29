import React, { useState, useMemo } from 'react';
import { Search, Smartphone, Headphones, Laptop, Home, MessageCircle, Menu, X, ChevronRight, CheckCircle2 } from 'lucide-react';

// ==========================================
// 1. ESTRUTURA DE DADOS (SIMULAÇÃO DE BACKEND)
// ==========================================
// Em um cenário real, esses dados viriam de uma API (Node.js, Firebase, etc.)
const mockDatabase = [
  {
    id: 1,
    name: "Apple iPhone 13 (128GB)",
    category: "celulares",
    condition: "novo",
    price: 3899.00,
    image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=500",
    description: "Aparelho lacrado, 1 ano de garantia Apple."
  },
  {
    id: 2,
    name: "Apple iPhone 11 (64GB)",
    category: "celulares",
    condition: "usado",
    price: 1750.00,
    image: "https://images.unsplash.com/photo-1595941069915-4ebc5197c14a?auto=format&fit=crop&q=80&w=500",
    description: "Seminovo em perfeito estado. Bateria 85%. Acompanha cabo."
  },
  {
    id: 3,
    name: "Samsung Galaxy S23 Ultra",
    category: "celulares",
    condition: "novo",
    price: 5499.00,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&q=80&w=500",
    description: "O máximo em fotografia e performance. Lacrado."
  },
  {
    id: 4,
    name: "Amazon Echo Dot (5ª Geração)",
    category: "smart-home",
    condition: "novo",
    price: 329.00,
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&q=80&w=500",
    description: "Smart speaker com Alexa, som vibrante e controle de voz."
  },
  {
    id: 5,
    name: "Teclado Mecânico Gamer RGB",
    category: "perifericos",
    condition: "novo",
    price: 249.90,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=500",
    description: "Switches azuis, iluminação personalizável, layout ABNT2."
  },
  {
    id: 6,
    name: "Fone de Ouvido Bluetooth JBL",
    category: "perifericos",
    condition: "novo",
    price: 199.90,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=500",
    description: "Até 40 horas de bateria, som Pure Bass."
  },
  {
    id: 7,
    name: "Motorola Moto G52",
    category: "celulares",
    condition: "usado",
    price: 850.00,
    image: "https://images.unsplash.com/photo-1654277041218-84424c78f0ae?auto=format&fit=crop&q=80&w=500",
    description: "Aparelho revisado, tela OLED intacta, leves marcas de uso na traseira."
  },
  {
    id: 8,
    name: "Mouse Sem Fio Logitech",
    category: "perifericos",
    condition: "novo",
    price: 89.90,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=500",
    description: "Ergonômico, bateria dura até 1 ano. Conexão USB."
  }
];

// ==========================================
// 2. COMPONENTES DO FRONTEND
// ==========================================

export default function App() {
  const [activeCategory, setActiveCategory] = useState('todos');
  const [activeCondition, setActiveCondition] = useState('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Número do WhatsApp da loja (Substitua pelo seu)
  const whatsappNumber = "5511999999999"; 

  // Lógica de Filtragem (Simulando uma query no Backend)
  const filteredProducts = useMemo(() => {
    return mockDatabase.filter(product => {
      const matchesCategory = activeCategory === 'todos' || product.category === activeCategory;
      const matchesCondition = activeCondition === 'todos' || product.condition === activeCondition;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesCondition && matchesSearch;
    });
  }, [activeCategory, activeCondition, searchQuery]);

  // Função para formatar preço em Reais
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price);
  };

  // Função para gerar link do WhatsApp
  const handleWhatsAppClick = (productName) => {
    const message = `Olá, B Celulares! Vi o produto *${productName}* no catálogo e gostaria de mais informações.`;
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900">
      
      {/* --- HEADER --- */}
      <header className="bg-black text-white sticky top-0 z-50 shadow-lg border-b border-zinc-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-zinc-300 shadow-inner">
                <img src="image (1).png" alt="B Celulares Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tight uppercase">B Celulares</h1>
                <p className="text-[10px] text-zinc-400 font-bold tracking-widest uppercase">Assistência Especializada</p>
              </div>
            </div>

            {/* Barra de Pesquisa (Desktop) */}
            <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
              <input 
                type="text" 
                placeholder="Buscar produtos..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full py-2 pl-4 pr-10 rounded-full text-zinc-900 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-600 bg-white"
              />
              <Search size={20} className="absolute right-3 top-2.5 text-zinc-400" />
            </div>

            {/* Botão WhatsApp Header (Desktop) */}
            <div className="hidden md:block">
              <button 
                onClick={() => handleWhatsAppClick("Catálogo Geral")}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-500 transition-colors px-5 py-2.5 rounded-full font-bold shadow-md"
              >
                <MessageCircle size={20} />
                Fale Conosco
              </button>
            </div>

            {/* Menu Mobile Toggle */}
            <button 
              className="md:hidden text-white p-2 hover:bg-zinc-800 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Barra de Pesquisa (Mobile) */}
          <div className="mt-4 md:hidden relative">
            <input 
              type="text" 
              placeholder="Buscar produtos..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2 pl-4 pr-10 rounded-full text-zinc-900 border border-zinc-300 focus:outline-none focus:ring-2 focus:ring-zinc-600 bg-white"
            />
            <Search size={20} className="absolute right-3 top-2.5 text-zinc-400" />
          </div>
        </div>
      </header>

      {/* --- MENU MOBILE EXPANDIDO --- */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-zinc-900 text-white p-4 space-y-4 border-b border-zinc-800 shadow-inner">
          <p className="font-bold border-b border-zinc-700 pb-2 uppercase text-xs tracking-wider text-zinc-400">Atendimento</p>
          <button 
            onClick={() => handleWhatsAppClick("Catálogo Geral")}
            className="flex items-center gap-2 text-green-400 w-full font-bold"
          >
            <MessageCircle size={20} />
            Chamar no WhatsApp
          </button>
        </div>
      )}

      {/* --- HERO BANNER --- */}
      <section className="bg-gradient-to-br from-black via-zinc-900 to-zinc-800 text-white py-12 md:py-20 px-4 relative overflow-hidden">
        {/* Elemento decorativo de fundo simulando a forma circular da logo */}
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/3 w-96 h-96 bg-zinc-500 rounded-full opacity-10 blur-3xl"></div>
        
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between relative z-10">
          <div className="md:w-1/2 space-y-6 text-center md:text-left">
            <h2 className="text-4xl md:text-5xl font-black leading-tight uppercase tracking-tighter">
              Assistência Especializada <br/> em Celular.
            </h2>
            <p className="text-lg text-zinc-300 max-w-lg mx-auto md:mx-0 font-medium">
              Novos, seminovos e periféricos com o melhor preço da região. Aparelhos revisados com garantia e procedência.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
              <div className="flex items-center gap-2 justify-center bg-zinc-950/80 border border-zinc-700 px-5 py-2.5 rounded-lg shadow-sm">
                <CheckCircle2 size={20} className="text-white"/>
                <span className="font-bold">Garantia de Loja</span>
              </div>
              <div className="flex items-center gap-2 justify-center bg-zinc-950/80 border border-zinc-700 px-5 py-2.5 rounded-lg shadow-sm">
                <CheckCircle2 size={20} className="text-white"/>
                <span className="font-bold">Aceitamos Trocas</span>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
             <div className="relative w-64 h-64 md:w-80 md:h-80">
                <div className="absolute inset-0 bg-white rounded-full opacity-5 blur-xl"></div>
                <img src="https://images.unsplash.com/photo-1601784551446-20c9e07cd562?auto=format&fit=crop&q=80&w=400" alt="Smartphones" className="relative z-10 rounded-2xl shadow-2xl transform rotate-[-3deg] border-4 border-zinc-800" />
             </div>
          </div>
        </div>
      </section>

      {/* --- FILTROS E CATEGORIAS --- */}
      <main className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar de Filtros */}
          <aside className="lg:w-1/4">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-200 sticky top-28">
              <h3 className="text-lg font-black mb-6 uppercase tracking-tight border-b border-zinc-100 pb-4">
                Filtros
              </h3>
              
              {/* Filtro de Categoria */}
              <div className="mb-8">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Categorias</h4>
                <div className="space-y-2">
                  {[
                    { id: 'todos', label: 'Todos os Produtos', icon: <Search size={18}/> },
                    { id: 'celulares', label: 'Celulares', icon: <Smartphone size={18}/> },
                    { id: 'perifericos', label: 'Periféricos', icon: <Headphones size={18}/> },
                    { id: 'smart-home', label: 'Casa Inteligente', icon: <Home size={18}/> },
                  ].map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 ${activeCategory === cat.id ? 'bg-zinc-950 text-white font-bold shadow-md' : 'hover:bg-zinc-100 text-zinc-600 font-medium'}`}
                    >
                      {cat.icon}
                      {cat.label}
                      {activeCategory === cat.id && <ChevronRight size={16} className="ml-auto opacity-70" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filtro de Condição (Novo/Usado) */}
              <div>
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3">Condição</h4>
                <div className="flex gap-2">
                  {['todos', 'novo', 'usado'].map(cond => (
                    <button
                      key={cond}
                      onClick={() => setActiveCondition(cond)}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold capitalize transition-all border ${activeCondition === cond ? 'bg-zinc-900 text-white border-zinc-900 shadow-md' : 'bg-white text-zinc-500 border-zinc-200 hover:bg-zinc-50 hover:text-zinc-800'}`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Grid de Produtos */}
          <div className="lg:w-3/4">
            
            {/* Contagem de Resultados */}
            <div className="mb-6 flex justify-between items-center">
              <h3 className="text-xl font-black text-zinc-900 tracking-tight">
                Catálogo
              </h3>
              <span className="bg-zinc-100 text-zinc-600 px-3 py-1 rounded-full text-sm font-bold border border-zinc-200">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'itens'}
              </span>
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="bg-white p-12 text-center rounded-2xl shadow-sm border border-zinc-200">
                <div className="w-16 h-16 bg-zinc-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search size={32} className="text-zinc-400" />
                </div>
                <h4 className="text-xl font-black text-zinc-900">Nenhum produto encontrado</h4>
                <p className="text-zinc-500 mt-2">Tente ajustar seus filtros ou termos de pesquisa.</p>
                <button 
                  onClick={() => { setActiveCategory('todos'); setActiveCondition('todos'); setSearchQuery(''); }}
                  className="mt-6 bg-zinc-900 text-white px-6 py-2 rounded-full font-bold hover:bg-zinc-800 transition-colors"
                >
                  Limpar Filtros
                </button>
              </div>
            )}

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-2xl shadow-sm border border-zinc-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col">
                  
                  {/* Imagem do Produto */}
                  <div className="relative h-56 overflow-hidden bg-zinc-100 p-4 flex items-center justify-center">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500 shadow-sm"
                    />
                    {/* Badge de Condição */}
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 text-xs font-black uppercase tracking-wider rounded-md text-white shadow-sm
                        ${product.condition === 'novo' ? 'bg-zinc-950' : 'bg-zinc-500'}
                      `}>
                        {product.condition === 'novo' ? 'Lacrado' : 'Seminovo'}
                      </span>
                    </div>
                  </div>

                  {/* Detalhes do Produto */}
                  <div className="p-5 flex flex-col flex-1">
                    <div className="mb-2">
                      <span className="text-[10px] text-zinc-400 uppercase tracking-widest font-black">{product.category.replace('-', ' ')}</span>
                      <h4 className="text-lg font-black text-zinc-900 leading-tight mt-1 mb-2 line-clamp-2" title={product.name}>
                        {product.name}
                      </h4>
                      <p className="text-sm text-zinc-500 line-clamp-2 font-medium">
                        {product.description}
                      </p>
                    </div>
                    
                    <div className="mt-auto pt-5 border-t border-zinc-100 flex items-end justify-between">
                      <div>
                        <span className="block text-xs text-zinc-400 mb-0.5 font-bold uppercase tracking-wider">A partir de</span>
                        <span className="text-2xl font-black text-zinc-950 tracking-tight">
                          {formatPrice(product.price)}
                        </span>
                      </div>
                      
                      <button 
                        onClick={() => handleWhatsAppClick(product.name)}
                        className="bg-green-600 hover:bg-green-500 text-white p-3 rounded-xl transition-colors shadow-lg shadow-green-600/20"
                        title="Tenho interesse"
                      >
                        <MessageCircle size={22} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-black text-zinc-400 py-16 border-t-8 border-zinc-900">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center overflow-hidden border-2 border-zinc-300">
                <img src="image (1).png" alt="B Celulares Logo" className="w-full h-full object-cover" />
              </div>
              <div>
                <h2 className="text-2xl font-black text-white uppercase tracking-tight leading-none">B Celulares</h2>
              </div>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed font-medium">
              Especialistas em tecnologia e assistência técnica. Trazemos o melhor custo-benefício em smartphones novos, seminovos e periféricos para você, sempre com garantia e segurança.
            </p>
          </div>
          
          <div>
            <h3 className="text-sm font-black text-white mb-6 uppercase tracking-widest">Contato Rápido</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm font-medium hover:text-white transition-colors cursor-pointer" onClick={() => handleWhatsAppClick("Dúvida Geral")}>
                <div className="bg-zinc-900 p-2 rounded-lg"><MessageCircle size={18} className="text-green-500" /></div>
                WhatsApp: (11) 99999-9999
              </li>
              <li className="flex items-center gap-3 text-sm font-medium hover:text-white transition-colors cursor-pointer">
                <div className="bg-zinc-900 p-2 rounded-lg"><Laptop size={18} className="text-zinc-300" /></div>
                Instagram: @bcelulares
              </li>
              <li className="flex items-center gap-3 text-sm font-medium hover:text-white transition-colors cursor-pointer">
                <div className="bg-zinc-900 p-2 rounded-lg"><Home size={18} className="text-zinc-300" /></div>
                Física: Centro, Sua Cidade - SC
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black text-white mb-6 uppercase tracking-widest">Garantia & Serviços</h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6 font-medium">
              Realizamos assistência especializada no seu aparelho. Além disso, avaliamos seu celular usado como parte do pagamento na troca por um novo!
            </p>
            <button 
              onClick={() => handleWhatsAppClick("Quero fazer uma avaliação do meu usado")}
              className="text-sm text-white hover:text-zinc-300 font-bold flex items-center gap-2 border-b-2 border-white pb-1 transition-all hover:gap-3"
            >
              Avalie seu usado agora <ChevronRight size={16} />
            </button>
          </div>
        </div>
        
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold text-zinc-600 uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} B Celulares. Todos os direitos reservados.</p>
          <p>Assistência Especializada em Celular</p>
        </div>
      </footer>

    </div>
  );
}
