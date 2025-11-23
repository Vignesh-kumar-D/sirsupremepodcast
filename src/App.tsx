import { AppColors } from './colors';
import Header from './Sections/Header';
import Hero from './Sections/Hero';

const { primary } = AppColors;
function App() {
  return (
    <div style={styles.mainBackground}>
      <Header />
      <Hero />
    </div>
  );
}

const styles = {
  mainBackground: {
    backgroundColor: primary,
  },
};
export default App;
