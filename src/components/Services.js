export function createServices() {
  const section = document.createElement('section');
  section.id = 'servicos';
  section.className = 'py-24 bg-slate-50';
  
  section.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-3xl mx-auto mb-20">
        <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Soluções para todos os objetivos</h2>
        <p class="text-lg text-slate-600">Seja você uma empresa buscando liderança ou um jovem talento buscando a primeira oportunidade.</p>
      </div>

      <div class="grid md:grid-cols-2 gap-8 lg:gap-12">
        <!-- Card Empresas -->
        <div class="group bg-white rounded-[2rem] p-8 lg:p-12 shadow-soft hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col">
          <div class="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-slate-900/20 group-hover:scale-110 transition-transform">
            <i data-lucide="building" class="w-8 h-8"></i>
          </div>
          <h3 class="text-2xl font-bold text-slate-900 mb-4">Para Empresas</h3>
          <p class="text-slate-600 mb-8 leading-relaxed">
            Acesso imediato ao nosso banco de talentos de elite. Profissionais já entrevistados, testados e aprovados com o selo de qualidade .
          </p>
          
          <!-- Preview de Talentos (Miniatura) -->
          <div class="flex -space-x-4 mb-8 pl-4">
            <img class="w-12 h-12 rounded-full border-2 border-white object-cover" src="img/a.jpg" alt="Talento">
            <img class="w-12 h-12 rounded-full border-2 border-white object-cover" src="img/f.jpg" alt="Talento">
            <img class="w-12 h-12 rounded-full border-2 border-white object-cover" src="img/g.jpg" alt="Talento">
            <div class="w-12 h-12 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">+50</div>
          </div>

          <ul class="space-y-4 mb-10 flex-grow">
            <li class="flex items-center gap-3 text-slate-700 font-medium">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600"></i> Profissionais Verificados
            </li>
            <li class="flex items-center gap-3 text-slate-700 font-medium">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600"></i> Disponibilidade Imediata
            </li>
            <li class="flex items-center gap-3 text-slate-700 font-medium">
              <i data-lucide="check-circle-2" class="w-5 h-5 text-green-600"></i> Garantia de Qualidade
            </li>
          </ul>
          
          <button id="btn-view-talents" class="w-full py-4 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-all hover:-translate-y-1 shadow-lg shadow-slate-900/20 flex items-center justify-center gap-2">
            <i data-lucide="users" class="w-5 h-5"></i>
            Ver Recrutados Aprovados
          </button>
        </div>

        <!-- Card Candidatos -->
        <div class="group bg-brand-600 rounded-[2rem] p-8 lg:p-12 shadow-xl shadow-brand-500/20 text-white relative overflow-hidden flex flex-col">
          <!-- Decorative Circles -->
          <div class="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          
          <div class="relative z-10 flex flex-col h-full">
            <div class="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center text-white mb-8 border border-white/20 group-hover:scale-110 transition-transform">
              <i data-lucide="user" class="w-8 h-8"></i>
            </div>
            <h3 class="text-2xl font-bold mb-4">Para Candidatos</h3>
            <p class="text-brand-100 mb-8 leading-relaxed">
              Sua carreira merece destaque. Cadastre seu currículo em nossa plataforma e seja visto pelas maiores empresas do mercado.
            </p>
            <ul class="space-y-4 mb-10 flex-grow">
              <li class="flex items-center gap-3 text-white font-medium">
                <div class="bg-white/20 p-1 rounded-full"><i data-lucide="check" class="w-3 h-3"></i></div>
                Análise de perfil com IA
              </li>
              <li class="flex items-center gap-3 text-white font-medium">
                <div class="bg-white/20 p-1 rounded-full"><i data-lucide="check" class="w-3 h-3"></i></div>
                Feedback rápido via WhatsApp
              </li>
              <li class="flex items-center gap-3 text-white font-medium">
                <div class="bg-white/20 p-1 rounded-full"><i data-lucide="check" class="w-3 h-3"></i></div>
                Vagas exclusivas
              </li>
            </ul>
            <button id="btn-card-candidato" class="w-full py-4 rounded-xl bg-white text-brand-600 font-bold hover:bg-brand-50 transition-colors shadow-lg">
              Cadastrar Currículo Agora
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  return section;
}
