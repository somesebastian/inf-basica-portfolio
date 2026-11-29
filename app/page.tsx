'use client'

import { useEffect, useState } from 'react'

const figures = {
  marina: [
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/infografia-ORddzYWaQZK42BifTa63QgklTNfWYz.png', alt: 'Infografía académica sobre informática marina, sus componentes y sistemas digitales de navegación', caption: 'Infografía · fundamentos de informática marina' },
    { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/cadets-5ll3HSmaoBltaPaUgtyzU0e0nMGvSl.png', alt: 'Cadetes en una sala de simulación naval con controles y pantallas de navegación', caption: 'Simulación · tecnología aplicada a bordo' },
  ],
  sonar: [
    { src: '/a4cb8493-replacement-image-1.jpg', alt: 'Lámina didáctica que explica la definición del sonar y el ciclo de medición', caption: 'Infografía · ecolocalización y medición' },
  ],
}

const navigation = [
  ['Portada', '#portada'], ['Bienvenida', '#bienvenida'], ['Índice', '#indice'],
  ['Conclusión', '#conclusión'], ['Referencias', '#referencias'],
]

function FigureGallery({ images, chapter }: { images: typeof figures.marina; chapter: string }) {
  const [active, setActive] = useState<number | null>(null)
  const current = active === null ? null : images[active]

  useEffect(() => {
    if (!current) return
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [current])

  return <>
    <div className={`figure-grid${chapter === '2' ? ' figure-grid-centered' : ''}`}>
      {images.map((image, index) => <figure className="figure" key={image.src}>
        <button className="figure-open" type="button" onClick={() => setActive(index)} aria-label={`Ampliar figura ${chapter}.${index + 1}: ${image.alt}`}>
          <img src={image.src} alt={image.alt} loading="lazy" />
          <span className="zoom-hint" aria-hidden="true">Ampliar ↗</span>
        </button>
        <figcaption><span>Figura {chapter === '2' ? chapter : `${chapter}.${index + 1}`}</span><span>{image.caption}</span></figcaption>
      </figure>)}
    </div>
    {current && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`Figura ampliada: ${current.alt}`} onClick={() => setActive(null)}>
      <button className="lightbox-close" type="button" aria-label="Cerrar imagen ampliada" onClick={() => setActive(null)}>×</button>
      <img src={current.src} alt={current.alt} onClick={(event) => event.stopPropagation()} />
      <p>{current.caption}</p>
    </div>}
  </>
}

function TextBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="text-block"><h3>{label}</h3><p>{children}</p></div>
}

function SectionHeading({ number, eyebrow, title, subtitle }: { number: string; eyebrow: string; title: string; subtitle?: string }) {
  return <div className="section-heading"><span className="section-number">{number}</span><div><p className="section-overline">{eyebrow}</p><h2>{title}</h2>{subtitle && <p className="subtitle">{subtitle}</p>}</div></div>
}

