// Careers Data from Remotion presentation (data.js)
const CAREERS = [
  {
    title: "Programación",
    partner: "Avenga",
    category: "Tecnología",
    shortLine: "Desarrollo web, apps y sistemas.",
    code: "TEC-11",
    accent: "cyan",
    image: "https://teclab.edu.ar/wp-content/uploads/2023/11/Nota-programadores-Teclab-.png"
  },
  {
    title: "Customer Experience",
    partner: "HubSpot",
    category: "Negocios",
    shortLine: "Experiencias, servicio y fidelización.",
    code: "NEG-02",
    accent: "purple",
    image: "images/cx_real.png"
  },
  {
    title: "Gestión Agraria",
    partner: "Sector productivo",
    category: "Gestión",
    shortLine: "Producción, campo y administración.",
    code: "GES-04",
    accent: "purple",
    image: "https://www.eco.unne.edu.ar/wp-content/uploads/2022/11/gestion-agropecuaria.webp"
  },
  {
    title: "Data Science",
    partner: "AWS Academy",
    category: "Tecnología",
    shortLine: "Datos, modelos y decisiones.",
    code: "TEC-03",
    accent: "cyan",
    image: "images/ds_real.png"
  },
  {
    title: "Gestión Contable",
    partner: "Perfil laboral",
    category: "Gestión",
    shortLine: "Administración, bancos y estudios.",
    code: "GES-05",
    accent: "purple",
    image: "https://ofiasse.es/wp-content/uploads/2022/02/gestion-contable.jpg"
  },
  {
    title: "Gestión Hotelera",
    partner: "Industria hotelera",
    category: "Servicios",
    shortLine: "Hospitalidad, gestión y experiencia.",
    code: "SER-06",
    accent: "purple",
    image: "https://roomandrevenue.com/wp-content/uploads/2025/07/como-mejorar-la-atencion-al-cliente-en-un-hotel-1024x683.webp"
  },
  {
    title: "Quality Assurance",
    partner: "Mercado IT",
    category: "Tecnología",
    shortLine: "Testing, calidad y automatización.",
    code: "TEC-12",
    accent: "cyan",
    image: "https://teclab.edu.ar/wp-content/uploads/2023/02/Quality-Assurance-Portada.png"
  },
  {
    title: "Inbound Marketing",
    partner: "HubSpot",
    category: "Marketing",
    shortLine: "Contenido, automatización y ventas.",
    code: "MKT-07",
    accent: "purple",
    image: "https://teclab.edu.ar/wp-content/uploads/2022/08/campaign-creators-Klf0icSX4N4-unsplash.jpg"
  },
  {
    title: "Marketing Digital",
    partner: "Google",
    category: "Marketing",
    shortLine: "Estrategia, campañas y contenido.",
    code: "MKT-08",
    accent: "purple",
    image: "https://teclab.edu.ar/wp-content/uploads/2023/11/Mraketing-digital-1.png"
  },
  {
    title: "Seguridad Informática",
    partner: "Mercado IT",
    category: "Tecnología",
    shortLine: "Sistemas, redes y datos protegidos.",
    code: "TEC-15",
    accent: "cyan",
    image: "https://teclab.edu.ar/wp-content/uploads/2024/03/Darkweb-1.png"
  },
  {
    title: "Organización de Eventos",
    partner: "Industria creativa",
    category: "Servicios",
    shortLine: "Producción, logística y marcas.",
    code: "SER-09",
    accent: "purple",
    image: "https://teclab.edu.ar/wp-content/uploads/2025/07/jakob-dalbjorn-cuKJre3nyYc-unsplash-min.webp"
  },
  {
    title: "Periodismo",
    partner: "Medios digitales",
    category: "Comunicación",
    shortLine: "Narrativas, medios e información.",
    code: "COM-10",
    accent: "purple",
    image: "https://www.buscouniversidad.com.ar/orientacion/wp-content/uploads/2020/07/carrera-de-periodismo-768x512.jpg"
  },
  {
    title: "Redes Informáticas",
    partner: "Cisco Networking",
    category: "Tecnología",
    shortLine: "Conectividad, soporte e infraestructura.",
    code: "TEC-13",
    accent: "cyan",
    image: "https://teclab.edu.ar/wp-content/uploads/2022/08/thisisengineering-raeng-zBLtU0zbJcU-unsplash.jpg"
  },
  {
    title: "Relaciones Laborales",
    partner: "Gestión de personas",
    category: "Gestión",
    shortLine: "Talento, normativa y equipos.",
    code: "GES-14",
    accent: "purple",
    image: "https://teclab.edu.ar/wp-content/uploads/2022/08/krakenimages-376KN_ISplE-unsplash-1.jpg"
  },
  {
    title: "Seguros",
    partner: "Sector financiero",
    category: "Gestión",
    shortLine: "Riesgo, asesoramiento y gestión.",
    code: "GES-16",
    accent: "purple",
    image: "https://www.generali.es/ser-agente/wp-content/uploads/2024/04/razones-ser-agente-seguros-es-carrera-atractiva-2024.jpg"
  },
  {
    title: "Cloud Administration",
    partner: "AWS Academy",
    category: "Tecnología",
    shortLine: "Infraestructura, cloud y operaciones.",
    code: "TEC-01",
    accent: "cyan",
    image: "https://www.jadeglobal.com/sites/default/files/2023-10/Cloud-Mangement-desktop-view-banner.jpg"
  }
];

