interface CategoryItem {
  icon: string;
  label: string;
  color: string;
}

const categories: CategoryItem[] = [
  { icon: '💻', label: 'Laptops',     color: 'primary' },
  { icon: '📱', label: 'Smartphones', color: 'success' },
  { icon: '🎧', label: 'Audio',       color: 'danger'  },
  { icon: '⌨️', label: 'Accesorios',  color: 'warning' },
  { icon: '🖨️', label: 'Impresoras',  color: 'info'    },
  { icon: '📷', label: 'Cámaras',     color: 'secondary'},
];

export default function CategoryBanner() {
  return (
    <section className="py-5 bg-white">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">Categorías</h2>
        <div className="row g-3 justify-content-center">
          {categories.map((cat) => (
            <div key={cat.label} className="col-4 col-sm-3 col-md-2">
              <div className="text-center p-3 rounded-3 border h-100 d-flex flex-column align-items-center justify-content-center gap-2" style={{ cursor: 'pointer' }}>
                <span style={{ fontSize: '2rem' }}>{cat.icon}</span>
                <span className={`small fw-semibold text-${cat.color}`}>
                  {cat.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}