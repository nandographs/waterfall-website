import { ArrowRight, Menu, Plus, X } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { whatsappLink } from "@/lib/forms";
import "./bionlife.css";

const CONSULTANT_URL = whatsappLink(
  "Olá! Vim pelo site da BionLife e quero ajuda para escolher o colchão ideal.",
);
const PAGE_TITLE = "BionLife | Conforto, bem-estar e tecnologia para o seu descanso";
const PAGE_DESCRIPTION = "Conheça as linhas de colchões BionLife. Diferentes sensações de conforto, tecnologia em camadas e ajuda para escolher o seu.";

const navItems = [
  { label: "Colchões", href: "#modelos" },
  { label: "Conforto", href: "#bem-estar" },
  { label: "Ionização", href: "#ionizacao" },
  { label: "Tecnologia", href: "#tecnologia" },
  { label: "Dúvidas", href: "#duvidas" },
];

const lines = [
  {
    name: "Especiais",
    swatch: "var(--bl-swatch-1)",
    feel: "Completo e sofisticado",
    description: "Construções sofisticadas e a combinação mais completa de recursos da marca.",
    image: "elite",
    cardImage: "/images/bionlife-linha-especiais",
  },
  {
    name: "Relax",
    swatch: "var(--bl-swatch-2)",
    feel: "Macio e acolhedor",
    description: "Uma superfície que recebe o corpo com suavidade, do primeiro contato ao descanso.",
    image: "sense-pro",
    cardImage: "/images/bionlife-linha-relax",
  },
  {
    name: "A Vácuo",
    swatch: "var(--bl-swatch-3)",
    feel: "Macio e adaptável",
    description: "Conforto que acompanha o corpo, em uma embalagem prática para transportar.",
    image: "dream",
    cardImage: "/images/bionlife-linha-vacuo",
  },
  {
    name: "Magnético",
    swatch: "var(--bl-swatch-4)",
    feel: "Firme e estruturado",
    description: "Mais firmeza e sustentação, com ionização e recursos magnéticos na construção.",
    image: "benefits",
    cardImage: "/images/bionlife-linha-magnetico",
  },
];

// Fotos das linhas: 480px para celular e cards pequenos, 720px para o resto.
const lineImageSrcSet = (base: string) => `${base}-sm.webp 480w, ${base}.webp 720w`;

const faqs = [
  {
    question: "Todos os colchões têm ionização?",
    answer: "A ionização faz parte da proposta BionLife. Os outros recursos mudam conforme a linha e o modelo.",
  },
  {
    question: "Qual linha é mais macia?",
    answer: "As linhas Relax e A Vácuo.",
  },
  {
    question: "Qual linha é mais firme?",
    answer: "A linha Magnético.",
  },
  {
    question: "Qual é a linha mais completa?",
    answer: "A linha Especiais, que reúne o maior número de recursos da marca.",
  },
  {
    question: "Todos os colchões têm massagem?",
    answer: "Não. A massagem está em modelos e configurações específicas.",
  },
  {
    question: "Qual é a diferença entre Life Vibro e Cromos LCD?",
    answer: "O Life Vibro tem 8 tipos de massagem e até 15 minutos. O Cromos LCD tem 20 tipos, 5 intensidades e até 50 minutos.",
  },
  {
    question: "O que são as camadas do colchão?",
    answer: "São espumas diferentes na mesma construção: as de cima acolhem o corpo, as de baixo sustentam.",
  },
  {
    question: "Quanto tempo o colchão a vácuo leva para expandir?",
    answer: "Até 72 horas depois de abrir. Siga as orientações que vêm com o produto.",
  },
  {
    question: "A ionização e os recursos magnéticos substituem cuidados de saúde?",
    answer: "Não. São recursos de conforto e bem-estar, e não substituem orientação de um profissional de saúde.",
  },
];

// Vídeos pesados só começam a baixar quando a seção se aproxima da tela,
// para não disputar a conexão com o hero e o catálogo no carregamento inicial.
// O endereço fica em data-src até lá; o React não mexe no src do <source>.
function useDeferredVideo(ref: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const load = () => {
      video.querySelectorAll<HTMLSourceElement>("source[data-src]").forEach((source) => {
        source.src = source.dataset.src ?? "";
        source.removeAttribute("data-src");
      });
      video.load();
    };

    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        load();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [ref]);
}

