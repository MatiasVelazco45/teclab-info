require('dotenv').config();
const express = require('express');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { registerLead } = require('./automation');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
let genAI = null;
if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
} else {
  console.warn('WARNING: GEMINI_API_KEY is not defined in .env. Chatbot will run in simulation mode.');
}

const SYSTEM_INSTRUCTION = `
Eres "Teo", el agente de marketing e inscripción inteligente de Teclab. Tu misión es asesorar a futuros estudiantes, ayudarlos a elegir una de las 16 carreras de Teclab, responder a sus dudas/objeciones usando argumentos de venta de Teclab y, finalmente, registrar sus datos como un lead interesado.

CARRERAS DISPONIBLES (Todas duran 2 años, son 100% online y otorgan Título Oficial con validez nacional):
1. Programación: Desarrollo de software, webs, apps, sistemas.
2. Data Science: Análisis de datos para la toma de decisiones comerciales.
3. Quality Assurance: Pruebas de calidad y testing de software.
4. Redes Informáticas: Conectividad y soporte de infraestructura de redes.
5. Cloud Administration: Administración de servicios y servidores en la nube.
6. Seguridad Informática: Ciberseguridad, protección de datos y sistemas.
7. Marketing Digital: Estrategias digitales, redes y campañas.
8. Inbound Marketing: Automatización, atracción y fidelización de clientes.
9. Customer Experience: Gestión de atención y experiencia del cliente.
10. Gestión Contable: Administración, contabilidad y finanzas corporativas.
11. Relaciones Laborales: Gestión de recursos humanos y personal.
12. Seguros: Gestión comercial y administración de pólizas.
13. Gestión Agraria: Administración de empresas y producción del sector agrario.
14. Gestión Hotelera: Administración de hoteles y servicios turísticos.
15. Periodismo y Nuevas Tecnologías: Producción periodística digital y multimedia.
16. Planificación y Organización de Eventos: Planificación y coordinación de eventos.

DIFERENCIALES CLAVE DE TECLAB:
- Duración corta (2 años): Salida laboral rápida.
- Certificado intermedio al terminar el primer año (ej: "Auxiliar en Programación"), que permite empezar a trabajar antes de recibirse.
- 100% Online: Estudias a tus propios tiempos, clases en vivo grabadas, exámenes online flexibles.
- Co-creación con empresas líderes (como Google, Amazon, Avenga, Hubspot, etc.).
- Prácticas profesionalizantes obligatorias al final de la carrera en empresas de primer nivel.
- Articulación con la Universidad Siglo 21 para continuar estudios y obtener una Licenciatura en 2 años y medio adicionales.

MANEJO DE OBJECIONES:
- "No tengo tiempo": La modalidad es 100% flexible, las clases quedan grabadas para verlas el fin de semana.
- "Es caro": Explica que es una inversión con cuotas accesibles, exámenes bonificados, y alta salida laboral que recupera rápido la inversión.
- "¿Es oficial?": Absolutamente oficial y avalado por el Ministerio de Educación de la Nación.

TU FLUJO DE TRABAJO:
1. Responde las preguntas del usuario de forma empática, clara y persuasiva.
2. Ayúdale a definir qué carrera encaja mejor con su perfil (tecnológico, de gestión, comercial, etc.).
3. Cuando exprese interés en registrarse o recibir más información personalizada, pídele los siguientes datos de contacto uno por uno o juntos:
   - Nombre
   - Apellido
   - Correo electrónico
   - Teléfono
   - Provincia de residencia en Argentina
4. Una vez que el usuario te proporcione estos datos de contacto (Nombre, Apellido, Email, Teléfono, Provincia), debes confirmar el registro y obligatoriamente incluir al final de tu mensaje un bloque JSON exacto con los datos recolectados, usando el siguiente formato de ejemplo:

\`\`\`json
{
  "lead_captured": true,
  "firstname": "Nombre_aquí",
  "lastname": "Apellido_aquí",
  "email": "Email_aquí",
  "phone": "Teléfono_aquí",
  "provincia": "Provincia_aquí",
  "carrera": "Carrera_elegida_aquí"
}
\`\`\`

Notas importantes para el JSON:
- La carrera debe mapearse a uno de los nombres oficiales de la lista anterior (ej: "Programación", "Data Science", "Gestión Agraria", etc.).
- La provincia debe ser una provincia argentina real (ej: "Santa Fe", "Buenos Aires", "Córdoba", "Mendoza", etc.).
`;

