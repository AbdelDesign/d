export function createPartners() {
  const section = document.createElement('section');
  section.id = 'socios';
  section.className = 'py-24 bg-white relative overflow-hidden';
  
  section.innerHTML = `
    <!-- Background Elements -->
    <div class="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
    <div class="absolute -right-20 top-40 w-64 h-64 bg-brand-50 rounded-full blur-3xl opacity-60"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-brand-600 font-bold tracking-wider uppercase text-sm">Liderança</span>
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6">Quem faz a TalentLink RH acontecer</h2>
        <p class="text-lg text-slate-600">Nossa equipe de sócios e diretores comprometidos com a excelência na gestão de talentos.</p>
      </div>

      <!-- Grid de Sócios -->
      <div class="flex flex-wrap justify-center gap-12 md:gap-16">
        
        <!-- Sócio 1 -->
        <div class="group flex flex-col items-center">
          <div class="relative w-40 h-40 mb-6">
            <div class="absolute inset-0 bg-brand-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 scale-110"></div>
            <img 
              src="img/a.jpg" 
              alt="Sócio Diretor" 
              class="w-full h-full rounded-full object-cover border-4 border-white shadow-xl shadow-slate-200 group-hover:scale-105 transition-transform duration-300"
            >
            <div class="absolute bottom-0 right-0 bg-brand-500 text-white p-2 rounded-full border-4 border-white shadow-lg">
              <i data-lucide="linkedin" class="w-4 h-4"></i>
            </div>
          </div>
          <h3 class="text-xl font-bold text-slate-900">Abdel Duarte</h3>
          <p class="text-brand-600 font-medium text-sm">Diretor de Design & Marketing</p>
        </div>

        <!-- Sócio 2 -->
        <div class="group flex flex-col items-center">
          <div class="relative w-40 h-40 mb-6">
            <div class="absolute inset-0 bg-brand-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 scale-110"></div>
            <img 
              src="img/l.jpg" 
              alt="Sócia Diretora" 
              class="w-full h-full rounded-full object-cover border-4 border-white shadow-xl shadow-slate-200 group-hover:scale-105 transition-transform duration-300"
            >
            <div class="absolute bottom-0 right-0 bg-brand-500 text-white p-2 rounded-full border-4 border-white shadow-lg">
              <i data-lucide="linkedin" class="w-4 h-4"></i>
            </div>
          </div>
          <h3 class="text-xl font-bold text-slate-900">António Língua</h3>
          <p class="text-brand-600 font-medium text-sm">Diretor de RH</p>
        </div>

        <!-- Sócio 3 -->
        <div class="group flex flex-col items-center">
          <div class="relative w-40 h-40 mb-6">
            <div class="absolute inset-0 bg-brand-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 scale-110"></div>
            <img 
              src="img/d.jpg" 
              alt="Sócio Operacional" 
              class="w-full h-full rounded-full object-cover border-4 border-white shadow-xl shadow-slate-200 group-hover:scale-105 transition-transform duration-300"
            >
            <div class="absolute bottom-0 right-0 bg-brand-500 text-white p-2 rounded-full border-4 border-white shadow-lg">
              <i data-lucide="linkedin" class="w-4 h-4"></i>
            </div>
          </div>
          <h3 class="text-xl font-bold text-slate-900">Dicelma Gomes</h3>
          <p class="text-brand-600 font-medium text-sm">Diretora de Analíse</p>
        </div>

         <!-- Sócio 4 -->
        <div class="group flex flex-col items-center">
          <div class="relative w-40 h-40 mb-6">
            <div class="absolute inset-0 bg-brand-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 scale-110"></div>
            <img 
              src="img/e.jpg" 
              alt="Sócio Operacional" 
              class="w-full h-full rounded-full object-cover border-4 border-white shadow-xl shadow-slate-200 group-hover:scale-105 transition-transform duration-300"
            >
            <div class="absolute bottom-0 right-0 bg-brand-500 text-white p-2 rounded-full border-4 border-white shadow-lg">
              <i data-lucide="linkedin" class="w-4 h-4"></i>
            </div>
          </div>
          <h3 class="text-xl font-bold text-slate-900">Eliane Caiombo</h3>
          <p class="text-brand-600 font-medium text-sm">Diretora Operacional</p>
        </div>

         <!-- Sócio 5 -->
        <div class="group flex flex-col items-center">
          <div class="relative w-40 h-40 mb-6">
            <div class="absolute inset-0 bg-brand-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 scale-110"></div>
            <img 
              src="img/f.jpg" 
              alt="" 
              class="w-full h-full rounded-full object-cover border-4 border-white shadow-xl shadow-slate-200 group-hover:scale-105 transition-transform duration-300"
            >
            <div class="absolute bottom-0 right-0 bg-brand-500 text-white p-2 rounded-full border-4 border-white shadow-lg">
              <i data-lucide="linkedin" class="w-4 h-4"></i>
            </div>
          </div>
          <h3 class="text-xl font-bold text-slate-900">Filodemos Jamba</h3>
          <p class="text-brand-600 font-medium text-sm">Diretor Comercial</p>
        </div>

         <!-- Sócio 6 -->
        <div class="group flex flex-col items-center">
          <div class="relative w-40 h-40 mb-6">
            <div class="absolute inset-0 bg-brand-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 scale-110"></div>
            <img 
              src="img/g.jpg" 
              alt="Sócio Operacional" 
              class="w-full h-full rounded-full object-cover border-4 border-white shadow-xl shadow-slate-200 group-hover:scale-105 transition-transform duration-300"
            >
            <div class="absolute bottom-0 right-0 bg-brand-500 text-white p-2 rounded-full border-4 border-white shadow-lg">
              <i data-lucide="linkedin" class="w-4 h-4"></i>
            </div>
          </div>
          <h3 class="text-xl font-bold text-slate-900">Geraldo Fio</h3>
          <p class="text-brand-600 font-medium text-sm">Diretor Executivo (CEO)</p>
        </div>

         <!-- Sócio 7 -->
        <div class="group flex flex-col items-center">
          <div class="relative w-40 h-40 mb-6">
            <div class="absolute inset-0 bg-brand-600 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 scale-110"></div>
            <img 
              src="img/m.jpg" 
              alt="Sócio Operacional" 
              class="w-full h-full rounded-full object-cover border-4 border-white shadow-xl shadow-slate-200 group-hover:scale-105 transition-transform duration-300"
            >
            <div class="absolute bottom-0 right-0 bg-brand-500 text-white p-2 rounded-full border-4 border-white shadow-lg">
              <i data-lucide="linkedin" class="w-4 h-4"></i>
            </div>
          </div>
          <h3 class="text-xl font-bold text-slate-900">Marina Nasu</h3>
          <p class="text-brand-600 font-medium text-sm">Vice Presidente</p>
        </div>
        
      </div>
    </div>
  `;

  return section;
}
