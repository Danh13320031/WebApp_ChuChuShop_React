import { Box, Container } from "@mui/material";
import CategoryProductSection from "./components/CategoryProductSection/CategoryProductSection";
import FeaturedProductSection from "./components/FeaturedProductSection";
import NewProductSection from "./components/NewProductSection";
import SellingProductSection from "./components/SellingProductSection";
import ServiceSection from "./components/ServiceSection";
import SlideHeader from "../../components/slide/SlideHeader";

Home.propTypes = {};

function Home(props) {
  return (
    <Box className="home" id="home">
      <SlideHeader />
      <Container maxWidth="lg">
        <ServiceSection />
        <SellingProductSection />
        <FeaturedProductSection />
        <NewProductSection />
        <CategoryProductSection />
      </Container>
    </Box>
  );
}

export default Home;