export default function Page() {
  return <>
    <nav className="topbar" aria-label="Navegación principal">
      <a className="wordmark" href="#portada">PORTAFOLIO <span>// INF-BÁSICA</span></a>
      <div className="nav-links">{navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
    </nav>
    <main className="page-shell">
      <header className="cover" id="portada">
        <div className="eyebrow"><span className="eyebrow-line" />PROYECTO ACADÉMICO <span className="dot">•</span> INFORMÁTICA BÁSICA</div>
        <p className="cover-kicker">BITÁCORA DE INVESTIGACIÓN <span>2026</span></p>
        <h1>PORTA<span>FOLIO</span></h1>
        <div className="cover-rule"><span /></div>
        <p className="course">Informática Básica <span>—</span> Prof. José Gregorio López</p>
        <div className="byline">
          <p className="byline-label">ELABORADO POR</p>
          <div className="authors">
            <div><strong>Sebastián Piñango</strong><span>C.I. 32.677.806</span></div>
            <div><strong>Yuriell Marín</strong><span>C.I. 32.643.921</span></div>
          </div>
        </div>
        <div className="cover-bottom"></div>
      </header>

      <section className="editorial-section" id="bienvenida">
        <SectionHeading number="" eyebrow="PRESENTACIÓN" title="Bienvenida" />
        <div className="document-body welcome-copy"><p className="welcome-lead">Bienvenido a este portafolio digital.</p><p>Este espacio ha sido diseñado como una recopilación estructurada de los temas, así como investigaciones y experiencias prácticas adquiridas durante el desarrollo de este semestre de la asignatura Informática Básica. A través de las siguientes secciones, exploraremos cómo la tecnología especializada y los sistemas digitales se integran de manera fundamental en el ámbito marítimo, para garantizar operaciones seguras, precisas y eficientes.</p></div>
      </section>

      <section className="editorial-section toc-section" id="indice">
        <SectionHeading number="" eyebrow="RUTA DE LECTURA" title="Índice" />
        <ol className="toc-list">
          <li><a href="#portada"><span>-</span><strong>Portada</strong><span className="toc-arrow">↗</span></a></li>
          <li><a href="#bienvenida"><span>-</span><strong>Bienvenida</strong><span className="toc-arrow">↗</span></a></li>
          <li><a href="#indice"><span>-</span><strong>Índice</strong><span className="toc-arrow">↗</span></a></li>
          <li><a href="#introduccion"><span>-</span><strong>Introducción</strong><span className="toc-arrow">↗</span></a></li>
          <li><a className="toc-chapter" href="#informatica-marina"><span>01</span><span><strong>Informática Marina</strong></span><span className="toc-arrow">↗</span></a></li>
          <li><a className="toc-chapter" href="#el-sonar"><span>02</span><span><strong>El Sonar</strong></span><span className="toc-arrow">↗</span></a></li>
          <li><a href="#conclusión"><span>03</span><strong>Conclusión</strong><span className="toc-arrow">↗</span></a></li>
          <li><a href="#referencias"><span>04</span><strong>Referencias Bibliográficas</strong><span className="toc-arrow">↗</span></a></li>
          <li><a href="#despedida"><span>05</span><strong>Despedida</strong><span className="toc-arrow">↗</span></a></li>
        </ol>
      </section>

      <section className="editorial-section introduction" id="introduccion">
        <SectionHeading number="" eyebrow="MARCO GENERAL" title="Introducción" />
        <div className="document-body editorial-copy"><p>El presente portafolio académico tiene como propósito documentar y analizar la evolución de nuestro aprendizaje en la asignatura de Informática Básica, enfocando el estudio de las tecnologías de la información hacia su aplicación real en el sector marítimo. A lo largo de este recorrido, abordaremos dos pilares tecnológicos indispensables para la navegación moderna: en primer lugar, la Informática Marina, comprendida como el ecosistema de hardware blindado y software especializado que funciona como el «cerebro digital» de una embarcación frente a entornos hostiles y amenazas de ciberseguridad; y en segundo lugar, El Sonar, analizando los principios físicos y matemáticos de la acústica submarina que permiten transformar ondas de ultrasonido en información visual precisa del entorno acuático. Mediante metodologías activas como la investigación documental, el diseño de infografías, el debate y la exposición oral, este trabajo evidencia la transición desde los fundamentos teóricos hasta una comprensión técnica e integral de los sistemas a bordo.</p></div>
      </section>

      <div className="development-divider"><span>DESARROLLO DE CONTENIDOS</span><i /></div>
      <article className="chapter" id="informatica-marina">
        <SectionHeading number="01" eyebrow="CAPÍTULO UNO · SISTEMAS NAVALES" title="Informática Marina" subtitle="La tecnología crítica que impulsa la navegación segura" />
        <FigureGallery images={figures.marina} chapter="1" />
        <div className="document-body">
          <TextBlock label="Resumen">Esta infografía abordó el tema de la Informática Marina, destacando que no se trata de la tecnología convencional que usamos en casa, sino de un conjunto crítico de hardware y software diseñado para soportar las duras condiciones del entorno marítimo (humedad, salinidad y vibraciones) y así garantizar la navegación segura.</TextBlock>
          <TextBlock label="Síntesis técnica">Esta infografía destaca la importancia de los sistemas tecnológicos especializados para soportar las duras condiciones del entorno marítimo mediante hardware blindado (como equipos sellados y sin ventiladores) y software de alta estabilidad. Estos sistemas integran herramientas de navegación como radares, GPS y pantallas certificadas para garantizar trayectos seguros, optimizar el consumo de recursos y coordinar eficientemente a la tripulación con el personal en tierra, resaltando además el papel fundamental de la ciberseguridad frente a las nuevas amenazas asociadas al uso de internet satelital y conexiones remotas.</TextBlock>
          <TextBlock label="Metodología">El método de enseñanza se basó en el debate como una herramienta dinámica que permitió contraponer puntos de vista sobre la tecnología aplicada a la navegación, facilitando la comprensión de ideas complejas mediante la argumentación propia y el paso de la teoría a un análisis profundo de la informática marina.</TextBlock>
          <aside className="reflection"><span className="reflection-mark">“</span><div><h3>Reflexión</h3><p>La reflexión destaca que el análisis y debate de este tema permitió comprender la verdadera magnitud de la tecnología en el sector marítimo, revelando que los barcos operan bajo un &quot;cerebro digital&quot; interconectado donde la seguridad depende de sistemas especializados. Esto cambió la perspectiva sobre la gestión a bordo y amplió los conocimientos más allá de la informática convencional, fortaleciendo simultáneamente la capacidad de análisis, la argumentación y la habilidad para procesar información compleja de forma estructurada.</p></div></aside>
        </div>
      </article>

      <article className="chapter" id="el-sonar">
        <SectionHeading number="02" eyebrow="CAPÍTULO DOS · ACÚSTICA SUBMARINA" title="El Sonar" subtitle="El instrumento que escucha lo inaudible para podernos mostrar lo que no vemos" />
        <FigureGallery images={figures.sonar} chapter="2" />
        <a className="sonar-download" href="/el_sonar.pdf" download="el_sonar.pdf">Descargar documento <span aria-hidden="true">↓</span></a>
        <div className="document-body">
          <TextBlock label="Síntesis técnica">El trabajo analizó el funcionamiento del sonar y la ecolocalización subacuática, detallando desde el comportamiento físico de las ondas de ultrasonido en el agua hasta el ciclo de emisión, rebote y el procesamiento de señales mediante conversión analógica-digital. Asimismo, abordó las fórmulas matemáticas para calcular la distancia real, los componentes principales como el transductor y el display, y la visualización final de la profundidad, la velocidad y la temperatura del entorno acuático.</TextBlock>
          <TextBlock label="Metodología">El proceso de aprendizaje se estructuró mediante la investigación escrita y la exposición oral, métodos que permitieron ordenar secuencialmente los conceptos teóricos y pasarlos a un plano dinámico a través de la interacción con los compañeros con una profunda explicación.</TextBlock>
          <TextBlock label="Análisis">Mientras que el trabajo escrito facilita la estructuración técnica y matemática del tema, la exposición fomenta la síntesis de la información, la claridad mediante la resolución de dudas y una comprensión profunda de la tecnología acústica marina.</TextBlock>
          <aside className="reflection"><span className="reflection-mark">“</span><div><h3>Reflexión personal</h3><p>La reflexión personal destaca que analizar y exponer esta tecnología permitió dimensionar cómo un pulso de sonido se transforma en una representación visual precisa para interpretar el entorno acuático invisible. Además, esta experiencia fortaleció las capacidades de análisis técnico, la oratoria frente al público y la habilidad para transmitir información compleja de manera lógica y comprensible.</p></div></aside>
        </div>
      </article>

      <section className="editorial-section conclusion" id="conclusión">
        <SectionHeading number="03" eyebrow="CIERRE ACADÉMICO" title="Conclusión" />
        <div className="document-body editorial-copy"><p>El desarrollo de las actividades recopiladas en este portafolio permitió trascender la visión de la informática convencional para comprender la magnitud y criticidad de los sistemas tecnológicos que operan en el medio marítimo. Tanto el estudio de la arquitectura de hardware y software en la Informática Marina como el análisis del procesamiento de señales en El Sonar demostraron que la seguridad y eficiencia en la navegación dependen directamente de la precisión, estabilidad e integración de estas herramientas. Asimismo, la combinación de metodologías como la defensa, la síntesis visual y la exposición oral fortaleció significativamente nuestras competencias de análisis técnico, comunicación efectiva y pensamiento crítico, consolidando bases sólidas para nuestra formación profesional.</p></div>
      </section>

      <section className="editorial-section references" id="referencias">
        <SectionHeading number="04" eyebrow="FUENTES CONSULTADAS" title="Referencias Bibliográficas" />
        <div className="bibliography-list" aria-label="Referencias bibliográficas">
          <p className="bibliography-entry pl-6 -indent-6">Circuito Eléctrico. (s. f.). <em>Esquemas eléctricos básicos: Sensor ultrasónico.</em> Recuperado el 24 de mayo de 2026, de <a href="https://circuitoelectrico.com/esquemas-electricosbasicos/sensores/sensor-ultrasonico/" target="_blank" rel="noopener noreferrer">https://circuitoelectrico.com/esquemas-electricosbasicos/sensores/sensor-ultrasonico/</a></p>
          <p className="bibliography-entry pl-6 -indent-6">Eric Boats Blanes. (s. f.). <em>Características técnicas: ¿Cómo funciona el sonar?</em> Recuperado el 24 de mayo de 2026, de <a href="https://ericboatsblanes.com/blog-caracteristicas-tecnicas/comofunciona-el-sonar/" target="_blank" rel="noopener noreferrer">https://ericboatsblanes.com/blog-caracteristicas-tecnicas/comofunciona-el-sonar/</a></p>
          <p className="bibliography-entry pl-6 -indent-6">Ingeniería Mecafenix. (s. f.). <em>Convertidor analógico a digital: ¿Qué es y cómo funciona?</em> Recuperado el 24 de mayo de 2026, de <a href="https://www.ingmecafenix.com/electronica/componentes/convertidor-analogico-a-digital/" target="_blank" rel="noopener noreferrer">https://www.ingmecafenix.com/electronica/componentes/convertidor-analogico-a-digital/</a></p>
          <p className="bibliography-entry pl-6 -indent-6">National Geographic España. (2025, 14 de enero). <em>¿Por qué el sonido viaja más rápido en el agua que en el aire?</em> National Geographic. <a href="https://www.nationalgeographic.com.es/ciencia/porque-sonido-viaja-mas-rapido-agua-que-aire_24324" target="_blank" rel="noopener noreferrer">https://www.nationalgeographic.com.es/ciencia/porque-sonido-viaja-mas-rapido-agua-que-aire_24324</a></p>
          <p className="bibliography-entry pl-6 -indent-6">National Oceanic and Atmospheric Administration. (2025, abril). <em>Hoja de datos del sonar</em> [Archivo PDF]. National Ocean Service. <a href="https://oceanexplorer.noaa.gov/wpcontent/uploads/2025/04/sonar-fact-sheet-ESP.pdf" target="_blank" rel="noopener noreferrer">https://oceanexplorer.noaa.gov/wpcontent/uploads/2025/04/sonar-fact-sheet-ESP.pdf</a></p>
          <p className="bibliography-entry pl-6 -indent-6">Neumi. (2025, 23 de noviembre). <em>open_echo</em> [Repositorio de GitHub]. GitHub. <a href="https://github.com/Neumi/open_echo/" target="_blank" rel="noopener noreferrer">https://github.com/Neumi/open_echo/</a></p>
          <p className="bibliography-entry pl-6 -indent-6">Pronautic. (s. f.). <em>¿Cómo funciona el sonar?</em> Recuperado el 24 de mayo de 2026, de <a href="https://pronautictc.com/como-funciona-el-sonar/" target="_blank" rel="noopener noreferrer">https://pronautictc.com/como-funciona-el-sonar/</a></p>
          <p className="bibliography-entry pl-6 -indent-6">Real Academia Española. (s. f.). Ecolocalización. En <em>Diccionario de la lengua española</em> (Edición del Tricentenario). Recuperado el 24 de mayo de 2026, de <a href="https://dle.rae.es/ecolocalización" target="_blank" rel="noopener noreferrer">https://dle.rae.es/ecolocalización</a></p>
        </div>
      </section>

      <section className="editorial-section farewell" id="despedida">
        <SectionHeading number="05" eyebrow="AGRADECIMIENTO" title="Despedida" />
        <div className="farewell-copy"><p className="farewell-lead">¡Muchas gracias por su atención!</p><p>Agradecemos sinceramente que haya tomado parte de su tiempo para recorrer y leer este portafolio digital. Esperamos que la recopilación de estos temas y análisis refleje nuestro compromiso académico.</p><p className="signoff"><strong>Atentamente: Sebastián Piñango y Yuriell Marín.</strong><span>Informática Básica — Prof. José Gregorio López</span></p></div>
      </section>
      <footer className="footer"><div className="footer-meta"><span>Informática Básica <i>•</i> Prof. José Gregorio López</span><span>Sebastián Piñango y Yuriell Marín</span></div><a href="#portada">Volver arriba <span>↑</span></a></footer>
    </main>
  </>
}
