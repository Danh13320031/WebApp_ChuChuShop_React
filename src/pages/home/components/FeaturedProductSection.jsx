import LocalFireDepartmentIcon from "@mui/icons-material/LocalFireDepartment";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import CustomButton02 from "../../../components/button/CustomButton02";
import ProductCard02 from "../../../components/card/product-card/ProductCard02.jsx";
import { slideFeaturedProductSettings } from "../../../components/slide/slide.js";

const FeaturedProductSectionTag = styled("section")(({ theme }) => ({
  "& .slick-slide": {
    padding: "0 4px",
  },
  "& .featured-product-slider": {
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
  [theme.breakpoints.down("sm")]: {
    "& .featured-product-link": {
      display: "none",
    },
    "& .featured-product-link-mobile": {
      display: "block",
    },
  },
  [theme.breakpoints.up("sm")]: {
    "& .featured-product-link-mobile": {
      display: "none",
    },
  },
}));

FeaturedProductSection.propTypes = {};

function FeaturedProductSection(props) {
  console.log(slideFeaturedProductSettings);

  return (
    <ResponsiveLayout>
      <FeaturedProductSectionTag className="home-section featured-product-section">
        <Box
          className="featured-product-text"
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
            className="featured-product-title"
            sx={{ display: "flex", alignItems: "center", columnGap: "8px" }}
          >
            <LocalFireDepartmentIcon />
            Danh mục đáng chú ý
          </Typography>
          <Link to="/category" className="featured-product-link">
            <CustomButton02 text="Tất cả danh mục" />
          </Link>
        </Box>
        <Box className="featured-product-list" sx={{ marginBottom: "14px" }}>
          <Slider
            {...slideFeaturedProductSettings}
            className="featured-product-slider"
          >
            <Box className="featured-product-item">
              <ProductCard02 />
            </Box>
            <Box className="featured-product-item">
              <ProductCard02 />
            </Box>
            <Box className="featured-product-item">
              <ProductCard02 />
            </Box>
            <Box className="featured-product-item">
              <ProductCard02 />
            </Box>
          </Slider>
        </Box>
        <Link to="/category" className="featured-product-link-mobile">
          <CustomButton02 text="Tất cả danh mục" width="100%" />
        </Link>
      </FeaturedProductSectionTag>
    </ResponsiveLayout>
  );
}

export default FeaturedProductSection;
