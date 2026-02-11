export function createHeader() {
  const header = document.createElement('header');
  header.className = 'fixed w-full top-0 z-50 glass transition-all duration-300 border-b border-white/20';
  
  header.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-24">
        <!-- Logo Real -->
        <div class="flex items-center cursor-pointer" onclick="window.scrollTo(0,0)">
          <!-- Substitua o src abaixo pela URL da sua logo real -->
          <img 
            src="img/logo.jpg" 
            alt="TalentLink RH Logo" 
            class="h-12 w-auto object-contain hover:opacity-90 transition-opacity"
          >
        </div>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8">
          <a href="#servicos" class="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors">Serviços</a>
          <a href="#socios" class="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors">Sócios</a>
          <a href="#contato" class="text-sm font-semibold text-slate-600 hover:text-brand-600 transition-colors">Contato</a>
          
          <button id="btn-recrutamento-header" class="bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-lg shadow-slate-900/20 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2">
            Área do Candidato
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </button>
        </nav>

        <!-- Mobile Menu Button -->
        <button id="mobile-menu-btn" class="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
          <i data-lucide="menu" class="w-6 h-6"></i>
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <div id="mobile-menu" class="fixed inset-0 z-40 bg-white transform translate-x-full transition-transform duration-300 md:hidden flex flex-col pt-28 px-6 space-y-6">
      <a href="#servicos" class="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">Serviços</a>
      <a href="#socios" class="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">Sócios</a>
      <a href="#contato" class="text-2xl font-bold text-slate-900 border-b border-slate-100 pb-4">Contato</a>
      
      <button id="btn-recrutamento-mobile" class="w-full bg-brand-600 text-white text-lg font-bold py-4 rounded-2xl shadow-xl shadow-brand-500/30 mt-4">
        Área do Candidato
      </button>
      
      <button id="close-mobile-menu" class="absolute top-6 right-6 p-2 bg-slate-100 rounded-full">
        <i data-lucide="x" class="w-6 h-6 text-slate-600"></i>
      </button>
    </div>
  `;

  return header;
}