// State variables
let chatHistory = [];
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const typingIndicator = document.getElementById('typing-indicator');

// Render Career Cards in Rectangle Format (Remotion style)
function renderCareers(filterCategory = 'all') {
  const grid = document.getElementById('careers-grid');
  grid.innerHTML = '';

  const filtered = CAREERS.filter(c => {
    if (filterCategory === 'all') return true;
    const cat = c.category.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (filterCategory === 'tech') {
      return cat === 'tecnologia';
    }
    if (filterCategory === 'business') {
      return cat === 'negocios' || cat === 'gestion' || cat === 'servicios';
    }
    if (filterCategory === 'comms') {
      return cat === 'marketing' || cat === 'comunicacion';
    }
    return false;
  });

  filtered.forEach((career, index) => {
    const card = document.createElement('div');
    // Align categories for tags
    const categoryUpper = career.category.toUpperCase();
    
    // Tilt angle to mimic Remotion random rotation
    const tilts = [1.2, -1.0, 1.5, -0.8, 1.0, -1.2];
    const tilt = tilts[index % tilts.length];

    card.className = `career-folder ${career.accent}`;
    card.style.setProperty('--tilt-angle', `${tilt}deg`);

    card.innerHTML = `
      <div class="folder-head">
        <span>${career.code}</span>
        <strong>${categoryUpper}</strong>
      </div>
      <div class="folder-media">
        <img src="${career.image}" alt="${career.title}">
      </div>
      <div class="folder-copy">
        <h3>${career.title}</h3>
        <p>${career.shortLine}</p>
        <small>Cocreada con ${career.partner}</small>
        <div class="card-actions">
          <button class="card-btn secondary info-btn" data-name="${career.title}">Ver info</button>
          <button class="card-btn primary interest-btn" data-name="${career.title}">Me interesa</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach card event listeners
  document.querySelectorAll('.info-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const name = btn.getAttribute('data-name');
      sendMessageToBot(`Hola, me gustaría conocer el plan de estudios y la duración de la carrera de ${name}.`);
    });
  });

  document.querySelectorAll('.interest-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const name = btn.getAttribute('data-name');
      sendMessageToBot(`Me interesa inscribirme en la carrera de ${name}. ¿Qué requisitos y promociones hay disponibles?`);
    });
  });
}

// Filter Tab Buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active').classList.remove('active');
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    renderCareers(filter);
  });
});

// Helper: Append a message to the chat container
function appendMessage(role, text) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${role}`;

  let cleanText = text.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  cleanText = cleanText.replace(/```json[\s\S]*?```/g, '');

  msgDiv.innerHTML = `
    <div class="message-bubble">
      ${cleanText.replace(/\n/g, '<br>')}
    </div>
  `;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;

  chatHistory.push({ role, text });
}

// Send Message to Bot API
async function sendMessageToBot(text) {
  if (!text.trim()) return;

  appendMessage('user', text);
  chatInput.value = '';

  typingIndicator.style.display = 'flex';
  chatMessages.scrollTop = chatMessages.scrollHeight;

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: chatHistory.slice(0, -1) })
    });
    const data = await response.json();
    
    typingIndicator.style.display = 'none';

    if (data.reply) {
      appendMessage('agent', data.reply);
      checkForLeadCapture(data.reply);
    } else {
      appendMessage('agent', 'Hubo un error de comunicación con el chatbot. Por favor vuelve a intentarlo.');
    }
  } catch (error) {
    console.error('Error sending chat message:', error);
    typingIndicator.style.display = 'none';
    appendMessage('agent', 'Lo siento, no puedo responder en este momento debido a un problema de conexión.');
  }
}

