export function createHero() {
  const section = document.createElement('section');
  section.className = 'relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden';
  
  section.innerHTML = `
    <!-- Background Decor -->
    <div class="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-bl from-brand-50 to-white opacity-50 blur-3xl rounded-bl-[100px]"></div>
    <div class="absolute bottom-0 left-0 -z-10 w-1/3 h-2/3 bg-gradient-to-tr from-blue-50 to-white opacity-50 blur-3xl rounded-tr-[100px]"></div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        <!-- Left Content -->
        <div class="max-w-2xl fade-in-up">
          <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-8">
            <span class="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            Recrutamento Inteligente
          </div>
          
          <h1 class="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight mb-8 leading-[1.1]">
            Encontre o talento <br>
            <span class="text-transparent bg-clip-text bg-gradient-brand">que define o futuro.</span>
          </h1>
          
          <p class="text-lg text-slate-600 mb-10 leading-relaxed max-w-lg">
            A TalentLink RH conecta empresas visionárias a profissionais excepcionais. Simplificamos o processo de contratação com tecnologia e análise humana.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4">
            <button id="btn-hero-recrutamento" class="bg-brand-600 hover:bg-brand-700 text-white text-base font-bold px-8 py-4 rounded-xl shadow-xl shadow-brand-500/30 transition-all hover:-translate-y-1 hover:shadow-brand-500/40 flex items-center justify-center gap-2">
              <i data-lucide="user-plus" class="w-5 h-5"></i>
              Cadastrar Currículo
            </button>
            <a href="#servicos" class="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-base font-bold px-8 py-4 rounded-xl transition-all hover:border-slate-300 flex items-center justify-center">
              Sou uma Empresa
            </a>
          </div>

          <div class="mt-12 flex items-center gap-4 text-sm font-medium text-slate-500">
            <div class="flex -space-x-3">
              <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="img/a.jpg">
              <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="img/f.jpg" alt="User">
              <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="img/g.jpg" alt="User">
              <div class="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs text-slate-600 font-bold">+2k</div>
            </div>
            <p>Profissionais já contratados este mês.</p>
          </div>
        </div>

        <!-- Right Image/Illustration -->
        <div class="relative lg:h-[600px] w-full flex items-center justify-center fade-in-up delay-200">
          <div class="relative w-full max-w-md aspect-square lg:aspect-auto lg:h-full bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="img/16 anos.jpg" 
              alt="Professional" 
              class="w-full h-full object-cover"
            >
            
            <!-- Floating Card 1 -->
            <div class="absolute bottom-8 left-8 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-white/50 animate-float">
              <div class="flex items-center gap-3">
                <div class="bg-green-100 p-2 rounded-lg text-green-600">
                  <i data-lucide="check-circle-2" class="w-6 h-6"></i>
                </div>
                <div>
                  <p class="text-xs text-slate-500 font-bold uppercase">Status</p>
                  <p class="text-sm font-bold text-slate-900">Candidato Aprovado</p>
                </div>
              </div>
            </div>

            <!-- Floating Card 2 -->
            <div class="absolute top-12 right-8 bg-white/90 backdrop-blur p-4 rounded-2xl shadow-lg border border-white/50 animate-float" style="animation-delay: 2s;">
              <div class="flex items-center gap-3">
                <div class="bg-brand-100 p-2 rounded-lg text-brand-600">
                  <i data-lucide="file-text" class="w-6 h-6"></i>
                </div>
                <div>
                  <p class="text-xs text-slate-500 font-bold uppercase">Novo CV</p>
                  <p class="text-sm font-bold text-slate-900">Análise em andamento</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  `;

  return section;
}
