import { createIcons, icons } from 'lucide';
import { createHeader } from './components/Header.js';
import { createHero } from './components/Hero.js';
import { createServices } from './components/Services.js';
import { createPartners } from './components/Partners.js';
import { createFooter } from './components/Footer.js';
import { createRecruitmentModal } from './components/RecruitmentModal.js';
import { createTalentsModal } from './components/TalentsModal.js';
import { createSplashScreen } from './components/SplashScreen.js'; // Import Splash
import './style.css';

const app = document.querySelector('#app');

// 1. Adicionar Splash Screen PRIMEIRO
const splashScreen = createSplashScreen();
app.appendChild(splashScreen);

// Lógica para remover a Splash Screen após 5 segundos
setTimeout(() => {
  splashScreen.classList.add('opacity-0'); // Fade out visual
  setTimeout(() => {
    splashScreen.remove(); // Remover do DOM
  }, 700); // Esperar a transição CSS terminar
}, 5000); // 5 segundos de espera

// 2. Construir o resto do site (que ficará "atrás" da splash screen carregando)
app.appendChild(createHeader());

const main = document.createElement('main');
main.appendChild(createHero());
main.appendChild(createServices());
main.appendChild(createPartners());

app.appendChild(main);
app.appendChild(createFooter());
app.appendChild(createRecruitmentModal());
app.appendChild(createTalentsModal());

// Initialize Icons
createIcons({ icons });

// --- Lógica dos Modais (Mantida igual) ---

// Recruitment Modal Logic
const recModal = document.getElementById('recruitment-modal');
const recBackdrop = document.getElementById('modal-backdrop');
const recPanel = document.getElementById('modal-panel');
const openRecBtns = [
  document.getElementById('btn-recrutamento-header'),
  document.getElementById('btn-recrutamento-mobile'),
  document.getElementById('btn-hero-recrutamento'),
  document.getElementById('btn-card-candidato')
];
const closeRecBtn = document.getElementById('close-modal');

function openRecModal() {
  if(!recModal) return;
  recModal.classList.remove('hidden');
  setTimeout(() => {
    recBackdrop.classList.remove('opacity-0');
    recPanel.classList.remove('opacity-0', 'translate-y-4', 'sm:translate-y-0', 'sm:scale-95');
    recPanel.classList.add('translate-y-0', 'scale-100');
  }, 10);
  document.body.style.overflow = 'hidden';
}

function closeRecModal() {
  if(!recModal) return;
  recBackdrop.classList.add('opacity-0');
  recPanel.classList.add('opacity-0', 'translate-y-4', 'sm:translate-y-0', 'sm:scale-95');
  recPanel.classList.remove('translate-y-0', 'scale-100');
  
  setTimeout(() => {
    recModal.classList.add('hidden');
    document.body.style.overflow = '';
    resetForm();
  }, 300);
}

openRecBtns.forEach(btn => {
  if(btn) btn.addEventListener('click', (e) => {
    e.preventDefault();
    openRecModal();
  });
});

if(closeRecBtn) closeRecBtn.addEventListener('click', closeRecModal);
if(recBackdrop) recBackdrop.addEventListener('click', closeRecModal);

// Talents Modal Logic
const talentModal = document.getElementById('talents-modal');
const talentBackdrop = document.getElementById('talents-backdrop');
const talentPanel = document.getElementById('talents-panel');
const openTalentBtn = document.getElementById('btn-view-talents');
const closeTalentBtn = document.getElementById('close-talents');

function openTalentModal() {
  if(!talentModal) return;
  talentModal.classList.remove('hidden');
  setTimeout(() => {
    talentBackdrop.classList.remove('opacity-0');
    talentPanel.classList.remove('opacity-0', 'translate-y-4', 'sm:translate-y-0', 'sm:scale-95');
    talentPanel.classList.add('translate-y-0', 'scale-100');
  }, 10);
  document.body.style.overflow = 'hidden';
}

function closeTalentModal() {
  if(!talentModal) return;
  talentBackdrop.classList.add('opacity-0');
  talentPanel.classList.add('opacity-0', 'translate-y-4', 'sm:translate-y-0', 'sm:scale-95');
  talentPanel.classList.remove('translate-y-0', 'scale-100');
  
  setTimeout(() => {
    talentModal.classList.add('hidden');
    document.body.style.overflow = '';
  }, 300);
}

if(openTalentBtn) {
  openTalentBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openTalentModal();
  });
}

if(closeTalentBtn) closeTalentBtn.addEventListener('click', closeTalentModal);
if(talentBackdrop) talentBackdrop.addEventListener('click', closeTalentModal);

// Form & Upload UX
const photoInput = document.getElementById('photo-input');
const photoPreview = document.getElementById('photo-preview');
const photoPlaceholder = document.getElementById('photo-placeholder');

if(photoInput) {
  photoInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        photoPreview.src = e.target.result;
        photoPreview.classList.remove('hidden');
        photoPlaceholder.classList.add('hidden');
      }
      reader.readAsDataURL(e.target.files[0]);
    }
  });
}

const cvInput = document.getElementById('cv-upload');
const fileNameDisplay = document.getElementById('file-name');

