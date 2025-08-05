import { Footer, Header } from "compositions";
import { AllProviders } from "data";
import { Tab, TabList, TabPanel, Tabs } from "primitives";
import { Cards } from "./examples/Cards";
import { Demo } from "./examples/Demo";
import { FAQs } from "./examples/FAQs";
import { PanelSections } from "./examples/PanelSections";
import { PricingGrid } from "./examples/PricingGrid";
import { ProductDetails } from "./examples/ProductDetails";
import { ProductGrid } from "./examples/ProductGrid";
import { WelcomeHero } from "./examples/WelcomeHero";
import "./App.css";

function App() {
  return (
    <AllProviders>
      <Header />
      
      <div className="app-content">
        <Tabs defaultSelectedKey="welcome" className="app-examples">
          <TabList>
            <Tab id="welcome">Welcome</Tab>
            <Tab id="cards">Cards</Tab>
            <Tab id="panels">Panels</Tab>
            <Tab id="pricing">Pricing</Tab>
            <Tab id="faqs">FAQs</Tab>
            <Tab id="product-details">Product Details</Tab>
            <Tab id="product-grid">Product Grid</Tab>
          </TabList>
          
          <TabPanel id="welcome">
            <WelcomeHero />
          </TabPanel>
          
          <TabPanel id="cards">
            <Cards />
          </TabPanel>
          
          <TabPanel id="panels">
            <PanelSections />
          </TabPanel>
          
          <TabPanel id="pricing">
            <PricingGrid />
          </TabPanel>
          
          <TabPanel id="faqs">
            <FAQs />
          </TabPanel>
          
          <TabPanel id="product-details">
            <ProductDetails />
          </TabPanel>
          
          <TabPanel id="product-grid">
            <ProductGrid />
          </TabPanel>
        </Tabs>
      </div>
      
      <Footer />
    </AllProviders>
  );
}

export default App;
