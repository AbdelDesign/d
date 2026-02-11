export function createTalentsModal() {
  const modalOverlay = document.createElement('div');
  modalOverlay.id = 'talents-modal';
  modalOverlay.className = 'fixed inset-0 z-[100] hidden';
  
  // Mock Data for Talents
  const talents = [
    {
      name: "Mariana Costa",
      role: "Gestora Financeira",
      image: "img/1 (1).png",
      skills: ["Contabilidade", "Excel Avançado", "Liderança"],
      experience: "8 anos"
    },
    {
      name: "João Silva",
      role: "Engenheiro Civil",
      image: "img/1 (2).png",
      skills: ["Gestão de Obras", "AutoCAD", "Orçamentos"],
      experience: "5 anos"
    },
    {
      name: "Sofia Mendes",
      role: "Especialista de Marketing",
      image: "img/1 (3).png",
      skills: ["Digital Marketing", "SEO", "Branding"],
      experience: "4 anos"
    },
    {
      name: "Pedro Santos",
      role: "Desenvolvedor Fullstack",
      image: "img/1 (4).png",
      skills: ["React", "Node.js", "AWS"],
      experience: "6 anos"
    },
    {
        name: "Cláudia Ferreira",
        role: "Diretora Comercial",
        image: "img/1 (5).png",
        skills: ["Vendas B2B", "Negociação", "CRM"],
        experience: "10 anos"
    },
    {
        name: "André Lucas",
        role: "Analista de RH",
        image: "img/1 (6).png",
        skills: ["Recrutamento", "Treinamento", "Legislação"],
        experience: "3 anos"
    }
  ];

  const talentsHTML = talents.map(talent => `
    <div class="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div class="relative mb-4">
        <img src="${talent.image}" alt="${talent.name}" class="w-full h-48 object-cover rounded-xl">
        <div class="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-green-700 flex items-center gap-1 shadow-sm">
          <i data-lucide="check-circle" class="w-3 h-3"></i> Aprovado
        </div>
      </div>
      
      <h4 class="text-lg font-bold text-slate-900">${talent.name}</h4>
      <p class="text-brand-600 font-medium text-sm mb-3">${talent.role}</p>
      
      <div class="flex flex-wrap gap-2 mb-4">
        ${talent.skills.slice(0, 2).map(skill => `
          <span class="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md font-medium">${skill}</span>
        `).join('')}
        <span class="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md font-medium">+${talent.skills.length - 2}</span>
      </div>

      <div class="mt-auto pt-4 border-t border-slate-50">
        <button onclick="window.open('https://wa.me/244943134727?text=Olá, tenho interesse no candidato(a) ${encodeURIComponent(talent.name)} - ${encodeURIComponent(talent.role)}', '_blank')" 
          class="w-full py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
          <i data-lucide="file-search" class="w-4 h-4"></i>
          Tenho interesse
        </button>
      </div>
    </div>
  `).join('');
  
  modalOverlay.innerHTML = `
    <!-- Backdrop -->
    <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity opacity-0" id="talents-backdrop"></div>
    
    <!-- Modal Panel -->
    <div class="absolute inset-0 overflow-y-auto">
      <div class="flex min-h-full items-center justify-center p-4 text-center sm:p-6">
        
        <div id="talents-panel" class="relative transform overflow-hidden rounded-3xl bg-slate-50 text-left shadow-2xl transition-all sm:w-full sm:max-w-5xl opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
          
          <!-- Header -->
          <div class="bg-white px-6 py-6 sm:px-10 border-b border-slate-100 flex justify-between items-center sticky top-0 z-10">
            <div>
              <h3 class="text-2xl font-bold text-slate-900">Talentos Aprovados</h3>
              <p class="text-slate-500 text-sm">Profissionais de alto nível prontos para contratação.</p>
            </div>
            <button id="close-talents" class="bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full p-2 transition-colors">
              <i data-lucide="x" class="w-6 h-6"></i>
            </button>
          </div>

          <!-- Grid Content -->
          <div class="p-6 sm:p-10 overflow-y-auto max-h-[80vh]">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              ${talentsHTML}
            </div>
            
            <div class="mt-10 bg-brand-50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 border border-brand-100">
              <div class="flex items-center gap-4">
                <div class="bg-brand-100 p-3 rounded-xl text-brand-600">
                  <i data-lucide="crown" class="w-8 h-8"></i>
                </div>
                <div>
                  <h4 class="font-bold text-slate-900">Quer ver mais perfis?</h4>
                  <p class="text-sm text-slate-600">Temos mais de 500 candidatos em nossa base.</p>
                </div>
              </div>
              <button onclick="window.open('https://wa.me/244944134727?text=Olá, gostaria de acesso completo ao banco de talentos.', '_blank')" 
                class="bg-brand-600 text-white font-bold py-3 px-6 rounded-xl hover:bg-brand-700 transition-colors whitespace-nowrap">
                Falar com Consultor
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  `;

  return modalOverlay;
}
