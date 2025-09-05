import MovieFilterIcon from "@mui/icons-material/MovieFilter";
import { Box, Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import CustomButton02 from "../../../components/button/CustomButton02";
import ProductCard01 from "../../../components/card/product-card/ProductCard01";
import { slideNewProductSettings } from "../../../components/slide/slide";

const NewProductSectionTag = styled("section")(({ theme }) => ({
  "& .slick-slide": {
    padding: "0 4px",
  },
  "& .new-product-slider": {
    position: "relative",
    "& .slick-arrow.slick-prev": {
      position: "absolute",
      top: "50%",
      left: "30px",
      zIndex: "999",
    },
    "& .slick-arrow.slick-next": {
      position: "absolute",
      top: "50%",
      right: "30px",
      zIndex: "999",
    },
  },
}));

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("sm")]: {
    "& .new-product-link-mobile": {
      display: "none",
    },
  },
  [theme.breakpoints.down("sm")]: {
    "& .new-product-link": {
      display: "none",
    },
    "& .new-product-link-mobile": {
      display: "block",
    },
  },
}));

NewProductSection.propTypes = {};

function NewProductSection(props) {
  return (
    <ResponsiveLayout>
      <NewProductSectionTag className="home-section new-product-section">
        <Box
          className="new-product-text"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "60px",
            marginBottom: "20px",
          }}
        >
          <Typography
            variant="h4"
            color="secondary.dark"
            className="new-product-title"
            sx={{ display: "flex", alignItems: "center", columnGap: "8px" }}
          >
            <MovieFilterIcon color="error.main" />
            Sản phẩm mới ra mắt
          </Typography>
          <Link to="/category" className="new-product-link">
            <CustomButton02 text="Xem thêm" />
          </Link>
        </Box>
        <Box className="new-product-list" sx={{ marginBottom: "16px" }}>
          <Grid container spacing={1}>
            <Grid size={{ lg: 3, md: 3, sm: 12, xs: 12 }}>
              <Box className="new-product-banner">
                <img
                  src="/images/product/new_banner.png"
                  alt="anh1"
                  width={"100%"}
                  className="new-product-img"
                  loading="lazy"
                />
              </Box>
            </Grid>
            <Grid size={{ lg: 9, md: 9, sm: 12, xs: 12 }}>
              <Box className="new-product-list">
                <Slider
                  {...slideNewProductSettings}
                  className="new-product-slider"
                >
                  <Box className="new-product-item">
                    <ProductCard01 />
                  </Box>
                  <Box className="new-product-item">
                    <ProductCard01 />
                  </Box>
                  <Box className="new-product-item">
                    <ProductCard01 />
                  </Box>
                  <Box className="new-product-item">
                    <ProductCard01 />
                  </Box>
                </Slider>
              </Box>
            </Grid>
          </Grid>
        </Box>
        <Link to="/category" className="new-product-link-mobile">
          <CustomButton02 text="Xem thêm" width="100%" />
        </Link>
      </NewProductSectionTag>
    </ResponsiveLayout>
  );
}

export default NewProductSection;
