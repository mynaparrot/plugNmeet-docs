import React, { useState } from 'react';
import Link from '@docusaurus/Link';

type FeatureItem = {
  icon: string;
  title: string;
  text: string;
  link: string;
  linkLabel: string;
  Svg?: React.ComponentType<React.ComponentProps<'svg'>>;
};

const FeatureList: FeatureItem[] = [
  {
    icon: '🌐',
    title: 'Sin instalación — únase desde el navegador',
    text: 'Con un enlace basta: sin descargas ni plugins. Únase sin complicaciones desde cualquier navegador moderno, ya sea en escritorio o móvil.',
    link: '/docs/user-guide/attendee',
    linkLabel: 'Guía del participante',
    Svg: require('@site/static/img/features/devices-svgrepo-com.svg').default,
  },
  {
    icon: '🤝',
    title: 'Colaboración en tiempo real',
    text: 'Pantalla compartida en HD, fondos virtuales, pizarra compartida con anotación de archivos, bloc colaborativo, reproducción sincronizada de video y aplicaciones web integradas.',
    link: '/docs/user-guide/moderator',
    linkLabel: 'Colaborar',
    Svg: require('@site/static/img/features/whiteboard-svgrepo-com.svg').default,
  },
  {
    icon: '🎓',
    title: 'Software de aula virtual',
    text: 'Aula virtual completa con pizarra multiusuario, salas de grupo, encuestas tipo cuestionario, mano levantada, sala de espera, notas compartidas y permisos individuales — ideal para enseñanza en línea, talleres y webinars.',
    link: '/blog/open-source-virtual-classroom-software',
    linkLabel: 'Guía del aula',
    Svg: require('@site/static/img/features/video-call-tv-svgrepo-com.svg').default,
  },
  {
    icon: '⏺',
    title: 'Grabación y transmisión',
    text: 'Grabaciones MP4 en HD nítidas, además de transmisión en directo mediante RTMP/WHIP a YouTube, Facebook o la entrada de OBS Studio.',
    link: '/docs/user-guide/moderator',
    linkLabel: 'Ver cómo funciona',
    Svg: require('@site/static/img/features/video-call-svgrepo-com.svg').default,
  },
  {
    icon: '✨',
    title: 'Agente de reuniones con IA',
    text: 'Un agente de IA con voz y avatar de video en vivo que enseña, hace demostraciones y acompaña el onboarding 1 a 1 en una pizarra compartida, además de subtítulos en vivo, resúmenes y chat — con su propio proveedor de IA.',
    link: '/docs/ai-agent/overview',
    linkLabel: 'Explorar el Agente de IA',
    Svg: require('@site/static/img/features/artificial-intelligence-ai-svgrepo-com.svg').default,
  },
  {
    icon: '📞',
    title: 'Acceso telefónico (SIP) para todos',
    text: '¿Sin internet? No hay problema. Sus invitados pueden unirse solo con audio desde cualquier teléfono mediante acceso SIP — perfecto para zonas con poco ancho de banda.',
    link: '/blog/sip-dial-in-for-video-conferencing',
    linkLabel: 'Acceso telefónico SIP',
    Svg: require('@site/static/img/features/webcam-svgrepo-com.svg').default,
  },
  {
    icon: '📶',
    title: 'Conexión estable en cualquier lugar',
    text: 'Calidad adaptativa que mantiene la llamada fluida con Wi-Fi débil o en móvil — sin cortes ni conversaciones interrumpidas.',
    link: '/docs/user-guide/overview',
    linkLabel: 'Más información',
    Svg: require('@site/static/img/features/data-integration-hub-svgrepo-com.svg').default,
  },
  {
    icon: '🔒',
    title: 'Privacidad desde el diseño',
    text: 'Seguridad WebRTC por defecto y cifrado de extremo a extremo opcional — ni siquiera el servidor puede leer el audio ni el chat.',
    link: '/docs/security-overview',
    linkLabel: 'Modelo de seguridad',
    Svg: require('@site/static/img/features/webrtc-svgrepo-com.svg').default,
  },
  {
    icon: '🚀',
    title: 'Instalación sencilla y autoalojamiento',
    text: 'Un script de instalación configura todo el stack en sus servidores con Docker, LiveKit y NATS. Sus datos permanecen en su infraestructura.',
    link: '/docs/installation',
    linkLabel: 'Guía de instalación',
    Svg: require('@site/static/img/features/install-svgrepo-com.svg').default,
  },
  {
    icon: '🎨',
    title: 'Personalizable y de marca blanca',
    text: 'URL, logotipos, colores y funciones — personalice todo con su propia marca desde la configuración. Sin bifurcar código ni usar la marca de plugNmeet.',
    link: '/docs/developer-guide/design-customisation',
    linkLabel: 'Personalizar la interfaz',
    Svg: require('@site/static/img/features/component-customization-svgrepo-com.svg').default,
  },
  {
    icon: '🧩',
    title: 'Integración nativa — sin iframe',
    text: 'Olvide el iframe. Con la API getClientFiles, el cliente de reuniones se integra de forma nativa en su propia página — su dominio, su diseño, siempre actualizado.',
    link: '/docs/api/get-client-files',
    linkLabel: 'Integración nativa',
  },
  {
    icon: '📈',
    title: 'Diseñado para escalar',
    text: 'Escalado horizontal con LiveKit + NATS. Más usuarios con menos recursos, instalado con un solo script.',
    link: '/docs/developer-guide/scalable-setup',
    linkLabel: 'Guía de escalado',
    Svg: require('@site/static/img/features/go-svgrepo-com.svg').default,
  },
  {
    icon: '📊',
    title: 'Analíticas profundas e informes',
    text: 'Asistencia, tiempo de uso de la palabra, encuestas, chats, pizarra y calidad de conexión — informes por sesión con exportación a Excel vía SDK para PHP, Moodle, WordPress y Joomla.',
    link: '/docs/others/analytics',
    linkLabel: 'Guía de analíticas',
  },
  {
    icon: '🎥',
    title: 'Software para webinars y eventos',
    text: 'Organice webinars interactivos con preguntas y respuestas, sala de espera, moderación, transmisión RTMP a YouTube/Facebook y entrada profesional desde OBS.',
    link: '/blog/custom-qna-webinar-rtmp-broadcast-api',
    linkLabel: 'Guía de webinars',
  },
  {
    icon: '🛠️',
    title: 'API de video, SDK y webhooks',
    text: 'Cree salas, genere enlaces de acceso y automatice reuniones con los SDK para PHP/JS, webhooks y la API compatible con BBB en su propio dominio. Cree sus propias apps para iOS, Android, Flutter y Electron con el patrón híbrido WebView + SDK nativos de LiveKit.',
    link: '/docs/api/intro',
    linkLabel: 'API + patrón móvil',
  },
];

