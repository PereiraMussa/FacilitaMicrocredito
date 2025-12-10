// === 1. DADOS (Mock Backend) ===
const siteData = {
    menu: [
        { name: "Home", link: "#home" },
        { name: "Sobre", link: "#about" },
        { name: "Serviços", link: "#services" },
        { name: "Preços", link: "#pricing" },
        { name: "Contato", link: "#contato" }
    ],
    features: [
        { icon: "fa-rocket", title: "Aprovação Rápida", desc: "Análise de crédito simplificada em menos de 2 horas." },
        { icon: "fa-shield-halved", title: "100% Seguro", desc: "Seus dados são criptografados e mantidos em sigilo total." },
        { icon: "fa-hand-holding-dollar", title: "Taxas Justas", desc: "Trabalhamos com as menores taxas do mercado de microcrédito." }
    ],
    services: [
        { title: "Crédito Pessoal", price: "De 500 a 5.000 MT", desc: "Ideal para cobrir despesas inesperadas ou pequenas compras.", delay: "0" },
        { title: "Micro Negócios", price: "Até 50.000 MT", desc: "Capital de giro para impulsionar seu pequeno comércio.", delay: "100" },
        { title: "Crédito Estudante", price: "Taxa Reduzida", desc: "Ajuda para pagar mensalidades ou material escolar.", delay: "200" }
    ],
    pricing: [
        { plan: "Básico", rate: "5% a.m.", range: "500 - 2.000 MT", features: ["Aprovação em 2h", "Sem fiador", "Pagamento em 15 dias"], recommended: false },
        { plan: "Padrão", rate: "3.5% a.m.", range: "2.000 - 10.000 MT", features: ["Aprovação em 4h", "Suporte VIP", "Pagamento em 30 dias"], recommended: true },
        { plan: "Empresarial", rate: "2.5% a.m.", range: "10.000+ MT", features: ["Gestor de conta", "Renovação auto", "Pagamento em 60 dias"], recommended: false }
    ]
};

