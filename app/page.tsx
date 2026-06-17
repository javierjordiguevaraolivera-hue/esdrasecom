import Image from "next/image";

const business = {
  name: "Esdras Ecom",
  legalName: "ESDRAS ECOM LLC",
  address: "6175 Adriatic Way, West Palm Beach, FL 33413",
  phone: "+1 786 268 9408",
  email: "info@esdrasecom.lat",
};

const navItems = [
  { label: "Inicio", href: "#" },
  { label: "Servicios", href: "#servicios" },
  { label: "Preguntas", href: "#preguntas" },
  { label: "Contacto", href: "#contacto" },
];

const services = [
  {
    title: "Catalogo",
    text: "Seleccion de productos utiles para el hogar, el trabajo y la vida diaria con informacion clara para comprar con confianza.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Pedidos",
    text: "Proceso de compra sencillo, confirmacion ordenada y seguimiento para que cada pedido llegue con buena comunicacion.",
    image:
      "https://images.unsplash.com/photo-1586880244386-8b3e34c8382c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Envios",
    text: "Coordinacion de entregas, actualizaciones de estado y soporte para mantener cada compra bien encaminada.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "Atencion",
    text: "Acompanamiento antes y despues de la compra para resolver dudas sobre productos, pagos y disponibilidad.",
    image:
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=1200&q=85",
  },
];

const faqs = [
  {
    question: "Que tipo de productos ofrecen?",
    answer:
      "Trabajamos con productos de uso cotidiano, articulos para el hogar y opciones practicas que se organizan por disponibilidad.",
  },
  {
    question: "Puedo consultar antes de comprar?",
    answer:
      "Si. Puedes pedir informacion del producto, disponibilidad, tiempos estimados y detalles importantes antes de confirmar.",
  },
  {
    question: "Tienen soporte para pedidos?",
    answer:
      "Si. Damos seguimiento a consultas, confirmaciones, pagos y estado general de los pedidos realizados.",
  },
  {
    question: "Como hago contacto?",
    answer:
      "Puedes usar los botones del sitio, escribir por correo o llamar cuando los datos oficiales queden conectados al dominio.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#eef5f3] text-[#13201c]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#eef5f3]/95 backdrop-blur">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-5 px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label={business.name}>
            <span className="grid size-11 place-items-center bg-[#0e7c66] text-lg font-black text-white">
              EE
            </span>
            <span className="max-w-48 text-sm font-black uppercase leading-4 tracking-[0.14em] sm:max-w-none">
              Esdras Ecom
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-black uppercase tracking-[0.14em] text-[#4b5f59] lg:flex">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-[#0e7c66]">
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#"
            className="inline-flex h-11 items-center justify-center bg-[#13201c] px-5 text-xs font-black uppercase tracking-[0.14em] text-white hover:bg-[#0e7c66]"
          >
            Comprar
          </a>
        </div>
      </header>

      <section className="relative min-h-[calc(100vh-80px)] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=2200&q=85"
          alt="Persona preparando una compra en linea"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,25,22,0.88),rgba(12,25,22,0.58)_47%,rgba(12,25,22,0.18))]" />

        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <p className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-[#f2b84b]">
              Tienda online y soluciones de compra
            </p>
            <h1 className="text-5xl font-black uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
              Compras practicas para un dia mas simple.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/82">
              Esdras Ecom conecta productos utiles, atencion clara y pedidos
              organizados para personas que quieren comprar sin vueltas y con
              informacion confiable.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#"
                className="inline-flex h-12 items-center justify-center bg-[#0e7c66] px-7 text-sm font-black uppercase tracking-[0.14em] text-white hover:bg-[#f2b84b] hover:text-[#13201c]"
              >
                Ver productos
              </a>
              <a
                href="#servicios"
                className="inline-flex h-12 items-center justify-center border border-white/70 px-7 text-sm font-black uppercase tracking-[0.14em] text-white hover:border-[#f2b84b] hover:text-[#f2b84b]"
              >
                Como funciona
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="bg-[#eef5f3] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 grid gap-6 lg:grid-cols-[0.8fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.26em] text-[#0e7c66]">
                Servicios
              </p>
              <h2 className="mt-3 text-4xl font-black uppercase leading-none sm:text-5xl">
                Compra, recibe y consulta facil.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-[#526660] lg:justify-self-end">
              Mantenemos una experiencia directa: productos bien presentados,
              comunicacion sencilla y soporte para que cada compra avance con
              orden desde la consulta hasta la entrega.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <article
                key={service.title}
                className="group overflow-hidden border border-black/10 bg-white shadow-[0_18px_45px_rgba(19,32,28,0.08)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#cfe1dc]">
                  <Image
                    src={service.image}
                    alt={`Servicio de mantenimiento de ${service.title}`}
                    fill
                    sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-2xl font-black uppercase">{service.title}</h3>
                  <p className="mt-3 min-h-24 text-sm leading-6 text-[#526660]">
                    {service.text}
                  </p>
                  <a
                    href="#"
                    className="mt-5 inline-flex h-10 items-center justify-center bg-[#13201c] px-4 text-xs font-black uppercase tracking-[0.14em] text-white hover:bg-[#0e7c66]"
                  >
                    Consultar
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="preguntas" className="bg-[#17332d] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.78fr_1fr] lg:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.26em] text-[#f2b84b]">
              Preguntas frecuentes
            </p>
            <h2 className="mt-3 text-4xl font-black uppercase leading-none sm:text-5xl">
              Respuestas claras antes de empezar.
            </h2>
            <a
              href="#"
              className="mt-8 inline-flex h-12 items-center justify-center bg-[#f2b84b] px-6 text-sm font-black uppercase tracking-[0.14em] text-[#13201c] hover:bg-white"
            >
              Contactar ahora
            </a>
          </div>

          <div className="grid gap-4">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border border-white/15 bg-white/[0.04] p-5 open:bg-white/[0.08]"
              >
                <summary className="cursor-pointer list-none text-lg font-black uppercase leading-6">
                  {faq.question}
                </summary>
                <p className="mt-4 text-sm leading-7 text-white/74">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer id="contacto" className="bg-[#0b1714] py-10 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-[1fr_1.4fr] lg:px-8">
          <div>
            <p className="text-xl font-black uppercase tracking-[0.14em]">
              {business.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/68">
              Comercio online enfocado en productos practicos, pedidos
              organizados y atencion clara para cada cliente.
            </p>
          </div>

          <div className="grid gap-5 text-sm leading-6 text-white/76 sm:grid-cols-3">
            <div>
              <p className="font-black uppercase text-white">Empresa</p>
              <p className="mt-2">{business.legalName}</p>
            </div>
            <div>
              <p className="font-black uppercase text-white">Direccion</p>
              <p className="mt-2">{business.address}</p>
            </div>
            <div>
              <p className="font-black uppercase text-white">Contacto</p>
              <p className="mt-2">{business.phone}</p>
              <p className="mt-2 break-words">{business.email}</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
