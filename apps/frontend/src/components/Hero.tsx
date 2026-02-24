export function Hero() {
  return (
    <main className="hero">
      <section className="hero__content">
        <p className="hero__eyebrow">Bienvenido a Restaurante Aurora</p>
        <h1 className="hero__title">Sabores de autor en un ambiente íntimo</h1>
        <p className="hero__description">
          Estructura inicial de una landing productiva. El botón de reserva está listo para conectarse con backend cuando lo decidas.
        </p>
        <button className="hero__cta" type="button" aria-label="Reservar mesa">
          Reservar ahora
        </button>
      </section>
    </main>
  );
}