document.addEventListener('DOMContentLoaded', () => {
    
    // === 2. RENDERIZAÇÃO ===
    
    // Menu
    const navContainer = document.getElementById('desktop-menu');
    const mobileNavContainer = document.getElementById('mobile-nav-links');
    
    siteData.menu.forEach(item => {
        const link = document.createElement('a');
        link.href = item.link;
        link.className = "hover:text-brand-600 transition-colors";
        link.innerText = item.name;
        navContainer.appendChild(link);

        const mLink = document.createElement('a');
        mLink.href = item.link;
        mLink.className = "block text-gray-700 dark:text-gray-200 hover:text-brand-600 p-2";
        mLink.innerText = item.name;
        mLink.addEventListener('click', () => document.getElementById('mobile-menu').classList.add('hidden'));
        mobileNavContainer.appendChild(mLink);
    });

    // Features
    const featuresGrid = document.getElementById('features-grid');
    siteData.features.forEach((feat, index) => {
        const div = document.createElement('div');
        div.className = "p-8 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-100 dark:border-gray-600 text-center corp-card";
        div.setAttribute('data-aos', 'fade-up');
        div.setAttribute('data-aos-delay', index * 100);
        
        div.innerHTML = `
            <div class="w-16 h-16 bg-brand-100 dark:bg-brand-900 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl text-brand-600">
                <i class="fa-solid ${feat.icon}"></i>
            </div>
            <h3 class="text-xl font-bold mb-3">${feat.title}</h3>
            <p class="text-gray-600 dark:text-gray-300 text-sm">${feat.desc}</p>
        `;
        featuresGrid.appendChild(div);
    });

    // Services
    const servicesGrid = document.getElementById('services-grid');
    siteData.services.forEach(serv => {
        const div = document.createElement('div');
        div.className = "bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 corp-card relative overflow-hidden group";
        div.setAttribute('data-aos', 'fade-up');
        div.setAttribute('data-aos-delay', serv.delay);

        div.innerHTML = `
            <div class="absolute top-0 right-0 w-24 h-24 bg-brand-50 dark:bg-brand-900 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
            <h3 class="text-2xl font-bold mb-2 relative z-10">${serv.title}</h3>
            <p class="text-brand-600 font-bold mb-4 relative z-10">${serv.price}</p>
            <p class="text-gray-500 dark:text-gray-400 mb-6 relative z-10">${serv.desc}</p>
            <a href="#contato" class="text-brand-600 font-semibold hover:underline relative z-10">Simular <i class="fa-solid fa-arrow-right ml-1"></i></a>
        `;
        servicesGrid.appendChild(div);
    });

    // Pricing
    const pricingGrid = document.getElementById('pricing-grid');
    siteData.pricing.forEach((plan, index) => {
        const isRec = plan.recommended;
        const div = document.createElement('div');
        div.className = `p-8 rounded-2xl border ${isRec ? 'border-brand-500 ring-4 ring-brand-500/10 relative' : 'border-gray-200 dark:border-gray-700'} bg-white dark:bg-gray-800 corp-card flex flex-col`;
        div.setAttribute('data-aos', 'flip-left');
        div.setAttribute('data-aos-delay', index * 100);

        let badge = isRec ? `<span class="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-brand-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-md">Mais Popular</span>` : '';
        let featuresList = plan.features.map(f => `<li class="flex items-center gap-2 mb-2 text-sm text-gray-600 dark:text-gray-300"><i class="fa-solid fa-check text-brand-500"></i> ${f}</li>`).join('');

        div.innerHTML = `
            ${badge}
            <h3 class="text-xl font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">${plan.plan}</h3>
            <div class="mb-6">
                <span class="text-4xl font-bold text-gray-900 dark:text-white">${plan.rate}</span>
                <span class="text-gray-400 text-sm">/juros</span>
            </div>
            <p class="mb-6 font-medium text-brand-700 dark:text-brand-400 bg-brand-50 dark:bg-brand-900/30 p-2 rounded-lg inline-block self-start">${plan.range}</p>
            <ul class="mb-8 flex-grow">
                ${featuresList}
            </ul>
            <a href="#contato" class="w-full block text-center py-3 rounded-lg font-bold transition ${isRec ? 'bg-brand-600 text-white hover:bg-brand-700' : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-gray-200'}">Escolher</a>
        `;
        pricingGrid.appendChild(div);
    });

    // === 3. LOGICA FORMULARIO ===
    const form = document.getElementById('leadForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nome = document.getElementById('nome').value;
        const profissao = document.getElementById('profissao').value;
        const cidade = document.getElementById('cidade').value;
        const bairro = document.getElementById('bairro').value;
        const contato = document.getElementById('contato-tel').value;
        const btnLoader = document.getElementById('btn-loader');
        const submitBtn = form.querySelector('button[type="submit"]');

        btnLoader.style.display = 'block';
        submitBtn.classList.add('opacity-70', 'cursor-not-allowed');
        submitBtn.querySelector('span').innerText = "Processando...";

        setTimeout(() => {
            const text = `Olá! Meu nome é *${nome}*. Sou *${profissao}*, moro em *${cidade}* (${bairro}). Gostaria de solicitar uma análise de crédito.`;
            const encodedText = encodeURIComponent(text);
            const whatsappNumber = "258845664271";

            btnLoader.style.display = 'none';
            submitBtn.classList.remove('opacity-70', 'cursor-not-allowed');
            submitBtn.querySelector('span').innerText = "Sucesso! Redirecionando...";

            window.open(`https://wa.me/${+258845664271}?text=${Precisodecredito}`, '_blank');
        }, 2000);
    });

    // === 4. DARK MODE & UI ===
    const themeToggleBtn = document.getElementById('theme-toggle');
    const html = document.documentElement;

    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        html.classList.add('dark');
    } else {
        html.classList.remove('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        html.classList.toggle('dark');
        localStorage.theme = html.classList.contains('dark') ? 'dark' : 'light';
    });

    const btnMobile = document.getElementById('mobile-menu-btn');
    const menuMobile = document.getElementById('mobile-menu');
    btnMobile.addEventListener('click', () => menuMobile.classList.toggle('hidden'));

    // === 5. AOS ANIMATION ===
    AOS.init({ once: true, offset: 100, duration: 800, easing: 'ease-out-cubic' });
});