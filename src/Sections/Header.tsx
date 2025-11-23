import React from 'react';
import { AppColors } from '../colors';
const { primary, white } = AppColors;

const Header: React.FC = () => {
  return (
    <header style={styles.headerContainer}>
      <div style={styles.logo}>
        <img
          width={24}
          height={24}
          src="/images/SirSupremeLogo.png"
          alt="Logo"
        />
        <span style={styles.logoText}>Sir Supreme</span>
      </div>
      <nav style={styles.nav}>
        <a href="#about" style={styles.navItem}>
          about
        </a>
        <a href="#channels" style={styles.navItem}>
          channels
        </a>
        <a href="#articles" style={styles.navItem}>
          articles
        </a>

        <button style={styles.button}>Contact US</button>
      </nav>
    </header>
  );
};
const styles = {
  headerContainer: {
    backgroundColor: white,
    margin: '0 8rem',
    padding: '20px',
    display: 'flex',
    borderBottomLeftRadius: '50px',
    borderBottomRightRadius: '50px',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
  },
  logoText: {
    color: primary,
    fontSize: '24px',
    fontWeight: 'bold',
    marginLeft: '10px',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
  },
  navItem: {
    color: primary,
    fontSize: '16px',
    textDecoration: 'none',
  },
  button: {
    backgroundColor: primary,
    color: white,
    padding: '10px 20px',
    border: 'none',
    borderRadius: '50px',
    cursor: 'pointer',
  },
};
export default Header;
