import MilitaryTechOutlinedIcon from "@mui/icons-material/MilitaryTechOutlined";
import { Box, Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import CustomButton01 from "../../../components/button/CustomButton01";
import ProductCard from "../../../components/card/product-card/ProductCard01";
import { Link } from "react-router-dom";

const SellingProductSectionTag = styled("section")(({ theme }) => ({
  width: "100%",
  padding: "16px",
  borderRadius: "8px",
  background: theme.palette.primary.main,
  position: "relative",
  "& .selling-product-img": {
    position: "absolute",
    top: "0",
    left: "0",
    transform: "translateY(-50%)",
  },
  "& .selling-product-text": {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
}));

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("sm")]: {
    "& .selling-product-text .selling-product-link, .selling-product-blank": {
      display: "block",
    },
    "& .selling-product-link-mobile": {
      display: "none",
    },
  },
  [theme.breakpoints.only("sm")]: {
    "& .selling-product-text .selling-product-link, .selling-product-blank": {
      display: "none",
    },
    "& .selling-product-link-mobile": {
      display: "block",
    },
    "& .selling-product-title": {
      textAlign: "center",
    },
  },
  [theme.breakpoints.down("sm")]: {
    "& .selling-product-text .selling-product-link, .selling-product-blank": {
      display: "none",
    },
    "& .selling-product-link-mobile": {
      display: "block",
    },
    "& .selling-product-title": {
      textAlign: "center",
    },
  },
}));

SellingProductSection.propTypes = {};

function SellingProductSection(props) {
  return (
    <ResponsiveLayout>
      <SellingProductSectionTag className="home-section selling-product-section">
        <img
          src="/images/product/BEST_SELLER.png"
          alt="anh1"
          width={120}
          className="selling-product-img"
          fluid
        />
        <Box
          className="selling-product-text"
          sx={{
            display: "flex",
            gap: "10px",
            justifyContent: "space-between",
            padding: "16px 0px",
          }}
        >
          <Box className="selling-product-blank"></Box>
          <Typography
            variant="h3"
            className="selling-product-title"
            sx={{
              color: "secondary.light",
              display: "flex",
              alignItems: "center",
              columnGap: "8px",
            }}
          >
            <MilitaryTechOutlinedIcon />
            Sản phẩm bán chạy
          </Typography>
          <Link to="/category" className="selling-product-link">
            <CustomButton01 text="Xem ngay" />
          </Link>
        </Box>
        <Box className="selling-product-list" sx={{ marginBottom: "16px" }}>
          <Grid container spacing={1}>
            <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
              <ProductCard />
            </Grid>
            <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
              <ProductCard />
            </Grid>
            <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
              <ProductCard />
            </Grid>
            <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
              <ProductCard />
            </Grid>
          </Grid>
        </Box>
        <Link to="/category" className="selling-product-link-mobile">
          <CustomButton01 text="Xem Thêm" width="100%" />
        </Link>
        <Box className="selling-product-banner" sx={{ marginTop: "16px" }}>
          <img
            src="/images/banner/chuchu_banner3.png"
            alt="anh1"
            width={"100%"}
            className="selling-product-banner-img"
          />
        </Box>
      </SellingProductSectionTag>
    </ResponsiveLayout>
  );
}

export default SellingProductSection;
