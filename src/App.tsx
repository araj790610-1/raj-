import Header from './components/Header';
import SearchBar from './components/SearchBar';
import CuisineList from './components/CuisineList';
import FeaturedSection from './components/FeaturedSection';
import RecommendedSection from './components/RecommendedSection';
import BottomNav from './components/BottomNav';
import CartFAB from './components/CartFAB';

export default function App() {
  return (
    <div className="min-h-screen pb-24">
      <Header />
      <main className="pt-20">
        <SearchBar />
        <CuisineList />
        <FeaturedSection />
        <RecommendedSection />
      </main>
      <CartFAB />
      <BottomNav />
    </div>
  );
}
