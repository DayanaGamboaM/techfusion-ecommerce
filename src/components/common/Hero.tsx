import Link from 'next/link';

export default function Hero() {
  return (
    <section className="bg-primary text-white py-5">
      <div className="container py-4">
        <div className="row align-items-center g-4">

          <div className="col-12 col-lg-6">
            <h1 className="display-4 fw-bold mb-3">
              Tecnología que
              <span className="text-warning"> transforma </span>
              tu mundo
            </h1>
            <p className="lead mb-4 text-white-50">
              Encuentra los mejores productos tecnológicos al mejor precio.
              Envío rápido y garantía en todos nuestros productos.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <Link href="/products" className="btn btn-warning btn-lg fw-semibold">
                Ver productos
              </Link>
              <Link href="#featured" className="btn btn-outline-light btn-lg">
                Destacados
              </Link>
            </div>
          </div>

          <div className="col-12 col-lg-6 text-center">
            <div
              className="bg-white bg-opacity-10 rounded-4 d-flex align-items-center justify-content-center"
              style={{ height: '300px' }}
            >
              <span style={{ fontSize: '8rem' }}>🖥️</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}