if(cvInput) {
  cvInput.addEventListener('change', (e) => {
    if(e.target.files.length > 0) {
      fileNameDisplay.textContent = e.target.files[0].name;
      fileNameDisplay.className = "text-sm text-brand-600 font-bold mt-1";
    }
  });
}

// Analysis Simulation
const form = document.getElementById('recruitment-form');
const analysisView = document.getElementById('analysis-view');
const resultView = document.getElementById('result-view');
const progressBar = document.getElementById('progress-bar');
const stepText = document.getElementById('analysis-step');
const whatsappBtn = document.getElementById('btn-whatsapp-final');

let formDataCache = {};

function resetForm() {
  if(!form) return;
  form.classList.remove('hidden');
  analysisView.classList.add('hidden');
  resultView.classList.add('hidden');
  form.reset();
  if(photoPreview) photoPreview.classList.add('hidden');
  if(photoPlaceholder) photoPlaceholder.classList.remove('hidden');
  if(fileNameDisplay) {
    fileNameDisplay.textContent = "Nenhum arquivo selecionado";
    fileNameDisplay.className = "text-xs text-slate-400 mt-1";
  }
}

if(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    formDataCache = {
      name: document.getElementById('fullname').value,
      phone: document.getElementById('phone').value,
      email: document.getElementById('email').value,
      skills: document.getElementById('skills').value,
      hasCv: cvInput.files.length > 0,
      hasPhoto: photoInput.files.length > 0
    };

    form.classList.add('hidden');
    analysisView.classList.remove('hidden');
    simulateAnalysis();
  });
}

function simulateAnalysis() {
  let progress = 0;
  const steps = [
    "Conectando servidor seguro...",
    "Lendo currículo...",
    "Identificando competências...",
    "Calculando compatibilidade...",
    "Gerando resultado..."
  ];

  const interval = setInterval(() => {
    progress += 2; 
    if(progressBar) progressBar.style.width = `${progress}%`;
    
    const stepIndex = Math.floor((progress / 100) * steps.length);
    if (steps[stepIndex] && stepText) stepText.textContent = steps[stepIndex];

    if (progress >= 100) {
      clearInterval(interval);
      showResult();
    }
  }, 60); 
}

function showResult() {
  analysisView.classList.add('hidden');
  resultView.classList.remove('hidden');

  const isApproved = formDataCache.skills.length > 5;
  
  const resultTitle = document.getElementById('result-title');
  const whatsappBtn = document.getElementById('btn-whatsapp-final');
  const iconContainer = document.getElementById('result-icon-container');

  if (isApproved) {
    iconContainer.className = "mx-auto w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6 animate-bounce";
    iconContainer.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`;
    
    resultTitle.textContent = "Perfil Pré-Aprovado!";
    resultTitle.className = "text-2xl font-bold text-green-700 mb-2";
    
    whatsappBtn.className = "w-full flex items-center justify-center gap-3 py-4 px-4 rounded-xl shadow-lg shadow-green-500/20 text-base font-bold text-white bg-green-600 hover:bg-green-700 transition-all hover:-translate-y-1";
  } else {
    iconContainer.className = "mx-auto w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center mb-6";
    iconContainer.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-orange-600"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`;
    
    resultTitle.textContent = "Análise Pendente";
    resultTitle.className = "text-2xl font-bold text-orange-700 mb-2";
    
    whatsappBtn.className = "w-full flex items-center justify-center gap-3 py-4 px-4 rounded-xl shadow-lg shadow-orange-500/20 text-base font-bold text-white bg-orange-600 hover:bg-orange-700 transition-all hover:-translate-y-1";
  }

  whatsappBtn.onclick = () => sendToWhatsApp(isApproved);
}

function sendToWhatsApp(isApproved) {
  const status = isApproved ? "✅ PRÉ-APROVADO (Sistema)" : "⚠️ ANÁLISE MANUAL";
  
  const message = `
*CANDIDATURA VIA SITE - TalentLink RH*
--------------------------------
*Status:* ${status}
--------------------------------
👤 *Nome:* ${formDataCache.name}
📞 *Contato:* ${formDataCache.phone}
📧 *Email:* ${formDataCache.email}
🛠 *Habilidades:* ${formDataCache.skills}

📎 *ARQUIVOS:*
Estou enviando minha *FOTO* e *CURRÍCULO (PDF)* logo abaixo desta mensagem.
--------------------------------
  `.trim();

  const encodedMessage = encodeURIComponent(message);
  const phoneNumber = "244943134727";
  
  window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// Mobile Menu Logic
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const closeMobileMenu = document.getElementById('close-mobile-menu');
const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];

function toggleMobileMenu() {
  if(!mobileMenu) return;
  const isClosed = mobileMenu.classList.contains('translate-x-full');
  if (isClosed) {
    mobileMenu.classList.remove('translate-x-full');
    document.body.style.overflow = 'hidden';
  } else {
    mobileMenu.classList.add('translate-x-full');
    document.body.style.overflow = '';
  }
}

if(mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileMenu);
if(closeMobileMenu) closeMobileMenu.addEventListener('click', toggleMobileMenu);
mobileLinks.forEach(link => link.addEventListener('click', toggleMobileMenu));