// Check for JSON Lead Block in response
function checkForLeadCapture(text) {
  const jsonRegex = /```json([\s\S]*?)```/;
  const match = text.match(jsonRegex);
  if (match) {
    try {
      const leadData = JSON.parse(match[1].trim());
      if (leadData.lead_captured) {
        triggerLeadRegistration(leadData);
      }
    } catch (e) {
      console.error('Failed to parse lead JSON block:', e);
    }
  }
}

// Trigger Lead Registration (Hubspot & Portal)
async function triggerLeadRegistration(leadData) {
  const overlay = document.getElementById('lead-overlay');
  const hsStep = document.getElementById('step-hubspot');
  const portalStep = document.getElementById('step-portal');

  hsStep.className = 'step-item';
  hsStep.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Registrando en Formulario Expo (Hubspot)...';
  portalStep.className = 'step-item';
  portalStep.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Creando preinscripción en Portal Administrativo...';

  overlay.classList.add('active');

  try {
    const response = await fetch('/api/register-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leadData)
    });
    
    const result = await response.json();

    if (result.success) {
      if (result.result && result.result.hubspot && result.result.hubspot.success) {
        hsStep.className = 'step-item success';
        hsStep.innerHTML = '<i class="fa-solid fa-circle-check"></i> Formulario de vinculación HubSpot enviado correctamente.';
      } else {
        hsStep.className = 'step-item error';
        hsStep.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Falló el registro en HubSpot: ' + (result.result?.hubspot?.error || 'Error desconocido');
      }

      if (result.result && result.result.portal && result.result.portal.success) {
        portalStep.className = 'step-item success';
        portalStep.innerHTML = '<i class="fa-solid fa-circle-check"></i> Registro completado en el Portal Administrativo.';
      } else {
        portalStep.className = 'step-item error';
        portalStep.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Falló el registro en Portal: ' + (result.result?.portal?.error || 'Error desconocido');
      }

      setTimeout(() => {
        overlay.classList.remove('active');
        document.getElementById('success-overlay').classList.add('active');
      }, 3000);

    } else {
      hsStep.className = 'step-item error';
      hsStep.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> El agente autónomo encontró un error general.';
      setTimeout(() => overlay.classList.remove('active'), 5000);
    }
  } catch (error) {
    console.error('Error triggering lead registration:', error);
    hsStep.className = 'step-item error';
    hsStep.innerHTML = '<i class="fa-solid fa-circle-xmark"></i> Error de conexión con el agente.';
    setTimeout(() => overlay.classList.remove('active'), 5000);
  }
}

sendBtn.addEventListener('click', () => {
  sendMessageToBot(chatInput.value);
});

chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    sendMessageToBot(chatInput.value);
  }
});

document.getElementById('clear-chat').addEventListener('click', () => {
  chatMessages.innerHTML = '';
  chatHistory = [];
  appendMessage('agent', 'Conversación reiniciada. ¿En qué carrera estás interesado hoy?');
});

document.getElementById('close-success').addEventListener('click', () => {
  document.getElementById('success-overlay').classList.remove('active');
});

// Initial Render
renderCareers();
