import React, { useState, useEffect } from 'react';
import { Pickaxe, Gem, ShoppingCart, Zap, Truck, Factory } from 'lucide-react';
import './App.css';

export default function App() {
  // 1. Estados da Moeda e do Clique Manual
  const [minerios, setMinerios] = useState(0);
  const [poderClique, setPoderClique] = useState(1);
  const [custoPoder, setCustoPoder] = useState(50); // Custo inicial do Upgrade de Clique

  // 2. Estados dos Geradores Automáticos
  const [picaretas, setPicaretas] = useState(0); // Dá +1 por seg
  const [custoPicareta, setCustoPicareta] = useState(10); 

  const [carrinhos, setCarrinhos] = useState(0); // Dá +10 por seg
  const [custoCarrinho, setCustoCarrinho] = useState(100); 

  const [escavadeiras, setEscavadeiras] = useState(0); // Dá +50 por seg
  const [custoEscavadeira, setCustoEscavadeira] = useState(1000); 

  // 3. Funções de Minerar e Comprar
  const minerarManual = () => {
    // Agora ganha baseado no poder do clique, e não mais apenas +1
    setMinerios(prev => prev + poderClique);
  };

  const comprarPoderClique = () => {
    if (minerios >= custoPoder) {
      setMinerios(prev => prev - custoPoder);
      setPoderClique(prev => prev + 1);
      setCustoPoder(prev => Math.floor(prev * 2)); // Dobra de preço, é muito forte!
    }
  };

  const comprarPicareta = () => {
    if (minerios >= custoPicareta) {
      setMinerios(prev => prev - custoPicareta);
      setPicaretas(prev => prev + 1);
      setCustoPicareta(prev => Math.floor(prev * 1.5)); 
    }
  };

  const comprarCarrinho = () => {
    if (minerios >= custoCarrinho) {
      setMinerios(prev => prev - custoCarrinho);
      setCarrinhos(prev => prev + 1);
      setCustoCarrinho(prev => Math.floor(prev * 1.5)); 
    }
  };

  const comprarEscavadeira = () => {
    if (minerios >= custoEscavadeira) {
      setMinerios(prev => prev - custoEscavadeira);
      setEscavadeiras(prev => prev + 1);
      setCustoEscavadeira(prev => Math.floor(prev * 1.5)); 
    }
  };

  // 4. O Motor Automático
  useEffect(() => {
    // Se não tem nada automático, não liga o motor
    if (picaretas === 0 && carrinhos === 0 && escavadeiras === 0) return;

    const relogio = setInterval(() => {
      setMinerios(prev => {
        // Calcula o total que as máquinas geram juntas
        const ganhoPicaretas = picaretas * 1;
        const ganhoCarrinhos = carrinhos * 10;
        const ganhoEscavadeiras = escavadeiras * 50;
        
        return prev + ganhoPicaretas + ganhoCarrinhos + ganhoEscavadeiras;
      });
    }, 1000);

    return () => clearInterval(relogio);
    
  }, [picaretas, carrinhos, escavadeiras]); // Recarrega se comprar qualquer máquina nova

  // Constante só para mostrar na tela quanto o jogador está ganhando por segundo
  const ganhoPorSegundo = (picaretas * 1) + (carrinhos * 10) + (escavadeiras * 50);

  return (
    <div className="clicker-container">
      <div className="clicker-layout">
        
        {/* PAINEL ESQUERDO: A MINA */}
        <div className="painel">
          <h2 style={{ color: '#38bdf8', marginTop: 0 }}>Mina de Cristal</h2>
          
          <div className="placar">
            {minerios} <Gem className="inline" size={32} />
          </div>
          <p className="subtitulo">Cristais Coletados</p>

          <button className="botao-minerar" onClick={minerarManual}>
            <div className="diamante">💎</div>
          </button>
          
          <div style={{ color: '#94a3b8', marginTop: '20px', lineHeight: '1.8' }}>
            <p>Poder do Clique: <strong>+{poderClique}</strong></p>
            <p>Gerando por segundo: <strong style={{color: '#22c55e'}}>+{ganhoPorSegundo}</strong></p>
          </div>
        </div>

        {/* PAINEL DIREITO: A LOJA (Agora com Scroll) */}
        <div className="painel">
          <h2 className="titulo-loja flex items-center justify-center gap-2">
            <ShoppingCart /> Mercado Central
          </h2>

          <div className="lista-loja">
            
            {/* ITEM 1: Melhoria de Clique */}
            <div className="item-loja" style={{ borderColor: '#fbbf24' }}>
              <div className="info-item">
                <h3 className="nome-item flex items-center gap-2" style={{ color: '#fbbf24' }}>
                  <Zap size={20} /> Luvas de Força
                </h3>
                <p className="descricao-item">Ganha +1 cristal por clique.</p>
                <p className="quantidade-item">Nível: {poderClique}</p>
              </div>
              <button className="botao-comprar" onClick={comprarPoderClique} disabled={minerios < custoPoder}>
                Comprar ({custoPoder} 💎)
              </button>
            </div>

            {/* ITEM 2: Picareta */}
            <div className="item-loja">
              <div className="info-item">
                <h3 className="nome-item flex items-center gap-2">
                  <Pickaxe size={20} className="text-slate-400" /> Picareta Auto.
                </h3>
                <p className="descricao-item">Gera 1 cristal / seg.</p>
                <p className="quantidade-item">Possui: {picaretas}</p>
              </div>
              <button className="botao-comprar" onClick={comprarPicareta} disabled={minerios < custoPicareta}>
                Comprar ({custoPicareta} 💎)
              </button>
            </div>

            {/* ITEM 3: Carrinho de Mina */}
            <div className="item-loja">
              <div className="info-item">
                <h3 className="nome-item flex items-center gap-2">
                  <Truck size={20} className="text-slate-400" /> Carrinho de Mina
                </h3>
                <p className="descricao-item">Gera 10 cristais / seg.</p>
                <p className="quantidade-item">Possui: {carrinhos}</p>
              </div>
              <button className="botao-comprar" onClick={comprarCarrinho} disabled={minerios < custoCarrinho}>
                Comprar ({custoCarrinho} 💎)
              </button>
            </div>

            {/* ITEM 4: Escavadeira */}
            <div className="item-loja">
              <div className="info-item">
                <h3 className="nome-item flex items-center gap-2">
                  <Factory size={20} className="text-slate-400" /> Escavadeira
                </h3>
                <p className="descricao-item">Gera 50 cristais / seg.</p>
                <p className="quantidade-item">Possui: {escavadeiras}</p>
              </div>
              <button className="botao-comprar" onClick={comprarEscavadeira} disabled={minerios < custoEscavadeira}>
                Comprar ({custoEscavadeira} 💎)
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}