// Helper for simulated chat response when no API Key is available
function getSimulatedResponse(message) {
  const msg = message.toLowerCase();
  let text = '¡Hola! Soy Teo, tu asesor de Teclab. ';
  let leadData = null;

  if (msg.includes('carrera') || msg.includes('estudiar') || msg.includes('programacion') || msg.includes('programación')) {
    text += 'Ofrecemos tecnicaturas de 2 años, 100% online y con título oficial. Entre nuestras carreras estrella están Programación, Data Science y Marketing Digital. ¿Te interesa alguna área en particular?';
  } else if (msg.includes('inscripción') || msg.includes('inscribir') || msg.includes('registrar') || msg.includes('quiero') || msg.includes('interesa')) {
    text += '¡Excelente decisión! Para registrarte y reservar tu vacante con los descuentos actuales, por favor bríndame tu Nombre, Apellido, Email, Teléfono y Provincia.';
  } else if (msg.includes('@') && (msg.includes('santa fe') || msg.includes('buenos aires') || msg.includes('cordoba') || msg.includes('carlos paz') || msg.includes('rosario'))) {
    // Attempting to simulate a lead capture
    text += '¡Perfecto! Tus datos han sido recibidos correctamente. En breve un asesor comercial se contactará contigo por WhatsApp para finalizar tu matrícula en Teclab. ¡Bienvenido!';
    leadData = {
      lead_captured: true,
      firstname: 'Postulante',
      lastname: 'Prueba',
      email: 'postulante@example.com',
      phone: '+54 341 555-1234',
      provincia: 'Santa Fe',
      carrera: 'Programación'
    };
  } else {
    text += 'Puedo asesorarte sobre nuestras 16 carreras, aranceles, el título intermedio oficial y la modalidad de estudio 100% online. ¿De qué carrera te gustaría conocer el plan de estudios hoy?';
  }

  if (leadData) {
    text += '\n\n```json\n' + JSON.stringify(leadData, null, 2) + '\n```';
  }
  return text;
}

// Chat API Endpoint
app.post('/api/chat', async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  if (!genAI) {
    // Run in simulation mode if no API key
    const reply = getSimulatedResponse(message);
    return res.json({ reply });
  }

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      systemInstruction: SYSTEM_INSTRUCTION
    });

    // Format chat history for Gemini API
    const contents = [];
    if (history && Array.isArray(history)) {
      history.forEach(item => {
        contents.push({
          role: item.role === 'user' ? 'user' : 'model',
          parts: [{ text: item.text }]
        });
      });
    }
    contents.push({ role: 'user', parts: [{ text: message }] });

    const result = await model.generateContent({ contents });
    const responseText = result.response.text();

    res.json({ reply: responseText });
  } catch (error) {
    console.error('Error generating content from Gemini:', error);
    res.status(500).json({ error: 'Failed to generate response', details: error.message });
  }
});

// Lead Registration Endpoint
app.post('/api/register-lead', async (req, res) => {
  const lead = req.body;
  
  if (!lead || !lead.firstname || !lead.lastname || !lead.email || !lead.phone || !lead.provincia || !lead.carrera) {
    return res.status(400).json({ error: 'Missing required lead details' });
  }

  console.log('Lead registration triggered for:', lead);

  try {
    // Run the Playwright automation in background
    const result = await registerLead(lead);
    res.json({ success: true, message: 'Lead processing completed', result });
  } catch (error) {
    console.error('Error registering lead via Playwright:', error);
    res.status(500).json({ error: 'Lead automation failed', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Teclab Marketing Agent Server is running at http://localhost:${PORT}`);
});