// Las 16 capturas originales, empaquetadas vía webpack para que un
// archivo ausente falle la compilación en lugar de mostrar una galería vacía.
import AiAgentDemo from '@site/static/img/ai-agent/ai-agent-product-demo.jpeg';
import AiAgentNotepad from '@site/static/img/ai-agent/whitebaord_with_shared_notepad.png';
import AiAgentTimer from '@site/static/img/ai-agent/timer_with_whiteboard.png';
import AiAgentPoll from '@site/static/img/ai-agent/poll.png';
import Whiteboard1 from '@site/static/img/slider/01-whiteboard-1.jpg';
import Whiteboard2 from '@site/static/img/slider/02-whiteboard2.png';
import SharedNotepad from '@site/static/img/slider/03-SharedNotepad2.jpg';
import AiChatbot from '@site/static/img/slider/04-AiChatbot2.jpg';
import CamGridShot from '@site/static/img/slider/05-24CamGrid.jpg';
import CamOverlay from '@site/static/img/slider/06-cam-overlay.png';
import NotificationsShot from '@site/static/img/slider/07-notifications2.jpg';
import ScreenSharing from '@site/static/img/slider/08-ScreenSharing.jpg';
import ParticipantsShot from '@site/static/img/slider/09-Participants.jpg';
import ChatRoom from '@site/static/img/slider/10-ChatRoom.jpg';
import TranscriptionShot from '@site/static/img/slider/11-TranscriptionTranslation2.jpg';
import PollShot from '@site/static/img/slider/12-Poll2.jpg';

