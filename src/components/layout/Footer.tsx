import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark text-white mt-auto py-5">
      <div className="container">
        <div className="row g-4">

          {/* Marca */}
          <div className="col-12 col-md-4">
            <h5 className="fw-bold text-primary mb-3">TechFusion</h5>
            <p className="text-secondary small">
              Tu tienda de confianza para productos tecnológicos de calidad.
            </p>
          </div>

          {/* Enlaces */}
          <div className="col-6 col-md-2">
            <h6 className="fw-semibold mb-3">Tienda</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link href="/products" className="text-secondary text-decoration-none">
                  Productos
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/cart" className="text-secondary text-decoration-none">
                  Carrito
                </Link>
              </li>
              <li className="mb-2">
                <Link href="/wishlist" className="text-secondary text-decoration-none">
                  Favoritos
                </Link>
              </li>
            </ul>
          </div>

          {/* Soporte */}
          <div className="col-6 col-md-2">
            <h6 className="fw-semibold mb-3">Soporte</h6>
            <ul className="list-unstyled small">
              <li className="mb-2">
                <Link href="#" className="text-secondary text-decoration-none">
                  Contacto
                </Link>
              </li>
              <li className="mb-2">
                <Link href="#" className="text-secondary text-decoration-none">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <hr className="border-secondary mt-4" />
        <p className="text-secondary small text-center mb-0">
          © {new Date().getFullYear()} TechFusion. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}