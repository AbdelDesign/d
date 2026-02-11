export function createFooter() {
  const footer = document.createElement('footer');
  footer.id = 'contato';
  footer.className = 'bg-slate-900 text-slate-300 py-16 rounded-t-[3rem] mt-12';
  
  footer.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        
        <!-- Brand Column -->
        <div class="space-y-6">
          <div class="flex items-center gap-2 text-white">
            <span class="text-2xl font-bold tracking-tight">TalentLink <span class="text-brand-500">RH</span></span>
          </div>
          <p class="text-slate-400 text-sm leading-relaxed">
            Transformando o mercado de trabalho através da conexão inteligente entre empresas e talentos.
          </p>
          <div class="flex gap-4">
            <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors">
              <i data-lucide="facebook" class="w-5 h-5"></i>
            </a>
            <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors">
              <i data-lucide="instagram" class="w-5 h-5"></i>
            </a>
            <a href="#" class="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-brand-600 hover:text-white transition-colors">
              <i data-lucide="linkedin" class="w-5 h-5"></i>
            </a>
          </div>
        </div>

        <!-- Links -->
        <div>
          <h4 class="text-white font-bold mb-6">Links Rápidos</h4>
          <ul class="space-y-4 text-sm">
            <li><a href="#" class="hover:text-brand-400 transition-colors">Início</a></li>
            <li><a href="#servicos" class="hover:text-brand-400 transition-colors">Para Empresas</a></li>
            <li><a href="#servicos" class="hover:text-brand-400 transition-colors">Para Candidatos</a></li>
            <li><a href="#socios" class="hover:text-brand-400 transition-colors">Nossos Sócios</a></li>
          </ul>
        </div>

        <!-- Contacts -->
        <div>
          <h4 class="text-white font-bold mb-6">Contactos</h4>
          <ul class="space-y-4 text-sm">
            <li class="flex items-start gap-3">
              <i data-lucide="map-pin" class="w-5 h-5 text-brand-500 shrink-0"></i>
              <span>Benguela, Angola<br>Lobito, 28 zona Comercial</span>
            </li>
            <li class="flex items-center gap-3">
              <i data-lucide="phone" class="w-5 h-5 text-brand-500 shrink-0"></i>
              <span>+244 943 134 727</span>
            </li>
            <li class="flex items-center gap-3">
              <i data-lucide="mail" class="w-5 h-5 text-brand-500 shrink-0"></i>
              <span>contato@TalentLinkRH.com</span>
            </li>
          </ul>
        </div>

        <!-- Newsletter / CTA -->
        <div>
          <h4 class="text-white font-bold mb-6">Atendimento</h4>
          <p class="text-sm text-slate-400 mb-4">Segunda a Sexta: 8h às 17h</p>
          <button onclick="document.getElementById('btn-recrutamento-header').click()" class="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
            <i data-lucide="briefcase" class="w-4 h-4"></i>
            Cadastrar Currículo
          </button>
        </div>

      </div>

      <div class="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-xs text-slate-500">© 2026 TalentLink RH. Todos os direitos reservados.</p>
        <div class="flex gap-6 text-xs text-slate-500">
          <a href="#" class="hover:text-white transition-colors">Privacidade</a>
          <a href="#" class="hover:text-white transition-colors">Termos</a>
        </div>
      </div>
    </div>
  `;

  return footer;
}