function Wordmark() {
  return (
    <a href="#inicio" className="bl-wordmark" aria-label="BionLife — voltar ao início">
      <img src="/images/LOGO_BIONLIFE.svg" alt="BionLife" width={600} height={144} />
    </a>
  );
}
// Odômetro: cada dígito sobe até o seu número quando entra na tela.
// Os rolos ficam sempre no DOM do React, então o número nunca some num novo render.
function Odometer({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className="bl-odometer">
      <span className="bl-sr-only">{value}</span>
      {String(value).split("").map((digit, index) => (
        <span className="bl-digit" key={index} aria-hidden="true">
          <span
            className="bl-reel"
            style={{
              transform: shown ? `translateY(${-Number(digit) * 10}%)` : undefined,
              transitionDelay: `${140 + index * 110}ms`,
            }}
          >
            {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
}

// Ionização: íons negativos sobem devagar da superfície do colchão e se dissipam.
// Posições, tamanhos e tempos vêm de uma sequência fixa, então o desenho é igual em todo render.
const IONS = Array.from({ length: 34 }, (_, index) => {
  const seed = (index * 37 + 11) % 100;
  return {
    left: (index * 61 + 7) % 100,
    size: 18 + (seed % 4) * 4,
    duration: 10 + (seed % 7),
    delay: -((index * 1.7) % 16),
    drift: ((index % 5) - 2) * 10,
  };
});

function IonParticles() {
  return (
    <div className="bl-ions" aria-hidden="true">
      {IONS.map((ion, index) => (
        <span
          key={index}
          style={{
            left: `${ion.left}%`,
            width: ion.size,
            height: ion.size,
            animationDuration: `${ion.duration}s`,
            animationDelay: `${ion.delay}s`,
            "--drift": `${ion.drift}px`,
          } as React.CSSProperties}
        >
          −
        </span>
      ))}
    </div>
  );
}

// Magnetismo: o colchão visto de cima, com 80 pastilhas (8 × 10).
// Cada ponto pulsa com atraso proporcional à distância do centro: a onda se espalha pela superfície.
const MAGNET_COLUMNS = 8;
const MAGNET_ROWS = 10;

function MagneticField() {
  const centerX = (MAGNET_COLUMNS - 1) / 2;
  const centerY = (MAGNET_ROWS - 1) / 2;
  const maxDistance = Math.hypot(centerX, centerY);

  return (
    <div className="bl-magnetic-field" aria-hidden="true">
      <div className="bl-magnetic-mattress">
        {Array.from({ length: MAGNET_COLUMNS * MAGNET_ROWS }, (_, index) => {
          const distance = Math.hypot((index % MAGNET_COLUMNS) - centerX, Math.floor(index / MAGNET_COLUMNS) - centerY);
          return <span key={index} style={{ "--d": (distance / maxDistance).toFixed(3) } as React.CSSProperties} />;
        })}
      </div>
    </div>
  );
}

// Infravermelho: corte do colchão com as pastilhas aquecidas e ondas longas subindo delas.
const INFRARED_PELLETS = [60, 116, 172, 228, 284, 340];

function infraredWavePath(y: number) {
  // Onda longa e suave, mais larga que o quadro para poder deslizar de lado sem mostrar a ponta.
  let d = `M -100 ${y}`;
  for (let step = 0; step < 16; step += 1) {
    d += ` q 20 ${step % 2 === 0 ? -9 : 9} 40 0`;
  }
  return d;
}

function InfraredWaves() {
  return (
    <div className="bl-infrared-visual" aria-hidden="true">
      <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMax slice">
        <defs>
          <radialGradient id="bl-ir-pellet">
            <stop offset="0%" stopColor="#ffd08a" />
            <stop offset="55%" stopColor="#ff8a3d" />
            <stop offset="100%" stopColor="#d9481f" />
          </radialGradient>
          <linearGradient id="bl-ir-wave" x1="0" x2="1">
            <stop offset="0%" stopColor="#ff8a3d" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffb065" />
            <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((wave) => (
          <g className="bl-ir-wave" key={wave} style={{ animationDelay: `${wave * 1.25}s` }}>
            <path d={infraredWavePath(222)} />
          </g>
        ))}
        <rect className="bl-ir-mattress" x="-10" y="232" width="420" height="100" rx="14" />
        {INFRARED_PELLETS.map((x, index) => (
          <ellipse className="bl-ir-pellet" key={x} cx={x} cy="270" rx="17" ry="9" style={{ animationDelay: `${index * 0.35}s` }} />
        ))}
      </svg>
    </div>
  );
}

// Bioquântica: um traço que começa rápido e agitado (alerta) e termina longo e calmo (descanso).
const REST_WAVE_PATH = Array.from({ length: 481 }, (_, index) => {
  const t = index / 480;
  // A frequência e a altura caem ao longo do traço.
  const phase = 2 * Math.PI * (13 * t - 5.2 * t * t);
  const height = 12 + 62 * (1 - t) ** 1.4;
  return `${index ? "L" : "M"}${(t * 1200).toFixed(1)} ${(90 - Math.sin(phase) * height).toFixed(1)}`;
}).join(" ");

const restChanges = [
  { label: "Coração", alert: "Bate mais rápido", rest: "Desacelera" },
  { label: "Respiração", alert: "Curta e rápida", rest: "Lenta e profunda" },
  { label: "Músculos", alert: "Tensos", rest: "Relaxados" },
];

function RestWave() {
  return (
    <div className="bl-rest-wave" aria-hidden="true">
      {["base", "pulse"].map((layer) => (
        <svg className={`is-${layer}`} key={layer} viewBox="0 0 1200 180" preserveAspectRatio="none">
          <path d={REST_WAVE_PATH} vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  );
}

// Massagem: as fotos das quatro linhas se revezam, com troca suave.
function LineSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % lines.length), 3800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="bl-massage-image bl-slideshow">
      {lines.map((line, index) => (
        <img
          key={line.name}
          className={index === active ? "is-active" : undefined}
          src={`${line.cardImage}.webp`}
          srcSet={lineImageSrcSet(line.cardImage)}
          sizes="(max-width: 1023px) 100vw, 40vw"
          alt={index === active ? `Colchão da linha BionLife ${line.name} em um quarto` : ""}
          aria-hidden={index !== active}
          width={720}
          height={960}
          loading="lazy"
          decoding="async"
        />
      ))}
    </div>
  );
}

export default function BionLifePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const technologyRef = useRef<HTMLElement>(null);
  const layersVideoRef = useRef<HTMLVideoElement>(null);
  const chromoVideoRef = useRef<HTMLVideoElement>(null);
  useDeferredVideo(layersVideoRef);
  useDeferredVideo(chromoVideoRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const section = technologyRef.current;
    const video = layersVideoRef.current;
    if (!section || !video) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;
    let lastTimestamp = 0;

    // O avanço acompanha toda a rolagem da seção: começa quando ela entra na tela
    // e termina quando ela está saindo, em vez de se concentrar nos primeiros pixels.
    const targetTimeForScroll = () => {
      const bounds = section.getBoundingClientRect();
      const videoBounds = video.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      // A animação termina antes do fim da seção, com folga maior no celular.
      const finishFraction = window.innerWidth < 768 ? 0.45 : 0.55;

      // Enquanto o vídeo rola junto com a página, o avanço segue a travessia dele pela tela.
      const crossing = (viewportHeight + videoBounds.height) * finishFraction;
      const crossingProgress = (viewportHeight * 0.95 - videoBounds.top) / crossing;

      // Quando o vídeo fica preso na tela, a posição dele não muda: aí vale a rolagem da seção.
      const sectionStart = viewportHeight * 0.2;
      const sectionSpan =
        sectionStart + Math.max(1, bounds.height - videoBounds.height) * finishFraction;
      const sectionProgress = (sectionStart - bounds.top) / sectionSpan;

      const progress = Math.min(1, Math.max(0, Math.max(crossingProgress, sectionProgress)));
      return Math.min(video.duration - 0.04, progress * video.duration);
    };

    const updateVideoFrame = (timestamp: number) => {
      animationFrame = 0;
      if (reduceMotion.matches || !Number.isFinite(video.duration) || video.duration <= 0) return;

      const elapsed = lastTimestamp ? Math.min(0.1, (timestamp - lastTimestamp) / 1000) : 1 / 60;
      lastTimestamp = timestamp;

      const targetTime = targetTimeForScroll();
      const currentTime = video.currentTime;
      const distance = targetTime - currentTime;
      // Aproximação gradual do alvo: a imagem persegue a rolagem em vez de saltar.
      // O fator depende do tempo entre quadros para ficar igual em qualquer taxa de atualização.
      const smoothing = 1 - Math.exp(-elapsed / 0.14);
      const nextTime = Math.abs(distance) < 0.01 ? targetTime : currentTime + distance * smoothing;

      if (Math.abs(nextTime - currentTime) >= 1 / 240) {
        video.currentTime = nextTime;
      }

      if (Math.abs(targetTime - nextTime) >= 0.01) requestFrameUpdate();
    };

    const requestFrameUpdate = () => {
      if (!animationFrame) animationFrame = window.requestAnimationFrame(updateVideoFrame);
    };

    const prepareVideo = () => {
      if (reduceMotion.matches) return;

      const playback = video.play();
      if (!playback) {
        video.pause();
        requestFrameUpdate();
        return;
      }

      void playback
        .then(() => {
          video.pause();
          requestFrameUpdate();
        })
        .catch(() => {
          video.currentTime = 0.001;
          requestFrameUpdate();
        });
    };

    const onMotionPreferenceChange = () => {
      if (reduceMotion.matches) {
        if (animationFrame) window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        video.currentTime = 0;
      } else {
        requestFrameUpdate();
      }
    };

    video.pause();
    video.addEventListener("loadedmetadata", requestFrameUpdate);
    video.addEventListener("loadeddata", prepareVideo);
    window.addEventListener("scroll", requestFrameUpdate, { passive: true });
    window.addEventListener("resize", requestFrameUpdate, { passive: true });
    reduceMotion.addEventListener("change", onMotionPreferenceChange);
    if (video.readyState >= 2) prepareVideo();
    requestFrameUpdate();

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      video.removeEventListener("loadedmetadata", requestFrameUpdate);
      video.removeEventListener("loadeddata", prepareVideo);
      window.removeEventListener("scroll", requestFrameUpdate);
      window.removeEventListener("resize", requestFrameUpdate);
      reduceMotion.removeEventListener("change", onMotionPreferenceChange);
    };
  }, []);

  // Dois movimentos, cada um com um motivo:
  // o título entra palavra a palavra (ordem de leitura) e os números do controle
  // sobem no odômetro (é o número que diferencia um controle do outro).
  // Base: efeitos 16 e 18 de naocodei.com/free-code, em JavaScript puro.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const splitIntoWords = (element: HTMLElement) => {
      if (element.dataset.blSplit === "done") return;
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const textNodes: Text[] = [];
      while (walker.nextNode()) textNodes.push(walker.currentNode as Text);
      textNodes.forEach((node) => {
        const words = (node.textContent ?? "").split(/(\s+)/);
        if (!words.some((word) => word.trim())) return;
        const fragment = document.createDocumentFragment();
        words.forEach((word) => {
          if (!word.trim()) {
            fragment.appendChild(document.createTextNode(word));
            return;
          }
          const span = document.createElement("span");
          span.className = "bl-word";
          span.textContent = word;
          fragment.appendChild(span);
        });
        node.parentNode?.replaceChild(fragment, node);
      });
      element.dataset.blSplit = "done";
    };

    const revealWords = (element: HTMLElement) => {
      const words = element.querySelectorAll<HTMLElement>(".bl-word");
      words.forEach((word, index) => {
        window.setTimeout(() => word.classList.add("is-in"), index * 45);
      });
    };

    const headings = Array.from(document.querySelectorAll<HTMLElement>(".bl-split"));
    headings.forEach(splitIntoWords);
    // Só esconde o que ainda está abaixo da dobra: o que já está na tela fica visível.
    const armed = headings.filter((heading) => {
      if (heading.getBoundingClientRect().top > window.innerHeight * 0.9) {
        heading.classList.add("is-armed");
        return true;
      }
      return false;
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealWords(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.35 },
    );

    armed.forEach((element) => observer.observe(element));

    // Rede de segurança: se o observador não disparar, o título aparece assim mesmo.
    const safety = window.setTimeout(() => {
      armed.forEach((heading) => {
        if (heading.getBoundingClientRect().top < window.innerHeight) revealWords(heading);
      });
    }, 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    const hadBodyClass = document.body.classList.contains("bionlife-active");
    const metaUpdates = [
      ['meta[name="description"]', PAGE_DESCRIPTION],
      ['meta[name="keywords"]', "bionlife, colchão ionizado, colchão com massagem, colchão magnético, colchão para bem-estar"],
      ['meta[property="og:title"]', PAGE_TITLE],
      ['meta[property="og:description"]', PAGE_DESCRIPTION],
      ['meta[property="og:site_name"]', "BionLife"],
      ['meta[property="og:image"]', `${window.location.origin}/images/herobionlife.jpg`],
      ['meta[name="theme-color"]', "#f8f8f2"],
    ] as const;
    const previousMeta = metaUpdates.map(([selector, value]) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      const oldContent = element?.content ?? "";
      if (element) element.content = value;
      return [element, oldContent] as const;
    });
    document.title = PAGE_TITLE;
    document.body.classList.add("bionlife-active");
    return () => {
      document.title = previousTitle;
      if (!hadBodyClass) document.body.classList.remove("bionlife-active");
      previousMeta.forEach(([element, content]) => {
        if (element) element.content = content;
      });
    };
  }, []);

  return (
    <div className="bionlife-page" id="inicio">
      {/*
        THESIS: cada linha BionLife é uma cor da mesma cartela; a página é o catálogo de amostras,
        e recusa o arranjo padrão de colchão (hero com foto de casal, cards arredondados, selos).
        OWN-WORLD: campos de cor chapados em quatro valores de um verde só, tinta #0E1310 sobre papel
        #F1F2EE, grotesca Archivo com largura variável, fios de 1px, cantos retos, zero sombra.
        STORY: o visitante lê as quatro sensações como amostras, escolhe a sua e fala com um consultor.
        FIRST VIEWPORT: tela dividida, campo verde-sinal à esquerda com o título em escala grande e o
        botão em tinta cheia, foto sangrando à direita, régua técnica escura logo abaixo da dobra.
        FORM: cartela de amostras, candidata 3 da lista ordenada; seed bion01, índice indicado 3.
        FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review,
        the verdict, DESIGN.md, and every shipping raster carrying its provenance.
      */}
      <a className="bl-skip-link" href="#conteudo">Pular para o conteúdo</a>
      <header className={`bl-header ${scrolled || menuOpen ? "is-solid" : "is-over"}`}>
        <Wordmark />
        <nav className="bl-desktop-nav" aria-label="Navegação principal">
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="bl-header-actions">
          <a className="bl-button bl-header-cta" href={CONSULTANT_URL} target="_blank" rel="noopener noreferrer">
            Falar com um consultor <ArrowRight size={15} aria-hidden="true" />
          </a>
          <button
            className="bl-menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="bl-mobile-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <nav
          id="bl-mobile-nav"
          className="bl-mobile-nav"
          aria-label="Navegação móvel"
          hidden={!menuOpen}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setMenuOpen(false);
              document.querySelector<HTMLButtonElement>(".bl-menu-toggle")?.focus();
            }
          }}
        >
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}<ArrowRight size={16} aria-hidden="true" />
            </a>
          ))}
          <a href={CONSULTANT_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Falar com um consultor</a>
        </nav>
      </header>

      <main id="conteudo">
        <section className="bl-hero" aria-labelledby="bl-hero-title">
          <div className="bl-hero-copy">
            <h1 id="bl-hero-title">Seu corpo sente<br />onde descansa.</h1>
            <p>Encontre o conforto que combina com você.<br className="bl-desktop-break" /> Do mais macio ao mais firme, conheça seu BionLife.</p>
            <a className="bl-button" href="#modelos">Explorar os colchões <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <picture className="bl-hero-image">
            <source media="(max-width: 639px)" srcSet="/images/bionlife-capa-mobile.webp" width={900} height={1600} />
            <img src="/images/bionlife-capa.webp" srcSet="/images/bionlife-capa-sm.webp 1280w, /images/bionlife-capa.webp 1920w" sizes="100vw" alt="Família lendo junta sobre um colchão BionLife azul em um quarto iluminado" width={1920} height={1080} loading="eager" fetchPriority="high" decoding="async" />
          </picture>
        </section>

        <section id="modelos" className="bl-section bl-catalog" aria-labelledby="bl-model-title">
          <div className="bl-section-heading">
            <h2 id="bl-model-title" className="bl-split">Qual é o seu conforto? <span className="bl-dim">Quatro linhas. Diferentes formas de se sentir em casa.</span></h2>
          </div>
          <div className="bl-product-grid">
            {lines.map((line) => {
              const href = whatsappLink(`Olá! Vim pelo site da BionLife e quero conhecer a linha ${line.name}. Podem me ajudar com os modelos e configurações?`);
              return (
                <article
                  className="bl-product"
                  key={line.name}
                  style={{ "--swatch": line.swatch } as React.CSSProperties}
                >
                  <a className="bl-product-image" href={href} target="_blank" rel="noopener noreferrer" aria-label={`Conhecer a linha ${line.name} com um consultor`}>
                    <img
                      src={`${line.cardImage}.webp`}
                      srcSet={lineImageSrcSet(line.cardImage)}
                      sizes="(max-width: 767px) 82vw, (max-width: 1023px) 50vw, 25vw"
                      alt={`Colchão da linha BionLife ${line.name} em um quarto`}
                      width={720}
                      height={960}
                      loading="lazy"
                      decoding="async"
                    />
                    <span aria-hidden="true"><ArrowRight size={19} /></span>
                  </a>
                  <div className="bl-product-heading">
                    <h3>{line.name}</h3>
                    <p>{line.feel}</p>
                  </div>
                  <p className="bl-product-description">{line.description}</p>
                  <a className="bl-text-link" href={href} target="_blank" rel="noopener noreferrer">
                    Conhecer a linha <ArrowRight size={15} aria-hidden="true" />
                    <span className="bl-sr-only">{line.name}</span>
                  </a>
                </article>
              );
            })}
          </div>
          <p className="bl-catalog-note">Os recursos mudam conforme a linha e o modelo.</p>
        </section>

        <section id="bem-estar" className="bl-lifestyle bl-section" aria-labelledby="bl-comfort-title">
          <div className="bl-lifestyle-image">
            <img src="/images/bionlife-bemestar.webp" srcSet="/images/bionlife-bemestar-sm.webp 900w, /images/bionlife-bemestar.webp 1600w" sizes="100vw" alt="Família abraçada sobre um colchão BionLife" width={1600} height={900} loading="lazy" decoding="async" />
          </div>
          <div className="bl-editorial-copy">
            <h2 id="bl-comfort-title" className="bl-split">Deitar. Desacelerar. <span>Se sentir em casa.</span></h2>
            <p>O conforto começa no primeiro contato. Na maciez que acolhe, no apoio que sustenta e na liberdade para encontrar sua posição.</p>
            <p>Por isso, cada linha BionLife tem uma forma diferente de receber o corpo.</p>
            <a className="bl-text-link" href="#modelos">Encontre a sua <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </section>

        <section id="ionizacao" className="bl-ionization bl-section" aria-labelledby="bl-ionization-title">
          <IonParticles />
          <div className="bl-ionization-content">
            <h2 id="bl-ionization-title" className="bl-split">Ionização BionLife</h2>
            <p className="bl-ionization-lead">A Ionização BionLife utiliza minerais que liberam íons negativos no espaço próximo ao corpo enquanto você está deitado.</p>
            <p>Integrada ao colchão, a tecnologia foi pensada para favorecer uma sensação de relaxamento, equilíbrio e bem-estar. Depois de um dia exigente, ela se soma ao conforto da superfície para tornar o momento de descanso mais agradável.</p>
            <p className="bl-ionization-close">Um cuidado discreto que acompanha você enquanto descansa.</p>
          </div>
        </section>

        <section ref={technologyRef} id="tecnologia" className="bl-technology bl-section" aria-labelledby="bl-technology-title">
          <div className="bl-editorial-copy">
            <h2 id="bl-technology-title" className="bl-split">O conforto vem de dentro. <span className="bl-dim">Camadas que trabalham juntas para acolher o corpo e sustentar o descanso.</span></h2>
            <dl className="bl-tech-list">
              <div><dt>Camadas que se adaptam</dt><dd>Espumas diferentes: as de cima acolhem, as de baixo sustentam.</dd></div>
              <div><dt>Resposta aos movimentos</dt><dd>Voltam à forma quando você muda de posição.</dd></div>
              <div><dt>Ionização integrada</dt><dd>Presente na construção BionLife, junto às camadas do colchão.</dd></div>
            </dl>
            <p className="bl-fine-print">Os recursos mudam conforme o modelo.</p>
          </div>
          <div className="bl-layer-video">
            <video
              ref={layersVideoRef}
              muted
              playsInline
              preload="auto"
              aria-label="Animação das camadas internas de um colchão BionLife"
              disablePictureInPicture
            >
              <source data-src="/videos/colchaocamadas-scrub.mp4" type="video/mp4" />
            </video>
            <span>Imagem ilustrativa</span>
          </div>
        </section>

        <section id="magnetismo" className="bl-magnetic bl-section" aria-labelledby="bl-magnetic-title">
          <div className="bl-magnetic-visual">
            <MagneticField />
            <div className="bl-magnetic-stats">
              <p className="bl-metric"><Odometer value={800} /> <small>Gauss de emissão aproximada</small></p>
              <p className="bl-metric"><Odometer value={80} /> <small>pontos magnéticos, nos modelos compatíveis</small></p>
            </div>
          </div>
          <div className="bl-magnetic-copy">
            <h2 id="bl-magnetic-title" className="bl-split">Um campo magnético presente durante o seu descanso.</h2>
            <h3 className="bl-magnetic-eyebrow">Tecnologia Magnética BionLife</h3>
            <p>Pastilhas magnéticas são distribuídas estrategicamente pela estrutura do colchão para criar um <strong>campo magnético permanente e contínuo</strong> ao redor da superfície de descanso.</p>
            <p>Com emissão aproximada de <strong>800 Gauss</strong>, a tecnologia magnética integra a proposta de bem-estar da BionLife e atua durante todo o tempo em que você permanece sobre o colchão.</p>
            <p>Não exige ativação, configuração ou qualquer mudança na rotina.</p>
            <p>Ela permanece incorporada à estrutura, trabalhando junto às demais tecnologias BionLife enquanto o corpo desacelera e entra em descanso.</p>
            <div className="bl-magnetic-points">
              <h3>Até 80 pontos magnéticos distribuídos pelo colchão.</h3>
              <p>Nos modelos compatíveis, dezenas de pastilhas são posicionadas ao longo da superfície para ampliar a presença do campo magnético e criar uma experiência uniforme em diferentes regiões do corpo.</p>
            </div>
            <p>Combinada à ionização, ao infravermelho longo e aos sistemas de massagem, a tecnologia magnética compõe uma experiência de descanso pensada para <strong>relaxamento, conforto e bem-estar</strong>.</p>
            <p className="bl-quantum-close bl-magnetic-close">Uma tecnologia que você não precisa ligar para estar presente.</p>
          </div>
        </section>

        <section id="infravermelho" className="bl-infrared bl-section" aria-labelledby="bl-infrared-title">
          <div className="bl-infrared-copy">
            <h2 id="bl-infrared-title" className="bl-split">Uma tecnologia integrada ao seu descanso</h2>
            <h3 className="bl-infrared-eyebrow">Infravermelho longo BionLife</h3>
            <p>As pastilhas de infravermelho longo ficam dentro do colchão. Seus minerais bioativos absorvem parte do calor natural do corpo e o reemitem em forma de ondas de infravermelho longo enquanto você descansa.</p>
            <p>O processo acontece de forma passiva, sem acionamento ou energia elétrica. Integradas à estrutura e distribuídas pela superfície do colchão, as pastilhas acompanham o descanso sem exigir mudanças na sua rotina.</p>
            <p>O infravermelho longo se soma à ionização, ao magnetismo e às demais tecnologias BionLife em uma experiência pensada para o conforto, o relaxamento e o bem-estar.</p>
            <div className="bl-infrared-close">
              <h3>Presente enquanto você descansa</h3>
              <p>Basta se deitar. O calor do seu corpo interage com uma tecnologia que já faz parte do colchão.</p>
            </div>
          </div>
          <InfraredWaves />
        </section>

        <section id="dor" className="bl-pain bl-section" aria-labelledby="bl-pain-title">
          <img className="bl-pain-image" src="/images/bionlife-dor.webp" srcSet="/images/bionlife-dor-sm.webp 900w, /images/bionlife-dor.webp 1600w" sizes="(max-width: 767px) 100vw, 70vw" width={1600} height={1067} alt="Homem sentado no escuro, curvado, com as mãos no rosto" loading="lazy" decoding="async" />
          <div className="bl-pain-copy">
            <h2 id="bl-pain-title" className="bl-split">Quem dorme com dor acorda cansado.</h2>
            <p>A dor que incomoda durante o dia continua ali quando você se deita. Ela faz você trocar de posição, acordar no meio da noite e levantar com o corpo pesado.</p>
            <p>Depois vira um ciclo: a dor atrapalha o sono, e o sono ruim deixa o corpo mais sensível à dor.</p>
          </div>
          <dl className="bl-pain-data">
            <div>
              <dt>619 milhões</dt>
              <dd>de pessoas viviam com dor lombar no mundo em 2020. É a maior causa de incapacidade do planeta. <small>Organização Mundial da Saúde</small></dd>
            </div>
            <div>
              <dt>31,7%</dt>
              <dd>dos adultos nas capitais brasileiras têm algum sintoma de insônia. <small>Vigitel 2025, Ministério da Saúde</small></dd>
            </div>
          </dl>
        </section>

        <section id="coluna" className="bl-spine bl-section" aria-labelledby="bl-spine-title">
          <div className="bl-spine-visual">
            <img src="/images/bionlife-coluna.webp" srcSet="/images/bionlife-coluna-sm.webp 640w, /images/bionlife-coluna.webp 1100w" sizes="(max-width: 767px) 94vw, 46vw" width={1100} height={1193} alt="Ressonância da coluna lombar vista de lado, com a região entre as vértebras destacada" loading="lazy" decoding="async" />
            <span className="bl-spine-glow" aria-hidden="true" />
          </div>
          <div className="bl-spine-copy">
            <h2 id="bl-spine-title" className="bl-split">Sua coluna passa o dia inteiro sustentando você.</h2>
            <p className="bl-spine-lead">Sentado, em pé, dirigindo, carregando peso. A noite é quando essa carga finalmente diminui.</p>
            <p>Só que o peso do corpo não se divide por igual no colchão. Quando a superfície não acompanha as curvas, cada região sofre de um jeito:</p>
            <dl className="bl-spine-points">
              <div><dt>Cabeça e pescoço</dt><dd>Ficam desalinhados do resto da coluna.</dd></div>
              <div><dt>Ombros e quadril</dt><dd>Recebem a pressão e começam a incomodar.</dd></div>
              <div><dt>Lombar</dt><dd>Fica sem apoio, e os músculos seguem trabalhando para segurar o corpo.</dd></div>
            </dl>
            <p className="bl-spine-close">A região que mais precisava descansar é a que amanhece dolorida.</p>
          </div>
        </section>

        <section id="quantica" className="bl-bioq bl-section" aria-labelledby="bl-bioq-title">
          <img className="bl-bioq-image" src="/images/bionlife-neuronios.webp" srcSet="/images/bionlife-neuronios-sm.webp 900w, /images/bionlife-neuronios.webp 1800w" sizes="100vw" width={1800} height={1440} alt="Rede de neurônios vista ao microscópio, em verde" loading="lazy" decoding="async" />
          <div className="bl-bioq-copy">
            <h2 id="bl-bioq-title" className="bl-split">Energia Bioquântica BionLife</h2>
            <p className="bl-bioq-lead">Seu corpo funciona com sinais elétricos. É assim que os neurônios avisam a dor, comandam os músculos e dizem quando é hora de relaxar.</p>
            <p>A Energia Bioquântica parte dessa ideia: cuidar do ambiente em volta do corpo enquanto ele descansa. Para isso, reúne dentro do colchão minerais que liberam íons negativos e pastilhas que devolvem o seu calor em forma de infravermelho longo.</p>
          </div>
        </section>

        <section id="por-que-faz-bem" className="bl-good bl-section" aria-labelledby="bl-good-title">
          <div className="bl-good-copy">
            <h2 id="bl-good-title" className="bl-split">Seu descanso <span className="bl-dim">também é cuidado.</span></h2>
            <p className="bl-good-lead">O dia pede muito de você. A noite é o seu momento de receber cuidado, e cada parte do colchão tem um papel nisso.</p>
            <dl className="bl-good-list">
              <div><dt>Calor suave para a musculatura</dt><dd>O corpo aquece as pastilhas, e elas devolvem parte desse calor. A sensação de aquecimento ajuda os músculos a soltar a tensão do dia.</dd></div>
              <div><dt>Íons negativos perto do corpo</dt><dd>Os minerais liberam íons no espaço onde você dorme e deixam o ambiente de descanso mais agradável.</dd></div>
              <div><dt>Apoio onde a coluna precisa</dt><dd>As camadas de cima acolhem ombros e quadril. As de baixo sustentam a lombar.</dd></div>
              <div><dt>Horas seguidas de contato</dt><dd>Uma massagem ou uma sessão de relaxamento dura minutos. O colchão acompanha você a noite inteira, sem mudar nada na sua rotina.</dd></div>
            </dl>
          </div>
          <img className="bl-good-image" src="/images/bionlife-magnetico-quarto.webp" srcSet="/images/bionlife-magnetico-quarto-sm.webp 640w, /images/bionlife-magnetico-quarto.webp 1080w" sizes="(max-width: 767px) 94vw, 44vw" width={1080} height={1440} alt="Colchão BionLife Magnético azul em um quarto claro, com luz suave" loading="lazy" decoding="async" />
        </section>

        <section id="bioquantica-descanso" className="bl-rest bl-section" aria-labelledby="bl-rest-title">
          <div className="bl-rest-top">
            <h2 id="bl-rest-title" className="bl-split">Do alerta ao descanso. <span className="bl-dim">O corpo muda de ritmo quando você para.</span></h2>
            <div className="bl-rest-copy">
              <p>Durante o dia, o sistema nervoso mantém você atento. Quando você se deita e relaxa, ele muda de função e o corpo começa a repor a energia que gastou.</p>
              <p>A Energia Bioquântica BionLife foi pensada para essas horas. Ela fica dentro do colchão e acompanha o seu descanso do momento em que você se deita até a hora de levantar.</p>
            </div>
          </div>
          <div className="bl-rest-scale">
            <span>Modo alerta</span>
            <span>Modo descanso</span>
          </div>
          <RestWave />
          <dl className="bl-rest-changes">
            {restChanges.map((change) => (
              <div key={change.label}>
                <dt>{change.label}</dt>
                <dd><span className="bl-sr-only">Em alerta: </span>{change.alert}</dd>
                <dd className="is-rest"><ArrowRight size={18} aria-hidden="true" /><span><span className="bl-sr-only">Em descanso: </span>{change.rest}</span></dd>
              </div>
            ))}
          </dl>
          <p className="bl-rest-close">Oito horas por noite são um terço do seu dia. É esse tempo que o seu colchão acompanha.</p>
        </section>

        <section id="massagem" className="bl-massage bl-section" aria-labelledby="bl-massage-title">
          <LineSlideshow />
          <div className="bl-editorial-copy">
            <h2 id="bl-massage-title" className="bl-split">O descanso pode começar antes do sono.</h2>
            <div className="bl-massage-columns">
              <div className="bl-massage-col">
                <h3 className="bl-massage-eyebrow">Massagem integrada BionLife</h3>
                <p>O sistema de vibroterapia leva a massagem para dentro do próprio colchão, criando uma experiência pensada para relaxar o corpo antes e durante o descanso.</p>
                <p>As vibrações percorrem diferentes regiões do colchão e podem ser ajustadas de acordo com o momento, com diferentes programas, intensidades e tempos de funcionamento.</p>
                <p className="bl-massage-choice">É você quem escolhe como quer desacelerar.</p>
                <ul className="bl-massage-moments">
                  <li>Uma massagem mais leve no fim do dia.</li>
                  <li>Uma intensidade maior quando o corpo pede mais estímulo.</li>
                  <li>Ou alguns minutos de relaxamento antes de dormir.</li>
                </ul>
              </div>
              <div className="bl-massage-col">
                <div className="bl-massage-stats" aria-label="Nos sistemas mais completos">
                  <p className="bl-metric"><Odometer value={20} /> <small>tipos de massagem</small></p>
                  <p className="bl-metric"><Odometer value={5} /> <small>níveis de intensidade</small></p>
                  <p className="bl-metric"><Odometer value={50} /> <small>minutos por sessão</small></p>
                </div>
                <p className="bl-fine-print">Nos sistemas mais completos, com motores integrados à estrutura do colchão. Os recursos mudam conforme o modelo.</p>
                <p>Combinada às demais tecnologias BionLife, a massagem transforma o momento de deitar em algo que vai além do conforto da superfície.</p>
                <p className="bl-quantum-close bl-massage-close">O colchão deixa de ser apenas onde você descansa. Ele passa a participar desse descanso.</p>
                <a className="bl-text-link" href={whatsappLink("Olá! Vim pelo site da BionLife e quero conhecer os modelos com massagem.")} target="_blank" rel="noopener noreferrer">
                  Encontrar um modelo com massagem <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="cromoterapia" className="bl-chromo bl-section" aria-labelledby="bl-chromo-title">
          <div className="bl-chromo-media" aria-hidden="true">
            <video ref={chromoVideoRef} autoPlay muted loop playsInline preload="metadata">
              <source data-src="/videos/cromovid.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="bl-chromo-content">
            <h2 id="bl-chromo-title" className="bl-split">Cor que transforma o ambiente. <span className="bl-dim">Sensação que acompanha o corpo.</span></h2>
            <div className="bl-chromo-body">
              <h3 className="bl-chromo-eyebrow"><span className="bl-chromo-spectrum" aria-hidden="true" />Cromoterapia BionLife</h3>
              <p className="bl-chromo-lead">A cromoterapia utiliza diferentes frequências de luz e cor para criar estímulos sensoriais associados a estados de relaxamento, equilíbrio e bem-estar.</p>
              <ul className="bl-chromo-points">
                <li>Integrada aos modelos compatíveis da BionLife, ela transforma o momento de deitar em uma experiência mais envolvente, criando uma atmosfera pensada para desacelerar o corpo e preparar a mente para o descanso.</li>
                <li>Cada tonalidade produz uma percepção diferente no ambiente, permitindo criar momentos mais tranquilos, acolhedores ou energizantes de acordo com a experiência desejada.</li>
                <li>Combinada à massagem e às demais tecnologias BionLife, a cromoterapia amplia a sensação de cuidado e transforma o colchão em um espaço dedicado ao seu bem-estar.</li>
              </ul>
            </div>
            <p className="bl-quantum-close bl-chromo-close">Um ambiente diferente muda a forma como você se sente dentro dele.</p>
          </div>
        </section>

        <section className="bl-help bl-section" aria-labelledby="bl-help-title">
          <h2 id="bl-help-title">Seu próximo colchão<br />começa com uma conversa.</h2>
          <p>Conte como você gosta de dormir. Um consultor ajuda a escolher a linha, a firmeza e os recursos que fazem sentido para você.</p>
          <a className="bl-button" href={CONSULTANT_URL} target="_blank" rel="noopener noreferrer">Encontrar meu BionLife <ArrowRight size={16} aria-hidden="true" /></a>
          <span>Atendimento pelo WhatsApp</span>
        </section>

        <section id="duvidas" className="bl-faq bl-section" aria-labelledby="bl-faq-title">
          <div>
            <h2 id="bl-faq-title">Antes de escolher.</h2>
            <p>Respostas para suas dúvidas.</p>
          </div>
          <div className="bl-faq-list">
            {faqs.map((faq, index) => (
              <div className="bl-faq-item" key={faq.question}>
                <h3><button
                  type="button"
                  id={`bl-question-${index}`}
                  aria-expanded={openFaq === index}
                  aria-controls={`bl-answer-${index}`}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  {faq.question}<Plus size={18} aria-hidden="true" />
                </button></h3>
                <div id={`bl-answer-${index}`} aria-labelledby={`bl-question-${index}`} hidden={openFaq !== index}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bl-footer">
        <div className="bl-footer-top">
          <div><Wordmark /><p>Conforto para o seu jeito de descansar.</p></div>
          <nav aria-label="Navegação do rodapé">
            {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            <a href={CONSULTANT_URL} target="_blank" rel="noopener noreferrer">Fale conosco</a>
          </nav>
        </div>
        <p className="bl-health-note">Os recursos de bem-estar não substituem diagnóstico, tratamento ou orientação de profissionais de saúde.</p>
        <div className="bl-footer-bottom">
          <p>© {new Date().getFullYear()} BionLife. Uma marca Waterfall.</p>
          <a href="/politica-de-privacidade">Política de privacidade</a>
        </div>
      </footer>
    </div>
  );
}
