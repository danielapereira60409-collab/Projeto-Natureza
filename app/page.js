'use client';
import { useState } from 'react';


// Dados das hospedagens
const naturezaData = [
  {
    id: 1,
    nome: 'Parque ecológico Quedas do Rio bonito',
    imagem: '/entrada-do-parque.jpg',
    descricao: 'Parque ecológico, turístico.',
    telefone: '(35) 98406-5323',
    localizacao: 'MG-354,km 9, zona rural, Lavras - MG',
         
  },
   {
    id: 2,
    nome: 'Usina do funil',
    imagem: '/funil.jpg',
    descricao: 'Usina hidrelétrica.',
    localizacao: 'Br 381, Perdões - mg',
     
  },
  {
    id: 3,
    nome: 'Cachoeira dos ipês',
    imagem: '/cachoeiradosipes.jpg',
    descricao: 'Cachoeira natural.',
    localizacao: 'entre Lavras e itumirim, zona rural.',
     
  }
];
 
// Componente de Card de Hospedagem
function HospedagemCard({ hospedagem, onFavorite, isFavorite }) {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
 
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<div key={i} className="star full">⭐</div>);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<div key={i} className="star half">⭐</div>);
      } else {
        stars.push(<div key={i} className="star empty">☆</div>);
      }
    }
    return stars;
  };
 
  return (
    <div className="hospedagem-card">
      <div className="hospedagem-image-container">
        <img src={hospedagem.imagem} alt={hospedagem.nome} className="hospedagem-image" />
        {hospedagem.badge && <div className="hospedagem-badge">{hospedagem.badge}</div>}
     
        <button
          className={`hospedagem-heart ${isFavorite ? 'liked' : ''}`}
          onClick={() => onFavorite(hospedagem.id)}
          aria-label="Adicionar aos favoritos"
        >
          <svg viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>
      <div className="hospedagem-content">
        <h2 className="hospedagem-name">{hospedagem.nome}</h2>
 
       
 
        <p className="hospedagem-description">{hospedagem.descricao}</p>
 
        <div className="hospedagem-info">
          <div className="info-item">
            <span className="info-icon">📞</span>
            <a href={`tel:${hospedagem.telefone}`} className="info-link">
              {hospedagem.telefone}
            </a>
          </div>
          <div className="info-item">
            <span className="info-icon">📍</span>
            <span> {hospedagem.localizacao} </span>
          </div>
        </div>
    
      </div>
    </div>
  );
}
 
