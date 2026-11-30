document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar & Menu Mobile
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      mobileToggle.classList.toggle('active', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        mobileToggle.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Fallback Automático para Imagens Externas
  const fallbackSvg = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#211613"/>
          <stop offset="100%" stop-color="#451A25"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <circle cx="300" cy="180" r="44" fill="#F59E0B" opacity="0.25"/>
      <text x="300" y="255" fill="#FBBF24" font-family="sans-serif" font-size="16" font-weight="600" text-anchor="middle">Doce Nocturna • Alta Confeitaria</text>
    </svg>`
  );

  function bindImageFallback(root = document) {
    root.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = 'true';
      img.addEventListener('error', () => {
        if (img.src !== fallbackSvg) {
          img.src = fallbackSvg;
        }
      });
    });
  }
  bindImageFallback();

  // 3. Animações GSAP com Fallback Seguro
  const hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap) {
    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.from('.hero-stagger', {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.11,
      ease: 'power3.out'
    });

    gsap.from('.hero-visual-anim', {
      scale: 0.94,
      opacity: 0,
      duration: 1,
      delay: 0.2,
      ease: 'power3.out'
    });

    gsap.to('.float-core', {
      y: -6,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    gsap.to('.float-node-1', {
      y: 7,
      duration: 2.3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      gsap.utils.toArray('.reveal-up').forEach((elem) => {
        gsap.from(elem, {
          scrollTrigger: {
            trigger: elem,
            start: 'top 88%',
            toggleActions: 'play none none none'
          },
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out'
        });
      });
    }
  }

  // 4. Abas Interativas & 4 Categorias Exclusivas na Sidebar da Vitrine
  const menuData = [
    {
      title: 'Entremets & Tortas Autorais',
      subtitle: 'Disponíveis em porção individual ou formato inteiro para celebrações',
      badge: 'Coleção de Outono',
      rows: [
        { img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=200&q=80', name: 'Entremet Nocturna 70% & Flor de Sal', desc: 'Mousse de cacau intenso, núcleo de caramelo toffee e crocância de feuilletine', price: 'R$ 34 / 195', tag: 'Assinatura' },
        { img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=200&q=80', name: 'Tartelete Framboesa & Pistache Siciliano', desc: 'Pâte sucrée amanteigada, praliné de pistache torrado e framboesas frescas', price: 'R$ 32 / 180', tag: 'Mais Pedido' },
        { img: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=200&q=80', name: 'Gâteau Opéra de Café Cerrado & Avelã', desc: 'Biscuit joconde embebido em espresso, creme de manteiga e ganache meio amarga', price: 'R$ 30 / 175', tag: 'Clássico' },
        { img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=200&q=80', name: 'Pavlova de Baunilha do Cerrado & Hibisco', desc: 'Suspiro crocante por fora e macio por dentro, chantilly de fava e compota ácida', price: 'R$ 29 / 165', tag: 'Sem Glúten' }
      ]
    },
    {
      title: 'Viennoiserie, Folhados & Choux',
      subtitle: 'Laminação artesanal em 27 camadas assada duas vezes ao dia',
      badge: 'Fornadas 09h & 15h',
      rows: [
        { img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=200&q=80', name: 'Croissant de Manteiga de Primeira Qualidade', desc: 'Fermentação natural de 48h, casca dourada crocante e miolo aerado', price: 'R$ 18', tag: 'Fornada Quente' },
        { img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=200&q=80', name: 'Pain au Chocolat Origem Bahia 70%', desc: 'Massa folhada clássica recheada com duas barras de chocolate amargo da casa', price: 'R$ 22', tag: 'Favorito' },
        { img: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=200&q=80', name: 'Paris-Brest de Praliné de Avelã', desc: 'Massa choux coroada com amêndoas laminadas e creme mousseline intenso', price: 'R$ 28', tag: 'Assinatura' },
        { img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=200&q=80', name: 'Mille-Feuille de Baunilha & Caramelo', desc: 'Três lâminas caramelizadas montadas na hora com creme leve de fava', price: 'R$ 31', tag: 'Montado na Hora' }
      ]
    },
    {
      title: 'Bombons Autorais & Caixas Presenteáveis',
      subtitle: 'Pintados à mão com manteiga de cacau colorida naturalmente',
      badge: 'Chocolateria Fina',
      rows: [
        { img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=200&q=80', name: 'Coffret Degustação (16 Bombons)', desc: 'Seleção completa: caramelo salgado, maracujá, gianduia, café, cumaru e framboesa', price: 'R$ 132', tag: 'Presente' },
        { img: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=200&q=80', name: 'Caixa de Macarons Parisienses (12 un.)', desc: 'Casquinhas delicadas de farinha de amêndoas com ganaches de frutas e especiarias', price: 'R$ 94', tag: 'Sem Glúten' },
        { img: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=200&q=80', name: 'Tablete Recheado Pistache & Kataifi', desc: 'Chocolate ao leite 45% cacau com pasta pura de pistache e massa crocante', price: 'R$ 58', tag: 'Edição Limitada' },
        { img: 'https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=200&q=80', name: 'Trufas Rústicas de Cacau & Conhaque', desc: 'Ganache cremosa finalizada em cacau alcalino 100% (caixa com 9 unidades)', price: 'R$ 76', tag: 'Intenso' }
      ]
    },
    {
      title: 'Bar de Cafés Especiais, Matcha & Infusões',
      subtitle: 'Curadoria de bebidas pensada para harmonizar com cada sobremesa',
      badge: 'Salão de Chá',
      rows: [
        { img: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=200&q=80', name: 'Espresso Microlote Alta Mogiana', desc: 'Notas sensoriais de chocolate ao leite, caramelo e castanhas torradas', price: 'R$ 12', tag: 'Torra Fresca' },
        { img: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=200&q=80', name: 'Chocolat Chaud Parisiense 70%', desc: 'Chocolate derretido na hora com creme fresco e chantilly leve sem açúcar', price: 'R$ 26', tag: 'Assinatura' },
        { img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=200&q=80', name: 'Matcha Latte Cerimonial Uji', desc: 'Chá verde japonês batido no chasen com leite vaporizado cremoso', price: 'R$ 24', tag: 'Antioxidante' },
        { img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=200&q=80', name: 'Infusão Gelada de Hibisco, Laranja & Canela', desc: 'Preparada a frio por 12 horas com xarope artesanal de baunilha', price: 'R$ 19', tag: 'Refrescante' }
      ]
    }
  ];

  const tabCards = document.querySelectorAll('.tab-card');
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  const showcaseContent = document.getElementById('showcaseContent');

  function renderMenuTab(idx) {
    const data = menuData[idx];
    if (!data || !showcaseContent) return;

    const topTabIdx = idx === 3 ? 2 : idx;
    tabCards.forEach(c => {
      const isMatch = Number(c.dataset.tab) === topTabIdx;
      c.classList.toggle('active', isMatch);
      c.setAttribute('aria-selected', String(isMatch));
    });

    sidebarItems.forEach((s) => {
      const isMatch = Number(s.dataset.tab) === idx;
      s.classList.toggle('active', isMatch);
    });

    const html = `
      <div class="app-content__header">
        <div>
          <h4>${data.title}</h4>
          <p>${data.subtitle}</p>
        </div>
        <span class="status-pill">${data.badge}</span>
      </div>
      <div class="token-table">
        ${data.rows.map(r => `
          <div class="token-row">
            <img class="dish-thumb" src="${r.img}" alt="${r.name}" loading="lazy" />
            <div>
              <strong>${r.name}</strong>
              <span class="dish-sub">${r.desc}</span>
            </div>
            <span class="token-val">${r.price}</span>
            <span class="token-tag">${r.tag}</span>
          </div>
        `).join('')}
      </div>
    `;

    if (hasGsap) {
      gsap.to(showcaseContent, {
        opacity: 0,
        y: 6,
        duration: 0.14,
        onComplete: () => {
          showcaseContent.innerHTML = html;
          bindImageFallback(showcaseContent);
          gsap.to(showcaseContent, { opacity: 1, y: 0, duration: 0.22 });
        }
      });
    } else {
      showcaseContent.innerHTML = html;
      bindImageFallback(showcaseContent);
    }
  }

  tabCards.forEach((card) => {
    card.addEventListener('click', () => renderMenuTab(Number(card.dataset.tab)));
  });

  sidebarItems.forEach((item) => {
    item.addEventListener('click', () => renderMenuTab(Number(item.dataset.tab)));
  });

  // 5. Sistema de Encomendas Completo + Máscara Telefone + localStorage + Focus Trap
  const STORAGE_KEY = 'doce_nocturna_pedido_ativo_v1';
  const resForm = document.getElementById('reservationForm');
  const resName = document.getElementById('resName');
  const resPhone = document.getElementById('resPhone');
  const resDate = document.getElementById('resDate');
  const resTime = document.getElementById('resTime');
  const resGuests = document.getElementById('resGuests');
  const resNotes = document.getElementById('resNotes');
  const submitReservationBtn = document.getElementById('submitReservationBtn');

  const confirmationBox = document.getElementById('confirmationBox');
  const confirmCode = document.getElementById('confirmCode');
  const confirmTitle = document.getElementById('confirmTitle');
  const confirmMessage = document.getElementById('confirmMessage');
  const confirmNote = document.getElementById('confirmNote');
  const editReservationBtn = document.getElementById('editReservationBtn');
  const cancelReservationBtn = document.getElementById('cancelReservationBtn');

  const reservationModal = document.getElementById('reservationModal');
  const modalCard = document.getElementById('modalCard');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalDoneBtn = document.getElementById('modalDoneBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const summaryName = document.getElementById('summaryName');
  const summaryPhone = document.getElementById('summaryPhone');
  const summaryDateTime = document.getElementById('summaryDateTime');
  const summaryGuests = document.getElementById('summaryGuests');
  const summaryNotesRow = document.getElementById('summaryNotesRow');
  const summaryNotes = document.getElementById('summaryNotes');
  const summaryCode = document.getElementById('summaryCode');

  let lastFocusedElement = null;

  if (resDate) {
    const today = new Date().toISOString().split('T')[0];
    resDate.value = today;
    resDate.min = today;
  }

  if (resPhone) {
    resPhone.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').slice(0, 11);
      if (v.length > 6) {
        v = v.replace(/^(\d{2})(\d{5})(\d{0,4}).*/, '($1) $2-$3');
      } else if (v.length > 2) {
        v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
      } else if (v.length > 0) {
        v = v.replace(/^(\d*)/, '($1');
      }
      e.target.value = v;
    });
  }

  function formatDateBR(isoDate) {
    const [year, month, day] = isoDate.split('-');
    return `${day}/${month}/${year}`;
  }

  function renderSavedReservation(data) {
    if (!data || !confirmationBox) return;

    const isTea = Number(data.guests) === 2;
    confirmCode.textContent = `CÓDIGO ${data.code} • AGENDADO`;
    confirmTitle.textContent = isTea
      ? `Chá da tarde reservado para ${data.name}!`
      : `Encomenda registrada para ${data.name}!`;
    confirmMessage.textContent = `${data.guestsLabel} • Dia ${data.formattedDate} às ${data.time}h • Contato: ${data.phone}`;

    if (data.notes && data.notes.trim() !== '') {
      confirmNote.textContent = `Detalhes: ${data.notes}`;
      confirmNote.hidden = false;
    } else {
      confirmNote.hidden = true;
    }

    confirmationBox.hidden = false;
    if (submitReservationBtn) {
      submitReservationBtn.textContent = 'atualizar pedido.';
    }
  }

  function openModalWithData(data) {
    if (!reservationModal) return;
    lastFocusedElement = document.activeElement;

    const isTea = Number(data.guests) === 2;
    modalTitle.textContent = isTea ? 'Mesa Reservada!' : 'Encomenda Registrada!';
    modalText.textContent = isTea
      ? `Olá, ${data.name}. Sua mesa para o chá da tarde foi reservada no nosso salão.`
      : `Olá, ${data.name}. Seu pedido entrou na agenda de produção artesanal do atelier.`;

    summaryName.textContent = data.name;
    summaryPhone.textContent = data.phone;
    summaryDateTime.textContent = `${data.formattedDate} às ${data.time}h`;
    summaryGuests.textContent = data.guestsLabel;
    summaryCode.textContent = data.code;

    if (data.notes && data.notes.trim() !== '') {
      summaryNotes.textContent = data.notes;
      summaryNotesRow.hidden = false;
    } else {
      summaryNotesRow.hidden = true;
    }

    reservationModal.hidden = false;
    if (modalDoneBtn) modalDoneBtn.focus();
  }

  function closeModal() {
    if (!reservationModal || reservationModal.hidden) return;
    reservationModal.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  if (reservationModal && modalCard) {
    reservationModal.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }
      if (e.key !== 'Tab') return;

      const focusable = modalCard.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    reservationModal.addEventListener('click', (e) => {
      if (e.target === reservationModal) closeModal();
    });
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);

  try {
    const savedRaw = localStorage.getItem(STORAGE_KEY);
    if (savedRaw) {
      const savedData = JSON.parse(savedRaw);
      if (savedData && savedData.code) {
        if (resName) resName.value = savedData.name || '';
        if (resPhone) resPhone.value = savedData.phone || '';
        if (resDate && savedData.date) resDate.value = savedData.date;
        if (resTime && savedData.time) resTime.value = savedData.time;
        if (resGuests && savedData.guests) resGuests.value = savedData.guests;
        if (resNotes) resNotes.value = savedData.notes || '';
        renderSavedReservation(savedData);
      }
    }
  } catch (_) {}

  if (editReservationBtn) {
    editReservationBtn.addEventListener('click', () => {
      if (resName) resName.focus();
    });
  }

  if (cancelReservationBtn) {
    cancelReservationBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      if (confirmationBox) confirmationBox.hidden = true;
      if (resForm) resForm.reset();
      if (resDate) {
        const today = new Date().toISOString().split('T')[0];
        resDate.value = today;
      }
      if (submitReservationBtn) {
        submitReservationBtn.textContent = 'confirmar pedido.';
      }
    });
  }

  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let existingCode = null;
      try {
        const prev = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (prev && prev.code) existingCode = prev.code;
      } catch (_) {}

      const reservationData = {
        name: resName.value.trim(),
        phone: resPhone.value.trim(),
        date: resDate.value,
        formattedDate: formatDateBR(resDate.value),
        time: resTime.value,
        guests: resGuests.value,
        guestsLabel: resGuests.options[resGuests.selectedIndex].text,
        notes: resNotes.value.trim(),
        code: existingCode || `DN-${Math.floor(1000 + Math.random() * 9000)}`
      };

      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(reservationData));
      } catch (_) {}

      renderSavedReservation(reservationData);
      openModalWithData(reservationData);
    });
  }
});
