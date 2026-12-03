import { useState, useMemo, useEffect } from 'react';
import PageHero from './PageHero.jsx';
import {
  Search,
  FileText,
  Download,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ChevronRight,
  ArrowLeft,
  X,
  Info,
  FolderOpen,
  Calendar,
  Coins,
  Eye,
} from 'lucide-react';
import { gestionesDirecciones } from '../data/gestionesData.js';

export default function GestionesPage({ selectedItemSlug = '', onBackToHome }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeDireccion, setActiveDireccion] = useState('Todas');
  const [selectedEntry, setSelectedEntry] = useState(null);
  const [activeExpedicionCat, setActiveExpedicionCat] = useState(0);

  // Sincronizar ítem seleccionado cuando llega por URL (#gestiones-municipales/<slug>)
  useEffect(() => {
    if (!selectedItemSlug) {
      setSelectedEntry(null);
      return;
    }
    for (const dir of gestionesDirecciones) {
      const found = dir.items.find((item) => item.id === selectedItemSlug);
      if (found) {
        setSelectedEntry({ direccion: dir, item: found });
        setActiveExpedicionCat(0);
        return;
      }
    }
    setSelectedEntry(null);
  }, [selectedItemSlug]);

  // Cerrar visor/modal con tecla Escape
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && selectedEntry) {
        closeEntry();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedEntry]);

  const openEntry = (direccion, item) => {
    setSelectedEntry({ direccion, item });
    setActiveExpedicionCat(0);
    const targetHash = `#gestiones-municipales/${item.id}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
  };

  const closeEntry = () => {
    setSelectedEntry(null);
    if (window.location.hash !== '#gestiones-municipales') {
      window.location.hash = '#gestiones-municipales';
    }
  };

  const totalItems = useMemo(
    () => gestionesDirecciones.reduce((acc, dir) => acc + dir.items.length, 0),
    []
  );

  const filteredDirecciones = useMemo(() => {
    const clean = searchTerm.trim().toLowerCase();
    return gestionesDirecciones
      .filter((dir) => activeDireccion === 'Todas' || dir.id === activeDireccion)
      .map((dir) => {
        if (!clean) return dir;
        const dirMatches = dir.title.toLowerCase().includes(clean);
        const matchingItems = dir.items.filter((item) =>
          (item.title + ' ' + item.subtitle + ' ' + item.summary + ' ' + (item.badge || ''))
            .toLowerCase()
            .includes(clean)
        );
        return {
          ...dir,
          items: dirMatches && matchingItems.length === 0 ? dir.items : matchingItems,
        };
      })
      .filter((dir) => dir.items.length > 0);
  }, [searchTerm, activeDireccion]);

  return (
    <div className="subpage-view">
      <PageHero
        eyebrow="PORTAL DE ATENCIÓN CIUDADANA"
        title="Gestiones Municipales"
        subtitle="Accedé directamente a los requisitos, aranceles, calendarios y formularios PDF oficiales de cada dirección de la Municipalidad de Luque dentro de este portal."
        category="Gestiones"
        badge={`${gestionesDirecciones.length} Direcciones · ${totalItems} Trámites Oficiales`}
        onBackToHome={onBackToHome}
      />

      <section className="section-pad">
        <div className="container">
          {/* Buscador y Filtros por Dirección */}
          <div className="barrios-search-filter-wrap" style={{ marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', width: '100%' }}>
              <div className="search-field" style={{ flex: '1 1 300px', maxWidth: '440px' }}>
                <Search size={18} className="search-field-icon" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar trámite, registro, patente o plano..."
                  aria-label="Buscar gestión municipal"
                />
                {searchTerm && (
                  <button
                    className="clear-search-btn"
                    onClick={() => setSearchTerm('')}
                    aria-label="Limpiar búsqueda"
                  >
                    ×
                  </button>
                )}
              </div>

              <div className="category-filters" role="tablist" aria-label="Filtrar por dirección">
                <button
                  className={`cat-pill ${activeDireccion === 'Todas' ? 'active' : ''}`}
                  onClick={() => setActiveDireccion('Todas')}
                  role="tab"
                  aria-selected={activeDireccion === 'Todas'}
                >
                  <span>Todas</span>
                  <span className="cat-count">{totalItems}</span>
                </button>
                {gestionesDirecciones.map((dir) => {
                  const isActive = activeDireccion === dir.id;
                  return (
                    <button
                      key={dir.id}
                      className={`cat-pill ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveDireccion(dir.id)}
                      role="tab"
                      aria-selected={isActive}
                    >
                      <span>{dir.shortTitle}</span>
                      <span className="cat-count">{dir.items.length}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grilla de las 4 Direcciones (adaptación fiel de la estructura oficial en nuestra plantilla) */}
          {filteredDirecciones.length > 0 ? (
            <div className={`gestiones-direcciones-grid ${filteredDirecciones.length === 1 ? 'single-dir' : ''}`}>
              {filteredDirecciones.map((dir) => (
                <article className="gestion-dir-card" key={dir.id}>
                  <div
                    className="gestion-dir-accent"
                    style={{ backgroundColor: dir.accentColor }}
                  />

                  <div className="gestion-dir-logo-box">
                    <img
                      src={dir.logo}
                      alt={dir.title}
                      className="gestion-dir-logo-img"
                      loading="lazy"
                    />
                  </div>

                  <div className="gestion-dir-header">
                    <h3>{dir.title}</h3>
                    <span className="gestion-dir-count-pill">
                      {dir.items.length} {dir.items.length === 1 ? 'trámite disponible' : 'trámites disponibles'}
                    </span>
                  </div>

                  <ul className="gestion-dir-menu">
                    {dir.items.map((item) => {
                      const isPdf = Boolean(item.pdfUrl);
                      return (
                        <li key={item.id}>
                          <a
                            href={`#gestiones-municipales/${item.id}`}
                            className="gestion-menu-link"
                            onClick={(e) => {
                              e.preventDefault();
                              openEntry(dir, item);
                            }}
                          >
                            <span className="gestion-menu-link-main">
                              {isPdf ? (
                                <FileText size={15} className="gestion-menu-icon pdf" />
                              ) : (
                                <ChevronRight size={15} className="gestion-menu-icon" />
                              )}
                              <span>{item.title}</span>
                            </span>
                            {isPdf && <span className="gestion-pdf-tag">PDF</span>}
                          </a>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="gestion-dir-footer">
                    <div>
                      <Clock size={13} />
                      <span>{dir.schedule}</span>
                    </div>
                    <div>
                      <Phone size={13} />
                      <span>{dir.phone}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results-box" style={{ padding: '3rem 1.5rem', textAlign: 'center', background: '#ffffff', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
              <FolderOpen size={36} style={{ color: '#94a3b8', margin: '0 auto 0.75rem' }} />
              <h3 style={{ color: '#0b2265', marginBottom: '0.5rem' }}>No se encontraron trámites</h3>
              <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                No hay coincidencias para <strong>"{searchTerm}"</strong> en la dirección seleccionada.
              </p>
              <button
                className="btn btn-navy"
                onClick={() => {
                  setSearchTerm('');
                  setActiveDireccion('Todas');
                }}
              >
                Ver todas las direcciones
              </button>
            </div>
          )}

          {/* Bloque Informativo Sede Central */}
          <div className="vecinos-participation-card" style={{ marginTop: '2.5rem' }}>
            <div className="vecinos-card-icon">
              <MapPin size={30} />
            </div>
            <div className="vecinos-card-text">
              <h3>Sede Central y Mesa de Entrada Municipal</h3>
              <p>
                Todos los trámites presenciales y presentaciones de expedientes se realizan en la Sede Central:
                <strong> Avda. Guillermo Leoz esq. Pasaje Santa Catalina, Luque</strong> · Horario: Lunes a viernes de 07:00 a 13:00 hs y sábados de 07:00 a 11:00 hs · Central Telefónica: +59521 642-215.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL / DETALLE COMPLETO DEL ÍTEM SELECCIONADO (100% LOCAL DENTRO DEL REPOSITORIO) */}
      {selectedEntry && (
        <div
          className="resolucion-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gestion-detail-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEntry();
          }}
        >
          <div className="resolucion-modal-container gestion-detail-modal">
            {/* Header */}
            <div className="resolucion-modal-header">
              <div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ background: '#f5a623', color: '#0b2265', fontWeight: '800', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', textTransform: 'uppercase' }}>
                    {selectedEntry.direccion.title}
                  </span>
                  {selectedEntry.item.badge && (
                    <span style={{ background: 'rgba(255,255,255,0.18)', color: '#ffffff', fontSize: '0.74rem', padding: '3px 9px', borderRadius: '4px', fontWeight: '600' }}>
                      {selectedEntry.item.badge}
                    </span>
                  )}
                </div>
                <h3 id="gestion-detail-title">{selectedEntry.item.title}</h3>
              </div>
              <button
                className="resolucion-modal-close"
                onClick={closeEntry}
                aria-label="Cerrar detalle del trámite"
              >
                <X size={20} />
              </button>
            </div>

            {/* Body */}
            <div className="resolucion-modal-body">
              <p style={{ fontSize: '0.96rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                {selectedEntry.item.summary}
              </p>

              {/* Metadatos de atención */}
              <div className="resolucion-meta-grid" style={{ marginBottom: '1.4rem' }}>
                <div className="resolucion-meta-item">
                  <strong>Dependencia</strong>
                  <span>{selectedEntry.direccion.title}</span>
                </div>
                <div className="resolucion-meta-item">
                  <strong>Lugar de Atención</strong>
                  <span>{selectedEntry.direccion.address}</span>
                </div>
                <div className="resolucion-meta-item">
                  <strong>Horario</strong>
                  <span>{selectedEntry.direccion.schedule}</span>
                </div>
                <div className="resolucion-meta-item">
                  <strong>Teléfono / Interno</strong>
                  <span>{selectedEntry.direccion.phone}</span>
                </div>
              </div>

              {/* Calendario de Vencimientos (Habilitaciones) */}
              {selectedEntry.item.scheduleRows && (
                <div className="gestion-detail-section">
                  <h4>
                    <Calendar size={16} />
                    <span>{selectedEntry.item.scheduleTableTitle || 'Calendario Oficial'}</span>
                  </h4>
                  <div className="gestion-cost-table-wrap">
                    <table className="gestion-cost-table">
                      <thead>
                        <tr>
                          <th>Terminación de Chapa</th>
                          <th>Mes de Vencimiento</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedEntry.item.scheduleRows.map((row) => (
                          <tr key={row.label}>
                            <td>{row.label}</td>
                            <td><strong>{row.value}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Categorías con Tabs (para Expedición de Registros) */}
              {selectedEntry.item.categories && (
                <div className="gestion-detail-section">
                  <h4>
                    <CheckCircle2 size={16} />
                    <span>Requisitos por Categoría de Licencia</span>
                  </h4>
                  <div className="gestion-cat-tabs" role="tablist">
                    {selectedEntry.item.categories.map((cat, idx) => (
                      <button
                        key={cat.name}
                        type="button"
                        role="tab"
                        aria-selected={activeExpedicionCat === idx}
                        className={`gestion-cat-tab-btn ${activeExpedicionCat === idx ? 'active' : ''}`}
                        onClick={() => setActiveExpedicionCat(idx)}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                  <ul className="requirements-list" style={{ marginTop: '0.9rem' }}>
                    {selectedEntry.item.categories[activeExpedicionCat].items.map((req, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="req-icon" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Requisitos Generales */}
              {selectedEntry.item.requirements && selectedEntry.item.requirements.length > 0 && (
                <div className="gestion-detail-section">
                  <h4>
                    <CheckCircle2 size={16} />
                    <span>Requisitos y Documentación</span>
                  </h4>
                  <ul className="requirements-list">
                    {selectedEntry.item.requirements.map((req, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={16} className="req-icon" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tabla de Costos / Aranceles */}
              {selectedEntry.item.costs && (
                <div className="gestion-detail-section">
                  <h4>
                    <Coins size={16} />
                    <span>{selectedEntry.item.costsTitle || 'Costos del Trámite'}</span>
                  </h4>
                  <div className="gestion-cost-table-wrap">
                    <table className="gestion-cost-table">
                      <thead>
                        <tr>
                          <th>Categoría / Concepto</th>
                          <th>Arancel Oficial</th>
                        </tr>
                      </thead>
                      <tbody>
                        {selectedEntry.item.costs.map((cost) => (
                          <tr key={cost.label}>
                            <td>{cost.label}</td>
                            <td><strong>{cost.amount}</strong></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Notas / Observaciones */}
              {selectedEntry.item.notes && selectedEntry.item.notes.length > 0 && (
                <div className="gestion-notes-box">
                  <Info size={18} style={{ flexShrink: 0, marginTop: '2px', color: '#0b2265' }} />
                  <div>
                    {selectedEntry.item.notes.map((note, idx) => (
                      <p key={idx}>{note}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Visor de PDF Local (para Obras Particulares / Ordenanza 06/2024) */}
              {selectedEntry.item.pdfUrl && (
                <div className="gestion-detail-section">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <h4 style={{ marginBottom: 0 }}>
                      <FileText size={16} />
                      <span>{selectedEntry.item.pdfLabel || 'Documento PDF Oficial'}</span>
                    </h4>
                    <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                      <a
                        href={selectedEntry.item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-source-doc"
                      >
                        <Eye size={14} />
                        <span>Abrir PDF en pestaña</span>
                      </a>
                      <a
                        href={selectedEntry.item.pdfUrl}
                        download
                        className="btn-download-doc"
                      >
                        <Download size={14} />
                        <span>Descargar PDF</span>
                      </a>
                    </div>
                  </div>
                  <div className="gestion-pdf-viewer-frame">
                    <iframe
                      src={selectedEntry.item.pdfUrl}
                      title={selectedEntry.item.title}
                      style={{ width: '100%', height: '460px', border: 0, display: 'block' }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="modal-footer" style={{ padding: '1rem 1.5rem', background: '#f8fafc', borderTop: '1px solid #e2e8f0', marginTop: 0 }}>
              <button type="button" className="btn btn-outline-dark" onClick={closeEntry}>
                <ArrowLeft size={15} />
                <span>Volver a Gestiones</span>
              </button>
              {selectedEntry.item.pdfUrl && (
                <a href={selectedEntry.item.pdfUrl} download className="btn btn-navy">
                  <Download size={15} />
                  <span>Descargar Documento PDF</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