// Componente Principal
export default function NaturezaClient() {
  const [favoritos, setFavoritos] = useState(new Set());
  const [filtro, setFiltro] = useState('todos');
  const [ordenacao, setOrdenacao] = useState('relevancia');
 
  const handleFavorite = (id) => {
    const novosFavoritos = new Set(favoritos);
    if (novosFavoritos.has(id)) {
      novosFavoritos.delete(id);
    } else {
      novosFavoritos.add(id);
    }
    setFavoritos(novosFavoritos);
  };
 
  // Filtrar hospedagens
  let hospedagensFiltradasOrd = naturezaData.filter(h => {
    if (filtro === 'todos') return true;
    if (filtro === 'favoritos') return favoritos.has(h.id);
    return h.tipo === filtro;
  });
 
  // Ordenar hospedagens
  if (ordenacao === 'preco-asc') {
    hospedagensFiltradasOrd.sort((a, b) => (a.preco || Infinity) - (b.preco || Infinity));
  } else if (ordenacao === 'preco-desc') {
    hospedagensFiltradasOrd.sort((a, b) => (b.preco || 0) - (a.preco || 0));
  } else if (ordenacao === 'avaliacao') {
    hospedagensFiltradasOrd.sort((a, b) => b.avaliacao - a.avaliacao);
  }
 
  const tiposUnicos = ['todos', 'favoritos', ...new Set(naturezaData.map(h => h.tipo))];
 
  return (
    <>
      <style jsx global>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
 
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background-color: #f5f5f5;
          padding: 0;
        }
 
        .hospedagens-section {
          background: linear-gradient(135deg, #1a4d2e 0%, #2d5a3d 100%);
          padding: 60px 20px;
          min-height: 100vh;
        }
 
        .hospedagens-container {
          max-width: 1400px;
          margin: 0 auto;
        }
 
        .section-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 50px;
          flex-wrap: wrap;
        }
 
        .section-icon {
          font-size: 32px;
        }
 
        .section-title {
          font-size: 36px;
          color: white;
          font-weight: 700;
          letter-spacing: -0.5px;
        }
 
        .banner-section {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 24px;
          padding: 24px 32px;
          margin-bottom: 40px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          text-align: center;
        }
 
        .banner-title {
          font-size: 28px;
          color: #ffffff;
          font-weight: 700;
          margin: 0;
        }
 
        .banner-text {
          font-size: 16px;
          color: #e8f4e4;
          line-height: 1.6;
          margin: 0 auto;
          max-width: 900px;
        }
 
        .filters-section {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 16px;
          padding: 20px;
          margin-bottom: 40px;
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          align-items: center;
          justify-content: space-between;
        }
 
        .filter-group {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          align-items: center;
        }
 
        .filter-label {
          color: #e8f4e4;
          font-weight: 600;
          font-size: 14px;
        }
 
        .filter-button {
          padding: 8px 16px;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 20px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.3s ease;
        }
 
        .filter-button:hover {
          background: rgba(255, 255, 255, 0.2);
          border-color: rgba(255, 255, 255, 0.5);
        }
 
        .filter-button.active {
          background: #1fb600;
          border-color: #1fb600;
          color: white;
        }
 
        .sort-select {
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 8px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 500;
        }
 
        .sort-select option {
          background: #1a4d2e;
          color: white;
        }
 
        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 48px;
          margin-bottom: 24px;
        }
 
        .hospedagem-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          height: 100%;
        }
 
        .hospedagem-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);
        }
 
        .hospedagem-image-container {
          position: relative;
          width: 100%;
          padding-bottom: 66.67%;
          overflow: hidden;
          background: #e0e0e0;
        }
 
        .hospedagem-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
 
        .hospedagem-badge {

          position: absolute;
          top: 12px;
          left: 12px;
          background: white;
          border-radius: 50%;
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
 
        .hospedagem-type-badge {
          position: absolute;
          top: 12px;
          left: 70px;
          background: rgba(31, 182, 0, 0.9);
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
 
        .hospedagem-heart {
          position: absolute;
          top: 12px;
          right: 12px;
          background: white;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          border: none;
          padding: 0;
        }
 
        .hospedagem-heart:hover {
          background: #f0f0f0;
        }
 
        .hospedagem-heart.liked {
          background: #ff6b6b;
          color: white;
        }
 
        .hospedagem-heart svg {
          width: 20px;
          height: 20px;
          stroke: currentColor;
          fill: none;
          stroke-width: 2;
        }
 
        .hospedagem-heart.liked svg {
          fill: currentColor;
          stroke: none;
        }
 
        .hospedagem-content {
          padding: 24px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
 
        .hospedagem-name {
          font-size: 18px;
          font-weight: 700;
          color: #1a4d2e;
          margin-bottom: 12px;
          line-height: 1.3;
        }
 
        .hospedagem-rating {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
        }
 
        .stars {
          display: flex;
          gap: 2px;
        }
 
        .star {
          width: 16px;
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
        }
 
        .star.full {
          color: #ffd700;
        }
 
        .star.half {
          color: #ffd700;
        }
 
        .star.empty {
          color: #ddd;
        }
 
        .rating-text {
          font-size: 13px;
          color: #1a4d2e;
          font-weight: 600;
        }
 
        .rating-count {
          font-size: 13px;
          color: #999;
        }
 
        .hospedagem-description {
          font-size: 14px;
          color: #666;
          line-height: 1.5;
          margin-bottom: 16px;
          flex-grow: 1;
        }
 
        .hospedagem-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 16px;
        }
 
        .info-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #666;
        }
 
        .info-icon {
          font-size: 14px;
          flex-shrink: 0;
        }
 
        .info-link {
          color: #1a4d2e;
          text-decoration: none;
          font-weight: 600;
          cursor: pointer;
          transition: color 0.3s ease;
        }
 
        .info-link:hover {
          color: #2d5a3d;
          text-decoration: underline;
        }
 
        .hospedagem-price {
          display: flex;
          flex-direction: column;
          gap: 4px;
          margin-bottom: 16px;
          padding: 12px;
          background: #f5f5f5;
          border-radius: 8px;
        }
 
        .price-label {
          font-size: 12px;
          color: #999;
          font-weight: 500;
        }
 
        .hospedagem-price-value {
          font-size: 20px;
          font-weight: 700;
          color: #1a4d2e;
        }
 
        .price-unavailable {
          font-size: 14px;
          color: #999;
          font-weight: 600;
        }
 
        .hospedagem-button {
          width: 100%;
          padding: 12px;
          background: #1fb600;
          color: white;
          border: none;
          border-radius: 24px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s ease;
          text-decoration: none;
          display: block;
          text-align: center;
        }
 
        .hospedagem-button:hover {
          background: #1a9500;
        }
 
        .hospedagem-button:active {
          background: #158c00;
        }
 
        .results-count {
          color: #e8f4e4;
          font-size: 14px;
          margin-bottom: 20px;
        }
 
        .footer {
          margin-top: 48px;
          padding: 32px 24px;
          background: rgba(0, 0, 0, 0.18);
          border-radius: 24px;
          color: #ebf2ea;
          display: flex;
          flex-direction: column;
          gap: 16px;
          text-align: center;
        }
 
        .footer-top {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 24px;
        }
 
        .footer-item {
          min-width: 180px;
          max-width: 320px;
        }
 
        .footer-item strong {
          display: block;
          margin-bottom: 8px;
          color: #ffffff;
        }
 
        .footer-item a {
          color: #b7d1b8;
          text-decoration: none;
        }
 
        .footer-item a:hover {
          color: #ffffff;
        }
 
        .footer-bottom {
          font-size: 13px;
          color: #cdd7cc;
        }
 
        @media (max-width: 768px) {
          .hospedagens-section {
            padding: 40px 16px;
          }
 
          .section-title {
            font-size: 28px;
          }
 
          .cards-grid {
            grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
            gap: 40px;
          }
 
          .hospedagem-content {
            padding: 20px;
          }
 
          .filters-section {
            flex-direction: column;
            align-items: flex-start;
          }
 
          .filter-group {
            width: 100%;
          }
        }
 
        @media (max-width: 480px) {
          .hospedagens-section {
            padding: 30px 12px;
          }
 
          .section-title {
            font-size: 24px;
          }
 
          .cards-grid {
            grid-template-columns: 1fr;
          }
 
          .hospedagem-name {
            font-size: 16px;
          }
 
          .hospedagem-description {
            font-size: 13px;
          }
 
          .filters-section {
            padding: 16px;
          }
        }
      `}</style>
 
      <section className="hospedagens-section">
        <div className="hospedagens-container">
          {/* Header */}
          <div className="section-header">
            <span className="section-icon">🏨</span>
            <h1 className="section-title">Pontos turisticos de Lavras</h1>
            <span className="section-icon">🏨</span>
          </div>
 
          {/* Banner */}
          <div className="banner-section">
            <h2 className="banner-title">Descubra os pontos turísticos de Lavras</h2>
            <p className="banner-text">
              Explore os principais pontos turísticos de Lavras.
            </p>
          </div>
 
          
 
          {/* Contagem de Resultados */}
          <div className="results-count">
            {hospedagensFiltradasOrd.length} pontos turísticos encontrados
          </div>
 
          {/* Grid de Hospedagens */}
          <div className="cards-grid">
            {hospedagensFiltradasOrd.map(hospedagem => (
              <HospedagemCard
                key={hospedagem.id}
                hospedagem={hospedagem}
                onFavorite={handleFavorite}
                isFavorite={favoritos.has(hospedagem.id)}
              />
            ))}
          </div>
 
          {/* Footer */}
          <div className="footer">
            <div className="footer-top">
              <div className="footer-item">
                <strong>Pontos Turísticos de Lavras</strong>
                <p>Pontos turísticos de Lavras/ Natureza/cachoeiras.</p>
              </div>
              <div className="footer-item">
                <strong>Contato</strong>
                <p>Email: suporte@lavras-turisticos.com</p>
                <p>Telefone: (35) 99999-9999</p>
              </div>
             
            </div>
            <div className="footer-bottom">© 2026 Lavras Turismo. Todos os direitos reservados.</div>
            <div className="footer-bottom">© SENAC MG</div>
          </div>
        </div>
      </section>
    </>
  );
}
 
 