export function createSplashScreen() {
  const splash = document.createElement('div');
  splash.id = 'splash-screen';
  splash.className = 'fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center transition-opacity duration-700';
  
  splash.innerHTML = `
    <div class="relative flex flex-col items-center">
      <!-- Logo Container com Animação -->
      <div class="mb-8 animate-pulse">
        <img 
          src="img/logo.jpg" 
          alt="TalentLink RH Logo" 
          class="h-24 w-auto object-contain"
        >
      </div>
      
      <!-- Loading Indicator -->
      <div class="w-48 h-1 bg-slate-100 rounded-full overflow-hidden">
        <div class="h-full bg-brand-500 animate-[loading_5s_ease-in-out_forwards]"></div>
      </div>
      
      <p class="mt-4 text-slate-400 text-sm font-medium tracking-widest =REPLACE(LOWER(A1), 1, 1, UPPER(LEFT(A1, 1)))">Seja Bem-Vindo a TalentLink RH</p>
    </div>

    <style>
      @keyframes loading {
        0% { width: 0%; }
        100% { width: 100%; }
      }
    </style>
  `;

  return splash;
}
