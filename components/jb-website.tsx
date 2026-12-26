"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";

type StoreId = "alcabideche" | "sintra";

type Service = {
  name: string;
  duration: string;
  price: string;
};

type Store = {
  id: StoreId;
  shortName: string;
  name: string;
  address: string;
  locality: string;
  weekdayHours: string;
  saturdayHours: string;
  bookingUrl: string;
  heroImage: string;
  heroAspectRatio: string;
  services: Service[];
};

const STORES: Record<StoreId, Store> = {
  alcabideche: {
    id: "alcabideche",
    shortName: "Alcabideche",
    name: "JB Studio Capilar",
    address: "Rua Cesaltina Fialho Gouveia, 199, 2645-038 Alcabideche",
    locality: "Alcabideche",
    weekdayHours: "09:00–20:00",
    saturdayHours: "09:00–19:00",
    bookingUrl:
      "https://www.fresha.com/pt-PT/a/jb-studio-capilar-alcabideche-rua-cesaltina-fialho-gouveia-199-z19bk1x5/all-offer?venue=true",
    heroImage: "/images/hero-alcabideche.jpg",
    heroAspectRatio: "1307 / 740",
    services: [
      { name: "Corte degradê", duration: "45 min", price: "15 €" },
      { name: "Corte clássico", duration: "30 min", price: "15 €" },
      { name: "Barba", duration: "30 min", price: "10 €" },
      { name: "Cabelo + barba + sobrancelhas", duration: "1h15", price: "28 €" }
    ]
  },
  sintra: {
    id: "sintra",
    shortName: "Sintra",
    name: "JB Barbearia Moderna",
    address: "Avenida Chaby Pinheiro, 18, 2725-397 Algueirão-Mem Martins",
    locality: "Algueirão-Mem Martins",
    weekdayHours: "09:00–21:00",
    saturdayHours: "09:00–19:00",
    bookingUrl:
      "https://www.fresha.com/pt-PT/a/dany-barbershop-agendamentos-algueirao-mem-martins-algueirao-mem-martins-avenida-chaby-pinheiro-ppa5hmhd/all-offer?venue=true",
    heroImage: "/images/hero-sintra.jpg",
    heroAspectRatio: "935 / 529",
    services: [
      { name: "Corte degradê", duration: "45 min", price: "14 €" },
      { name: "Corte simples", duration: "30 min", price: "12 €" },
      { name: "Cabelo + barba", duration: "1h", price: "22 €" },
      { name: "Combo com Jhone Souza: cabelo, barba e sobrancelhas", duration: "1h30", price: "35 €" }
    ]
  }
};

const INSTAGRAM_URL = "https://www.instagram.com/jb.studiocapilar/";

const NAV_ITEMS = [
  ["Lojas", "#lojas"],
  ["Serviços", "#servicos"],
  ["Vantagens", "#vantagens"],
  ["Studio Capilar", "#studio-capilar"],
  ["Academy", "#academy"],
  ["Contactos", "#contactos"]
] as const;

function DotDivider() {
  return <div className="dot-divider" aria-hidden="true" />;
}

function Logo() {
  const [loaded, setLoaded] = useState(true);

  return (
    <a className="brand" href="#inicio" aria-label="JB Studio Capilar — início">
      {loaded ? (
        <Image
          src="/images/jb-logo.png"
          alt="JB Studio Capilar"
          width={164}
          height={54}
          className="brand-logo"
          onError={() => setLoaded(false)}
        />
      ) : (
        <span className="brand-fallback" aria-label="JB Studio Capilar">
          <span className="brand-monogram">JB</span>
          <span className="brand-name">STUDIO CAPILAR</span>
        </span>
      )}
    </a>
  );
}

function PhotoFrame({
  src,
  alt,
  label,
  className = "",
  priority = false,
  aspectRatio
}: {
  src: string;
  alt: string;
  label: string;
  className?: string;
  priority?: boolean;
  aspectRatio?: string;
}) {
  const [available, setAvailable] = useState(true);

  return (
    <figure className={`photo-frame ${className}`} style={aspectRatio ? { aspectRatio } : undefined}>
      {available ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={priority ? "(max-width: 700px) 100vw, 52vw" : "(max-width: 700px) 100vw, 42vw"}
          priority={priority}
          onError={() => setAvailable(false)}
        />
      ) : (
        <div className="photo-placeholder" role="img" aria-label={`Fotografia por adicionar: ${label}`}>
          <span className="placeholder-index">JB / IMAGEM</span>
          <span className="placeholder-label">{label}</span>
          <span className="placeholder-path">{src}</span>
        </div>
      )}
    </figure>
  );
}

