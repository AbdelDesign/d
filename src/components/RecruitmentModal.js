export function createRecruitmentModal() {
  const modalOverlay = document.createElement('div');
  modalOverlay.id = 'recruitment-modal';
  modalOverlay.className = 'fixed inset-0 z-[100] hidden';
  
  modalOverlay.innerHTML = `
    <!-- Backdrop with Blur -->
    <div class="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity opacity-0" id="modal-backdrop"></div>
    
    <!-- Modal Panel -->
    <div class="absolute inset-0 overflow-y-auto">
      <div class="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
        
        <div id="modal-panel" class="relative transform overflow-hidden rounded-3xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-2xl opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95">
          
          <!-- Header Visual -->
          <div class="bg-gradient-brand px-6 py-6 sm:px-10 flex justify-between items-start relative overflow-hidden">
            <div class="absolute inset-0 bg-[url('')] opacity-10"></div>
            <div class="relative z-10">
              <h3 class="text-2xl font-bold text-white mb-1">Ficha de Inscrição</h3>
              <p class="text-brand-100 text-sm">Preencha seus dados para análise de perfil.</p>
            </div>
            <button id="close-modal" class="relative z-10 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors backdrop-blur-sm">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Form Content -->
          <div class="px-6 py-8 sm:px-10 bg-white">
            <form id="recruitment-form" class="space-y-6">
              
              <!-- Photo Upload Area -->
              <div class="flex justify-center mb-8">
                <div class="relative group">
                   <div class="w-32 h-32 rounded-full bg-slate-100 border-4 border-white shadow-lg overflow-hidden flex items-center justify-center relative">
                      <img id="photo-preview" src="" class="w-full h-full object-cover hidden">
                      <i data-lucide="user" class="w-12 h-12 text-slate-300" id="photo-placeholder"></i>
                   </div>
                   <label for="photo-input" class="absolute bottom-0 right-0 bg-brand-600 text-white p-2.5 rounded-full shadow-md cursor-pointer hover:bg-brand-700 transition-colors">
                      <i data-lucide="camera" class="w-4 h-4"></i>
                      <input type="file" id="photo-input" class="hidden" accept="image/*">
                   </label>
                </div>
                <p class="absolute mt-36 text-xs text-slate-400 font-medium">Sua Foto de Perfil</p>
              </div>

              <div class="grid md:grid-cols-2 gap-6">
                <div class="space-y-2">
                  <label class="text-sm font-bold text-slate-700 ml-1">Nome Completo</label>
                  <input type="text" id="fullname" required class="input-modern" placeholder="Seu nome">
                </div>
                <div class="space-y-2">
                  <label class="text-sm font-bold text-slate-700 ml-1">Telefone / WhatsApp</label>
                  <input type="tel" id="phone" required class="input-modern" placeholder="9XX XXX XXX">
                </div>
              </div>

              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700 ml-1">Email Profissional</label>
                <input type="email" id="email" required class="input-modern" placeholder="exemplo@email.com">
              </div>

              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700 ml-1">Suas Habilidades</label>
                <textarea id="skills" rows="3" required class="input-modern resize-none" placeholder="Ex: Vendas, Excel, Inglês, Gestão de Pessoas..."></textarea>
              </div>

              <!-- PDF Upload -->
              <div class="space-y-2">
                <label class="text-sm font-bold text-slate-700 ml-1">Currículo (PDF)</label>
                <label for="cv-upload" class="flex flex-col items-center justify-center w-full h-28 border-2 border-slate-200 border-dashed rounded-2xl cursor-pointer bg-slate-50 hover:bg-brand-50 hover:border-brand-300 transition-all group">
                    <div class="flex flex-col items-center justify-center pt-5 pb-6">
                        <div class="bg-white p-2 rounded-full shadow-sm mb-2 group-hover:scale-110 transition-transform">
                          <i data-lucide="file-up" class="w-6 h-6 text-brand-500"></i>
                        </div>
                        <p class="text-sm text-slate-500 font-medium group-hover:text-brand-600">Clique para anexar o PDF</p>
                        <p id="file-name" class="text-xs text-slate-400 mt-1">Nenhum arquivo selecionado</p>
                    </div>
                    <input id="cv-upload" type="file" class="hidden" accept=".pdf,.doc,.docx" />
                </label>
              </div>

              <div class="pt-4">
                <button type="submit" class="w-full flex justify-center items-center gap-2 py-4 px-4 rounded-xl shadow-lg shadow-brand-500/30 text-base font-bold text-white bg-brand-600 hover:bg-brand-700 transition-all hover:-translate-y-1">
                  <span>Enviar para Análise</span>
                  <i data-lucide="send" class="w-4 h-4"></i>
                </button>
                <p class="text-center text-xs text-slate-400 mt-4">
                  Ao enviar, você concorda com a análise automática dos seus dados.
                </p>
              </div>
            </form>

            <!-- Analysis View -->
            <div id="analysis-view" class="hidden py-12 text-center">
              <div class="relative w-24 h-24 mx-auto mb-8">
                <div class="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                <div class="absolute inset-0 border-4 border-brand-500 rounded-full border-t-transparent animate-spin"></div>
                <div class="absolute inset-0 flex items-center justify-center">
                  <i data-lucide="cpu" class="w-8 h-8 text-brand-500"></i>
                </div>
              </div>
              <h3 class="text-2xl font-bold text-slate-900 mb-2">Analisando Perfil...</h3>
              <p id="analysis-step" class="text-slate-500 font-medium">Conectando ao banco de dados...</p>
              
              <div class="mt-8 max-w-xs mx-auto bg-slate-100 rounded-full h-2 overflow-hidden">
                <div id="progress-bar" class="bg-brand-500 h-2 rounded-full transition-all duration-300" style="width: 0%"></div>
              </div>
            </div>

            <!-- Result View -->
            <div id="result-view" class="hidden py-8 text-center">
               <div id="result-icon-container" class="mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6 animate-bounce">
                  <i data-lucide="check-circle-2" class="w-10 h-10 text-green-600"></i>
               </div>
               
               <h3 id="result-title" class="text-2xl font-bold text-slate-900 mb-2">Pré-Aprovado!</h3>
               <div class="bg-slate-50 p-4 rounded-xl mb-6 text-left border border-slate-100">
                 <p class="text-sm text-slate-600 mb-2 font-bold">Próximo Passo:</p>
                 <p id="result-message" class="text-sm text-slate-600 leading-relaxed">
                   Seu perfil tem compatibilidade. Para finalizar, clique no botão abaixo para abrir o WhatsApp. 
                   <span class="block mt-2 font-semibold text-brand-600">⚠️ Importante: Anexe seu PDF e Foto na conversa que irá abrir.</span>
                 </p>
               </div>
               
               <button id="btn-whatsapp-final" class="w-full flex items-center justify-center gap-3 py-4 px-4 rounded-xl shadow-lg shadow-green-500/20 text-base font-bold text-white bg-green-600 hover:bg-green-700 transition-all hover:-translate-y-1">
                  <i data-lucide="message-circle" class="w-5 h-5"></i>
                  Enviar aos Recrutadores
               </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  `;

  return modalOverlay;
}