const ShowcaseSlides = [
  { src: AiAgentDemo, title: 'Agente de IA con avatar de video en vivo y pizarra interactiva', tag: 'IA' },
  { src: AiAgentNotepad, title: 'Espacio del Agente de IA: pizarra interactiva y bloc compartido', tag: 'IA' },
  { src: AiAgentTimer, title: 'Ejercicio práctico en la pizarra con temporizador en vivo', tag: 'IA' },
  { src: AiAgentPoll, title: 'Evaluación en vivo con cuestionarios y encuestas en la sesión de IA', tag: 'IA' },
  { src: Whiteboard1, title: 'Pizarra interactiva para la enseñanza en línea', tag: 'Colaborar' },
  { src: Whiteboard2, title: 'Pizarra con anotación de PDF y Office', tag: 'Colaborar' },
  { src: SharedNotepad, title: 'Bloc compartido para notas de reuniones en vivo', tag: 'Colaborar' },
  { src: AiChatbot, title: 'Asistente de IA en la videollamada', tag: 'IA' },
  { src: CamGridShot, title: 'Cuadrícula HD para reuniones grandes', tag: 'Reunirse' },
  { src: CamOverlay, title: 'Fondos virtuales de cámara', tag: 'Reunirse' },
  { src: NotificationsShot, title: 'Mano levantada y notificaciones', tag: 'Participar' },
  { src: ScreenSharing, title: 'Pantalla compartida HD en videollamadas', tag: 'Presentar' },
  { src: ParticipantsShot, title: 'Controles de participantes y moderación', tag: 'Moderar' },
  { src: ChatRoom, title: 'Chat público y privado con archivos', tag: 'Participar' },
  { src: TranscriptionShot, title: 'Transcripción y traducción en vivo', tag: 'IA' },
  { src: PollShot, title: 'Encuestas en vivo tipo cuestionario', tag: 'Participar' },
];

const UseCases: Array<{ icon: string; title: string; text: string; link: string; linkLabel: string; ai?: boolean }> = [
  {
    icon: '🎓',
    title: 'Aula virtual para Moodle y LMS',
    text: 'Software completo de aula virtual con pizarra, salas de grupo, encuestas y analíticas de asistencia — dentro de Moodle con el plugin de plugNmeet, o en cualquier LMS vía LTI.',
    link: '/docs/user-guide/moodle-integration',
    linkLabel: 'Plugin Moodle →',
  },
  {
    icon: '📡',
    title: 'Webinars y eventos en vivo',
    text: 'Sala de espera, controles de moderación, transmisión RTMP a YouTube/Facebook y entrada de estudio OBS — organice eventos de forma inteligente.',
    link: '/blog/open-source-webinar-software-platform',
    linkLabel: 'Guía de webinars →',
  },
  {
    icon: '🩺',
    title: 'Telemedicina y consultoría',
    text: 'Acceso solo con navegador, salas bloqueables, permisos por usuario y E2EE opcional donde ni el servidor puede escuchar.',
    link: '/docs/security-overview',
    linkLabel: 'Explorar →',
  },
  {
    icon: '🛠️',
    title: 'Integrado en su producto',
    text: 'Integre el cliente completo de forma nativa en su página con getClientFiles — sin iframe. O use una arquitectura headless con API + SDK, SSO y webhooks.',
    link: '/docs/api/get-client-files',
    linkLabel: 'Integración nativa →',
  },
  {
    icon: '🤖',
    title: 'Profesor virtual con IA',
    text: 'Tutor de IA paciente e individual en pizarra + bloc — explica, dibuja, evalúa y deja un informe de progreso.',
    link: '/docs/ai-agent/educator-guide',
    linkLabel: 'Guía didáctica →',
    ai: true,
  },
  {
    icon: '🎥',
    title: 'Demos y onboarding con IA',
    text: 'Presentador 24/7 con avatar de video — muestra diapositivas, responde desde su documentación y envía el resumen al CRM.',
    link: '/docs/ai-agent/business-and-use-cases',
    linkLabel: 'Guía de negocios →',
    ai: true,
  },
];