function StoreSelector({
  selected,
  onChange
}: {
  selected: StoreId;
  onChange: (store: StoreId) => void;
}) {
  return (
    <div className="store-selector" aria-label="Escolher loja">
      <span className="selector-label">A tua loja</span>
      <div className="selector-options" role="group" aria-label="Selecionar localização">
        {(["alcabideche", "sintra"] as const).map((id) => (
          <button
            key={id}
            className={selected === id ? "selector-option is-active" : "selector-option"}
            type="button"
            aria-pressed={selected === id}
            onClick={() => onChange(id)}
          >
            {STORES[id].shortName}
          </button>
        ))}
      </div>
    </div>
  );
}

function BookingLink({
  store,
  children,
  className = "button button-primary",
  onClick
}: {
  store: Store;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      className={className}
      href={store.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
    >
      {children}
    </a>
  );
}

export default function JBWebsite() {
  const [selectedStore, setSelectedStore] = useState<StoreId>("alcabideche");
  const [menuOpen, setMenuOpen] = useState(false);
  const store = STORES[selectedStore];
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(store.address)}&output=embed`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(store.address)}`;

  const chooseStore = (id: StoreId) => {
    setSelectedStore(id);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="inicio">
      <header className="site-header">
        <div className="header-inner">
          <Logo />

          <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
            {NAV_ITEMS.map(([label, href]) => (
              <a href={href} key={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <StoreSelector selected={selectedStore} onChange={chooseStore} />
            <BookingLink store={store} className="button button-primary header-booking">
              Marcar agora
            </BookingLink>
          </div>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
        <div id="mobile-menu" className={menuOpen ? "mobile-menu is-open" : "mobile-menu"}>
          {NAV_ITEMS.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <BookingLink store={store} className="button button-primary mobile-menu-booking" onClick={closeMenu}>
            Marcar na {store.shortName}
          </BookingLink>
        </div>
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-dots" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> JB STUDIO CAPILAR <span>·</span> ALCABIDECHE + SINTRA</p>
            <h1 id="hero-title">Dois espaços.<br /><span>Um padrão de</span><br />excelência.</h1>
            <p className="hero-description">
              Cabelo, barba e soluções capilares com técnica e atenção ao detalhe.
              Escolhe o espaço que te fica melhor e reserva o teu momento.
            </p>
            <div className="hero-actions">
              <BookingLink store={store}>Marcar na {store.shortName}</BookingLink>
              <a className="text-link" href="#lojas">Conhecer os espaços</a>
            </div>
            <div className="hero-stats" aria-label="Indicadores JB Studio Capilar">
              <div><strong>5,0</strong><span>no Fresha</span></div>
              <div><strong>800+</strong><span>avaliações</span></div>
              <div><strong>10+</strong><span>anos de experiência</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <PhotoFrame
              key={store.id}
              src={store.heroImage}
              priority
              aspectRatio={store.heroAspectRatio}
              alt={`Espaço JB Studio Capilar em ${store.shortName}`}
              label={`Fotografia real do espaço de ${store.shortName}`}
              className="hero-photo"
            />
            <div className="hero-photo-caption">
              <span>01 / 02</span>
              <span>{store.name}</span>
            </div>
            <div className="hero-side-note">TÉCNICA · DETALHE · IDENTIDADE</div>
          </div>
        </div>
        <div className="container hero-bottomline">
          <span>DO PRIMEIRO CORTE À SOLUÇÃO CAPILAR</span>
          <span>ESCOLHE A TUA LOJA NO TOPO</span>
        </div>
      </section>

      <DotDivider />

      <section className="section locations-section" id="lojas" aria-labelledby="locations-title">
        <div className="container">
          <div className="section-heading heading-split">
            <div>
              <p className="section-index">01 — ONDE ESTAMOS</p>
              <h2 id="locations-title">Dois espaços.<br /><span>A mesma atenção.</span></h2>
            </div>
            <p className="section-intro">
              Escolhe a localização. A informação desta página acompanha a tua escolha,
              incluindo os serviços e a marcação online.
            </p>
          </div>

          <div className="locations-layout">
            <div className="location-list">
              {(Object.keys(STORES) as StoreId[]).map((id, index) => {
                const item = STORES[id];
                const isSelected = selectedStore === id;
                return (
                  <article className={isSelected ? "location-row is-selected" : "location-row"} key={id}>
                    <span className="location-number">0{index + 1}</span>
                    <div className="location-main">
                      <p className="eyebrow">{item.shortName}</p>
                      <h3>{item.name}</h3>
                      <p>{item.address}</p>
                      <span className="location-hours">
                        Seg.–Sex. {item.weekdayHours} <span>·</span> Sáb. {item.saturdayHours}
                      </span>
                    </div>
                    <button
                      className="location-select"
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => chooseStore(id)}
                    >
                      {isSelected ? "Loja selecionada" : "Escolher loja"}
                    </button>
                  </article>
                );
              })}
            </div>

            <aside className="location-detail" aria-live="polite">
              <div className="detail-topline">
                <span>LOCALIZAÇÃO SELECIONADA</span>
                <span className="detail-marker">● {store.shortName}</span>
              </div>
              <h3>{store.name}</h3>
              <p className="detail-address">{store.address}</p>
              <div className="opening-hours">
                <div><span>Segunda a sexta</span><strong>{store.weekdayHours}</strong></div>
                <div><span>Sábado</span><strong>{store.saturdayHours}</strong></div>
                <div><span>Domingo</span><strong>Fechado</strong></div>
              </div>
              <div className="map-frame">
                <iframe
                  title={`Mapa da loja JB em ${store.shortName}`}
                  src={mapUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a className="text-link map-link" href={mapsLink} target="_blank" rel="noopener noreferrer">
                Abrir direções no Google Maps
              </a>
              <BookingLink store={store} className="button button-primary location-booking">
                Marcar nesta loja
              </BookingLink>
            </aside>
          </div>
        </div>
      </section>

      <DotDivider />

      <section className="section services-section" id="servicos" aria-labelledby="services-title">
        <div className="container">
          <div className="section-heading heading-split">
            <div>
              <p className="section-index">02 — O QUE FAZEMOS</p>
              <h2 id="services-title">O essencial.<br /><span>Bem executado.</span></h2>
            </div>
            <div className="services-context" aria-live="polite">
              <span>PREÇÁRIO DE</span>
              <strong>{store.shortName}</strong>
              <p>Os valores apresentados correspondem à loja selecionada.</p>
            </div>
          </div>

          <div className="services-layout">
            <div className="service-list" aria-live="polite">
              {store.services.map((service, index) => (
                <div className="service-line" key={`${store.id}-${service.name}`}>
                  <span className="service-index">0{index + 1}</span>
                  <div className="service-name">{service.name}</div>
                  <span className="service-duration">{service.duration}</span>
                  <strong className="service-price">{service.price}</strong>
                </div>
              ))}
              <p className="price-note">
                Os preços e a disponibilidade podem variar por profissional.
              </p>
            </div>

            <aside className="services-aside">
              <p className="eyebrow">PARA ALÉM DO CORTE</p>
              <h3>Mais opções.<br />A mesma exigência.</h3>
              <p>
                Também disponíveis na JB: barboterapia, química e pintura.
                Consulta a oferta atualizada e a disponibilidade na Fresha.
              </p>
              <BookingLink store={store} className="button button-outline">
                Ver serviços na Fresha
              </BookingLink>
              <PhotoFrame
                src="/images/services-detail.jpg"
                alt="Detalhe de um trabalho realizado na JB"
                label="Fotografia de um trabalho real"
                className="service-photo"
              />
            </aside>
          </div>
        </div>
      </section>

      <DotDivider />

      <section className="section benefits-section" id="vantagens" aria-labelledby="benefits-title">
        <div className="container">
          <div className="section-heading heading-split">
            <div>
              <p className="section-index">03 — MAIS DO QUE UMA MARCAÇÃO</p>
              <h2 id="benefits-title">A tua rotina.<br /><span>Com vantagens.</span></h2>
            </div>
            <p className="section-intro">
              Opções para quem faz da JB parte da sua rotina. Consulta as condições
              e escolhe a modalidade que faz sentido para ti.
            </p>
          </div>

          <div className="benefits-layout">
            <article className="club-panel">
              <div className="club-topline"><span>CLUBE CORTE LIVRE</span><span>01 / 03</span></div>
              <p className="club-price">54,90 <small>€/mês</small></p>
              <h3>Até 4 cortes.<br />Todos os meses.</h3>
              <p>Até quatro cortes por mês, com marcação em qualquer dia disponível.</p>
              <BookingLink store={store} className="button button-light">
                Consultar disponibilidade
              </BookingLink>
            </article>

            <div className="benefit-details">
              <article className="benefit-row">
                <span className="benefit-number">02</span>
                <div>
                  <p className="eyebrow">PACKS DE CORTES</p>
                  <h3>Mais cortes, à tua maneira.</h3>
                  <div className="pack-lines">
                    <div><span>Pack 5 cortes <small>· válido 3 meses</small></span><strong>67,50 €</strong></div>
                    <div><span>Pack 10 cortes <small>· válido 6 meses</small></span><strong>129 €</strong></div>
                  </div>
                  <p className="small-note">Os packs podem ser partilhados com familiares.</p>
                </div>
              </article>

              <article className="benefit-row points-row">
                <span className="benefit-number">03</span>
                <div>
                  <p className="eyebrow">PROGRAMA DE PONTOS</p>
                  <h3>Cada visita conta.</h3>
                  <p>
                    Recebes 1 ponto por cada 1 € gasto, com pontos extra ao avaliar.
                    Com 1000 pontos, desbloqueias uma recompensa Premium.
                  </p>
                  <span className="validity-note">Pontos válidos durante 12 meses.</span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <DotDivider />

      <section className="section studio-section" id="studio-capilar" aria-labelledby="studio-title">
        <div className="container studio-grid">
          <div className="studio-visual">
            <PhotoFrame
              src="/images/studio-capilar.jpg"
              alt="Trabalho de soluções capilares realizado no JB Studio Capilar"
              label="Fotografia real de micropigmentação ou solução capilar"
              className="studio-photo"
            />
            <span className="studio-visual-note">JB / STUDIO CAPILAR</span>
          </div>
          <div className="studio-copy">
            <p className="section-index">04 — STUDIO CAPILAR</p>
            <h2 id="studio-title">Soluções pensadas<br /><span>para ti.</span></h2>
            <p className="studio-lead">
              Cada solução é escolhida depois de uma avaliação individual.
              O objetivo é perceber o que procuras e o que faz sentido para ti.
            </p>
            <div className="capillary-list">
              <div><span>01</span><div><h3>Micropigmentação Scalp</h3><p>Efeito de maior densidade e definição do contorno.</p></div></div>
              <div><span>02</span><div><h3>Micropigmentação de barba</h3><p>Define o desenho e ajuda a disfarçar falhas.</p></div></div>
              <div><span>03</span><div><h3>Prótese capilar</h3><p>Soluções capilares selecionadas após avaliação.</p></div></div>
              <div><span>04</span><div><h3>Prótese fio a fio</h3><p>Uma opção de aspeto discreto e natural.</p></div></div>
              <div><span>05</span><div><h3>Manutenção de prótese</h3><p>Higienização e ajuste.</p></div></div>
            </div>
            <BookingLink store={store} className="button button-primary studio-cta">
              Marcar uma avaliação
            </BookingLink>
            <p className="studio-footnote">A marcação abre a Fresha da loja selecionada: {store.shortName}.</p>
          </div>
        </div>
      </section>

      <DotDivider />

      <section className="section academy-section" id="academy" aria-labelledby="academy-title">
        <div className="container academy-grid">
          <div className="academy-copy">
            <p className="section-index">05 — JOHNNY ACADEMY</p>
            <p className="academy-overline">APRENDER FAZENDO</p>
            <h2 id="academy-title">A próxima<br />etapa começa<br /><span>na prática.</span></h2>
            <p>
              Formação de barbearia com duração de 4 meses. Aulas à segunda e
              quarta-feira, às 20h, com prática de máquina, tesoura e acabamento.
            </p>
            <a className="button button-light" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Pedir informações no Instagram
            </a>
          </div>
          <div className="academy-side">
            <PhotoFrame
              src="/images/johnny-academy.jpg"
              alt="Formação de barbearia da Johnny Academy"
              label="Fotografia real de uma aula da Johnny Academy"
              className="academy-photo"
            />
            <div className="academy-facts">
              <div><span>DURAÇÃO</span><strong>4 meses</strong></div>
              <div><span>HORÁRIO</span><strong>2.ª e 4.ª · 20h</strong></div>
              <div><span>FOCO</span><strong>Máquina, tesoura e acabamento</strong></div>
            </div>
          </div>
        </div>
      </section>

      <DotDivider />

      <section className="section story-section" id="historia" aria-labelledby="story-title">
        <div className="container story-grid">
          <div className="story-heading">
            <p className="section-index">06 — A NOSSA HISTÓRIA</p>
            <h2 id="story-title">Feita de técnica.<br /><span>Movida por pessoas.</span></h2>
          </div>
          <div className="story-copy">
            <p className="story-year">DESDE 2015</p>
            <p className="story-lead">
              Jhone Souza criou a JB para juntar técnica, estilo e atenção pessoal.
              Com mais de uma década de experiência, a ideia mantém-se: cada pessoa
              merece um trabalho cuidado, pensado ao detalhe.
            </p>
            <a className="text-link dark-link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Acompanhar a JB no Instagram
            </a>
          </div>
        </div>
      </section>

      <DotDivider />

      <section className="section faq-section" id="perguntas" aria-labelledby="faq-title">
        <div className="container faq-grid">
          <div>
            <p className="section-index">07 — ANTES DE MARCARES</p>
            <h2 id="faq-title">Perguntas<br /><span>frequentes.</span></h2>
            <p className="faq-intro">O que precisas de saber antes da tua visita.</p>
          </div>
          <div className="faq-list">
            <details>
              <summary>Preciso de marcar?</summary>
              <p>Recomendamos a marcação online. A confirmação é feita de imediato pela Fresha.</p>
            </details>
            <details>
              <summary>Atendem crianças?</summary>
              <p>Sim. O atendimento é adaptado a crianças.</p>
            </details>
            <details>
              <summary>Como funcionam os packs família?</summary>
              <p>Um cliente compra o pack e os familiares podem utilizar os cortes dentro do prazo de validade.</p>
            </details>
            <details>
              <summary>Como escolho a solução capilar certa?</summary>
              <p>O primeiro passo é marcar uma avaliação. A solução é escolhida de acordo com cada caso.</p>
            </details>
          </div>
        </div>
      </section>

      <DotDivider />

      <section className="final-cta-section" aria-labelledby="final-cta-title">
        <div className="container final-cta">
          <div>
            <p className="section-index">08 — O TEU PRÓXIMO PASSO</p>
            <h2 id="final-cta-title">O teu lugar<br /><span>está à tua espera.</span></h2>
            <p>Escolhe a loja, encontra o horário certo e confirma a tua marcação online.</p>
          </div>
          <div className="final-cta-action">
            <span>LOJA SELECIONADA</span>
            <strong>{store.name}</strong>
            <BookingLink store={store} className="button button-primary final-booking">
              Marcar agora na {store.shortName}
            </BookingLink>
            <button type="button" className="final-change-store" onClick={() => {
              document.getElementById("lojas")?.scrollIntoView({ behavior: "smooth" });
            }}>
              Alterar loja
            </button>
          </div>
        </div>
      </section>

      <footer className="site-footer" id="contactos">
        <div className="container footer-main">
          <div className="footer-brand">
            <Logo />
            <p>Cabelo, barba e soluções capilares.<br />Alcabideche · Sintra</p>
          </div>
          <div className="footer-column">
            <span className="footer-heading">EXPLORAR</span>
            <a href="#lojas">Lojas</a>
            <a href="#servicos">Serviços</a>
            <a href="#vantagens">Vantagens</a>
            <a href="#studio-capilar">Studio Capilar</a>
            <a href="#academy">Johnny Academy</a>
          </div>
          <div className="footer-column">
            <span className="footer-heading">CONTACTOS</span>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={store.bookingUrl} target="_blank" rel="noopener noreferrer">Marcar na Fresha · {store.shortName}</a>
            <a href="#perguntas">Perguntas frequentes</a>
          </div>
          <div className="footer-column footer-store" aria-live="polite">
            <span className="footer-heading">LOJA ATUAL</span>
            <strong>{store.name}</strong>
            <span>{store.address}</span>
            <button type="button" onClick={() => document.getElementById("lojas")?.scrollIntoView({ behavior: "smooth" })}>
              Mudar localização
            </button>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} JB Studio Capilar</span>
          <span>Alcabideche · Sintra</span>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>

      <div className="mobile-booking-bar">
        <div className="mobile-booking-store">
          <span>LOJA</span>
          <strong>{store.shortName}</strong>
        </div>
        <BookingLink store={store} className="button button-primary mobile-booking-button">
          Marcar
        </BookingLink>
      </div>
    </main>
  );
}
