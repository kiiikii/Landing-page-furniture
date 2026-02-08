import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './App.css'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import HeroContainer from './containers/HeroContainer'
import AboutContainer from './containers/AboutContainer';
import NewInStoreContainer from './containers/NewInStoreContainer';
import BestManufacturerContainer from './containers/BestManufacturerContainer';
import ProductsContainer from './containers/ProductsContainer';
import TestimonialsContainer from './containers/TestimonialsContainer';
import CtaContainer from './containers/CtaContainer';
import Footers from './components/Footers';

function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      {/* Landing Page goes here */}
      <HeroContainer />
      <AboutContainer />
      <NewInStoreContainer />
      <BestManufacturerContainer />
      <ProductsContainer />
      <TestimonialsContainer />
      <CtaContainer />
      <Footers />
    </QueryClientProvider>
  )
}

export default App