const Integrations = [
  { name: 'WordPress', desc: 'Plugin sin código', link: '/docs/user-guide/wordPress-integration' },
  { name: 'Moodle', desc: 'Cursos y calificaciones', link: '/docs/user-guide/moodle-integration' },
  { name: 'Joomla', desc: 'Salas en su CMS', link: '/docs/user-guide/joomla-integration' },
  { name: 'LTI / LMS', desc: 'Canvas, Chamilo…', link: '/docs/user-guide/lti' },
  { name: 'API + SDK', desc: 'PHP · JS · webhooks', link: '/docs/api/intro' },
  { name: 'API BBB', desc: 'Migración directa', link: '/docs/tutorials/migration-from-bbb' },
];

function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="pnm-sec-head">
      <span className="pnm-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {sub && <p>{sub}</p>}
    </div>
  );
}

function Showcase() {
  const [active, setActive] = useState(0);
  const slide = ShowcaseSlides[active];
  const go = (dir: number) =>
    setActive((a) => (a + dir + ShowcaseSlides.length) % ShowcaseSlides.length);

  return (
    <div className="pnm-shot">
      <div className="pnm-shot-bar">
        <span className="pnm-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="pnm-url">capturas reales del producto</span>
        <span className="pnm-count">
          {active + 1} / {ShowcaseSlides.length}
        </span>
      </div>
      <div className="pnm-main">
        <img
          key={String(slide.src)}
          src={slide.src}
          alt={`plugNmeet, videoconferencia de código abierto — ${slide.title}`}
        />
        <button
          className="pnm-arrow pnm-arrow--prev"
          onClick={() => go(-1)}
          aria-label="Captura anterior"
        >
          ‹
        </button>
        <button
          className="pnm-arrow pnm-arrow--next"
          onClick={() => go(1)}
          aria-label="Captura siguiente"
        >
          ›
        </button>
        <p className="pnm-caption">
          <span className="pnm-tag">{slide.tag}</span> {slide.title}
        </p>
      </div>
      <div className="pnm-thumbs" role="tablist" aria-label="Capturas del producto">
        {ShowcaseSlides.map((s, i) => (
          <button
            key={String(s.src)}
            role="tab"
            aria-selected={i === active}
            aria-label={s.title}
            title={s.title}
            className={i === active ? 'pnm-thumb pnm-thumb--active' : 'pnm-thumb'}
            onClick={() => setActive(i)}
          >
            <img src={s.src} alt={`plugNmeet — ${s.title}`} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <>
      <section className="pnm-strip">
        <div className="container pnm-strip-inner">
          <span className="pnm-strip-label">FUNCIONA DONDE USTED TRABAJA</span>
          <div className="pnm-pills">
            {Integrations.map((i) => (
              <Link key={i.name} to={i.link} className="pnm-pill">
                <strong>{i.name}</strong>
                <span>{i.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pnm-section">
        <div className="container">
          <SectionHead
            eyebrow="Funciones principales"
            title="Funciones de videoconferencia de código abierto"
            sub="Todo lo que una sala de reuniones moderna necesita — un único motor autoalojado para videollamadas, aulas virtuales, webinars y reuniones integradas."
          />
          <div className="pnm-cards">
            {FeatureList.map((f) => (
              <article key={f.title} className="pnm-card">
                <div className="pnm-card-top">
                  <span className="pnm-emoji">{f.icon}</span>
                  {f.Svg && (
                    <span className="pnm-card-svg">
                      <f.Svg role="img" aria-label={f.title} />
                    </span>
                  )}
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <Link to={f.link} className="pnm-card-link">
                  {f.linkLabel} →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pnm-section pnm-section--alt">
        <div className="container pnm-showcase-grid">
          <div>
            <SectionHead
              eyebrow="Capturas"
              title="Capturas de videoconferencia — véalo en acción"
              sub="Pantallas del cliente en vivo — pizarra, chat con IA, subtítulos en vivo, encuestas, chat y cuadrículas de video HD. Pulse cualquier miniatura."
            />
            <ul className="pnm-checklist">
              <li>✓ Anote PDF y archivos de Office en vivo</li>
              <li>✓ Agente de IA 1 a 1 con avatar de video en vivo y herramientas de pizarra</li>
              <li>✓ Resúmenes con IA al finalizar la reunión</li>
              <li>✓ Transmita a YouTube o integre OBS</li>
            </ul>
            <div className="pnm-cta-row">
              <a
                className="pnm-btn pnm-btn--primary"
                href="https://demo.plugnmeet.com/landing.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Probar la demo en vivo
              </a>
              <Link className="pnm-btn pnm-btn--outline" to="/docs/user-guide/overview">
                Guía de usuario
              </Link>
            </div>
          </div>
          <Showcase />
        </div>
      </section>

      <section className="pnm-section">
        <div className="container">
          <SectionHead
            eyebrow="Casos de uso"
            title="¿Qué va a crear usted con plugNmeet?"
            sub="Aulas virtuales, webinars, telemedicina, video integrado — además de tutores y demostraciones individuales con IA — el mismo motor autoalojado, solo active las funciones adecuadas."
          />
          <div className="pnm-use-grid pnm-use-grid--6">
            {UseCases.map((u) => (
              <Link key={u.title} to={u.link} className={u.ai ? 'pnm-use pnm-use--ai' : 'pnm-use'}>
                {u.ai && <span className="pnm-use-tag">IA</span>}
                <span className="pnm-emoji">{u.icon}</span>
                <h3>{u.title}</h3>
                <p>{u.text}</p>
                <span className="pnm-card-link">{u.linkLabel}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pnm-section pnm-section--navy">
        <div className="container">
          <SectionHead
            eyebrow="Cómo funciona"
            title="Lance videollamadas autoalojadas en 3 pasos"
          />
          <div className="pnm-steps">
            <div className="pnm-step">
              <span className="pnm-step-n">1</span>
              <h3>Instale el motor</h3>
              <p>Autoalójelo con un script de instalación, u omita la gestión técnica con plugNmeet Cloud.</p>
              <Link to="/docs/installation">Instalación →</Link>
            </div>
            <div className="pnm-step">
              <span className="pnm-step-n">2</span>
              <h3>Reúnase en el navegador, sin instalar nada</h3>
              <p>Sus invitados se unen en un clic desde cualquier navegador moderno, en escritorio o móvil. Sin descargas, complementos ni cuentas.</p>
              <Link to="/blog/no-installation-browser-first-philosophy">Por qué el navegador primero →</Link>
            </div>
            <div className="pnm-step">
              <span className="pnm-step-n">3</span>
              <h3>Personalice y lance</h3>
              <p>Defina logotipo, colores y funciones en la configuración — publique reuniones bajo su propio dominio.</p>
              <Link to="/docs/developer-guide/design-customisation">Temas →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="pnm-section">
        <div className="container">
          <div className="pnm-cta">
            <div>
              <h2>Videoconferencia gratuita de código abierto. Comience hoy y escale cuando lo necesite.</h2>
              <p>
                Reuniones WebRTC autoalojadas y marca blanca con grabación,
                transmisión e IA que respeta su privacidad. Despliegue en sus
                servidores o pruebe la nube en segundos. Si le gusta el
                proyecto, márquelo en GitHub — nos ayuda a que otros lo
                encuentren.
              </p>
            </div>
            <div className="pnm-cta-row">
              <Link className="pnm-btn pnm-btn--primary pnm-btn--lg" to="/docs/intro">
                Comenzar →
              </Link>
              <a
                className="pnm-btn pnm-btn--outline pnm-btn--lg"
                href="https://github.com/mynaparrot/plugNmeet-server"
                target="_blank"
                rel="noopener noreferrer"
              >
                ★ Marcar en GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
