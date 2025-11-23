import React from 'react';
import { AppColors } from '../colors';

const { white, orange, purple, teal, lightOrange } = AppColors;

type FloatingElementProps = {
  children: React.ReactNode;
  className: string;
  initialX?: number;
  initialY?: number;
};

type Styles = {
  [key: string]: React.CSSProperties;
};

const FloatingElement: React.FC<FloatingElementProps> = ({
  children,
  className,
}) => <div className={`absolute ${className} animate-pulse`}>{children}</div>;

const styles: Styles = {
  container: {
    backgroundColor: white,
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: '0 1rem',
  },
  mainContent: {
    textAlign: 'center',
    zIndex: 10,
    maxWidth: '56rem',
  },
  heading: {
    color: white,
    fontSize: '4rem',
    marginBottom: '1rem',
    fontWeight: 'bold',
  },
  italicText: {
    display: 'block',
    fontStyle: 'italic',
    fontFamily: 'serif',
    margin: '1rem 0',
  },
  highlightSpan: {
    backgroundColor: orange,
    padding: '0.25rem 1rem',
    borderRadius: '9999px',
  },
  blockSpan: {
    display: 'block',
    marginTop: '1rem',
  },
  button: {
    marginTop: '2rem',
    backgroundColor: orange,
    color: white,
    padding: '0.75rem 2rem',
    borderRadius: '9999px',
    fontSize: '1.125rem',
    fontWeight: 600,
    border: 'none',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  floatingCircle: {
    width: '4rem',
    height: '4rem',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  decorativeDot: {
    position: 'absolute',
    width: '0.5rem',
    height: '0.5rem',
    backgroundColor: white,
    borderRadius: '50%',
  },
};

const Hero: React.FC = () => {
  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>): void => {
    const target = e.target as HTMLButtonElement;
    target.style.transform = 'scale(1.05)';
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>): void => {
    const target = e.target as HTMLButtonElement;
    target.style.transform = 'scale(1)';
  };

  return (
    <div style={styles.container}>
      <FloatingElement className="top-20 left-20">
        <div style={{ ...styles.floatingCircle, backgroundColor: purple }}>
          <img
            src="/images/SirSupremeLogo.png"
            alt="Microphone icon"
            style={{ width: '2rem', height: '2rem' }}
          />
        </div>
      </FloatingElement>

      <FloatingElement className="top-40 right-24">
        <div style={{ ...styles.floatingCircle, backgroundColor: teal }}>
          <img
            src="/images/SirSupremeLogo.png"
            alt="YouTube icon"
            style={{ width: '2rem', height: '2rem' }}
          />
        </div>
      </FloatingElement>

      <FloatingElement className="bottom-32 left-32">
        <div style={{ ...styles.floatingCircle, backgroundColor: lightOrange }}>
          <img
            src="/images/SirSupremeLogo.png"
            alt="Social icon"
            style={{ width: '2rem', height: '2rem' }}
          />
        </div>
      </FloatingElement>

      <div style={styles.mainContent}>
        <h1 style={styles.heading}>
          We are a<span style={styles.italicText}>content creator</span>
          that <span style={styles.highlightSpan}>inspires</span> people
          <span style={styles.blockSpan}>through meaningful conversations</span>
        </h1>

        <button
          style={styles.button}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          Watch Latest Episode
        </button>
      </div>

      <div
        style={styles.decorativeDot}
        className="top-1/4 left-1/4 animate-ping"
      />
      <div
        style={styles.decorativeDot}
        className="top-3/4 right-1/4 animate-ping"
      />
      <div
        style={styles.decorativeDot}
        className="top-1/2 right-1/3 animate-ping"
      />
    </div>
  );
};

export default Hero;
