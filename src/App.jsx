import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled, { createGlobalStyle, keyframes } from 'styled-components';
import { FaWhatsapp, FaGithub, FaLinkedin, FaTrash, FaInstagram } from 'react-icons/fa';

const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Share+Tech+Mono&display=swap');
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 0;
    background-color: #050505;
    color: white;
    font-family: 'Orbitron', sans-serif;
    overflow-x: hidden;
  }
`;

const moveParticles = keyframes`
  from { transform: translateY(0px); opacity: 0.5; }
  to { transform: translateY(-100vh); opacity: 0; }
`;

const MainContainer = styled(motion.div)`
  min-height: 100vh;
  width: 100vw;
  background: radial-gradient(circle at center, #1a0f2c 0%, #050505 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  position: relative;
`;

const ParticleField = styled.div`
  position: absolute;
  top: 0; left: 0; width: 100%; height: 100%;
  z-index: 0;
  pointer-events: none;
`;

const Particle = styled.div`
  position: absolute;
  bottom: -10px;
  width: 2px;
  height: 2px;
  background: #00ffcc;
  border-radius: 50%;
  opacity: 0.5;
  animation: ${moveParticles} linear infinite;
`;

const Card = styled(motion.div)`
  background: rgba(15, 15, 15, 0.95);
  padding: 40px 30px;
  border-radius: 30px;
  box-shadow: 0 0 30px rgba(0, 255, 204, 0.2), 0 0 60px rgba(255, 0, 255, 0.1);
  text-align: center;
  max-width: 450px;
  width: 100%;
  border: 2px solid #00ffcc;
  backdrop-filter: blur(10px);
  z-index: 1;
`;

const MetaItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.03);
  margin-top: 8px;
  padding: 12px;
  border-radius: 10px;
  font-size: 14px;
  border-left: 3px solid #ff00ff;
  font-family: 'Share Tech Mono', monospace;
  
  svg {
    color: #ff4444;
    cursor: pointer;
    &:hover { transform: scale(1.2); color: #ff0000; }
  }
`;

const SocialIconLink = styled.a`
  color: #00ffcc;
  font-size: 30px;
  transition: all 0.3s ease;
  &:hover {
    color: #ff00ff;
    transform: translateY(-5px);
    filter: drop-shadow(0 0 10px #ff00ff);
  }
`;

const CtaButton = styled(motion.button)`
  background: linear-gradient(45deg, #00ffcc, #ff00ff);
  color: white;
  border: none;
  padding: 20px;
  border-radius: 50px;
  font-weight: 900;
  cursor: pointer;
  width: 100%;
  margin-top: 25px;
  text-transform: uppercase;
  letter-spacing: 2px;
  box-shadow: 0 4px 15px rgba(0, 255, 204, 0.3);
  text-decoration: none;
  display: block;
`;

function App() {
  const [metas, setMetas] = useState([]);
  const [nuevaMeta, setNuevaMeta] = useState('');
  const [showModal, setShowModal] = useState(false);

  const redes = {
    whatsapp: "https://wa.me/5492236683498?text=%C2%A1Hola%20Yesica%21%20Vi%20tu%20portfolio%20Ana%20MDQ%20Dev%20y%20me%20gustar%C3%ADa%20impulsar%20un%20proyecto%20con%20vos.",
    github: "https://github.com/Yesica1983",
    linkedin: "https://www.linkedin.com/in/yesica-anali-sofra-4263aa28b/",
    instagram: "https://www.instagram.com/ana.mdq.web/"
  };

  const agregarMeta = () => {
    if (nuevaMeta.trim() !== '') {
      setMetas([...metas, { id: Date.now(), texto: nuevaMeta }]);
      setNuevaMeta('');
    }
  };

  const eliminarMeta = (id) => {
    setMetas(metas.filter(meta => meta.id !== id));
  };

  return (
    <>
      <GlobalStyles />
      <MainContainer initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <ParticleField>
          {[...Array(20)].map((_, i) => (
            <Particle
              key={i}
              style={{
                left: `${Math.random() * 100}%`,
                animationDuration: `${Math.random() * 5 + 3}s`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </ParticleField>

        <Card initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
          <div style={{ fontSize: '50px', marginBottom: '10px' }}>⚡💻⚡</div>
          <h1 style={{ color: '#00ffcc', margin: '0', fontSize: '30px' }}>ANA MDQ DEV</h1>
          <p style={{ color: '#ff00ff', letterSpacing: '4px', fontSize: '11px', marginBottom: '20px' }}>REACT & PYTHON SPECIALIST</p>
          
          {/* ICONOS SOCIALES SIEMPRE VISIBLES */}
          <div style={{ marginBottom: '30px', display: 'flex', justifyContent: 'center', gap: '25px' }}>
            <SocialIconLink href={redes.whatsapp} target="_blank"><FaWhatsapp /></SocialIconLink>
            <SocialIconLink href={redes.instagram} target="_blank"><FaInstagram /></SocialIconLink>
            <SocialIconLink href={redes.github} target="_blank"><FaGithub /></SocialIconLink>
            <SocialIconLink href={redes.linkedin} target="_blank"><FaLinkedin /></SocialIconLink>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.4)', padding: '20px', borderRadius: '20px', border: '1px solid #333' }}>
            <h3 style={{ fontSize: '10px', color: '#888', marginBottom: '10px' }}>PLANIFICADOR 2026</h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input
                style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid #ff00ff', background: '#000', color: '#00ffcc', outline: 'none' }}
                value={nuevaMeta}
                onChange={(e) => setNuevaMeta(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && agregarMeta()}
                placeholder="Escribe una meta..."
              />
              <button onClick={agregarMeta} style={{ background: '#ff00ff', border: 'none', borderRadius: '10px', color: 'white', width: '45px', cursor: 'pointer' }}>+</button>
            </div>
            <div style={{ marginTop: '15px', maxHeight: '120px', overflowY: 'auto' }}>
              {metas.map(m => (
                <MetaItem key={m.id}>
                  <span>{m.texto}</span>
                  <FaTrash onClick={() => eliminarMeta(m.id)} size={14} />
                </MetaItem>
              ))}
            </div>
          </div>

          <CtaButton
            as="a"
            href={redes.whatsapp}
            target="_blank"
          >
            Enviar mensaje ahora
          </CtaButton>
        </Card>
      </MainContainer>
    </>
  );
}

export default App;