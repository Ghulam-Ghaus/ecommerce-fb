import Hero from '../../components/home/Hero/Hero';
import ShopByCategory from '../../components/home/ShopByCategory/ShopByCategory';
import MenWomenBanners from '../../components/home/MenWomenBanners/MenWomenBanners';
import FeaturedBrands from '../../components/home/FeaturedBrands/FeaturedBrands';
import ProductSection from '../../components/home/ProductSection/ProductSection';
import SpecialOffers from '../../components/home/SpecialOffers/SpecialOffers';
import CustomerReviews from '../../components/home/CustomerReviews/CustomerReviews';
import Newsletter from '../../components/home/Newsletter/Newsletter';
import { trendingProducts, newArrivals, bestSellers } from '../../data/products';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* <Hero /> */}
      <ShopByCategory />
      <MenWomenBanners />
      <FeaturedBrands />
      <ProductSection
        title="Trending Products"
        linkLabel="View all"
        to="/clothing"
        products={trendingProducts}
      />
      <ProductSection
        title="New Arrivals"
        linkLabel="View all"
        to="/women"
        products={newArrivals}
      />
      <ProductSection
        title="Best Sellers"
        linkLabel="View all"
        to="/accessories"
        products={bestSellers}
      />
      <SpecialOffers />
      <CustomerReviews />
      <Newsletter />
    </div>
  );
}

export default Home;
