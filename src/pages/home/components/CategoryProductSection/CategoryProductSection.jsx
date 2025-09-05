import CakeIcon from "@mui/icons-material/Cake";
import { Box, Grid, Typography, Pagination, Tabs, Tab } from "@mui/material";
import List from "@mui/material/List";
import { Link } from "react-router-dom";
import CustomButton02 from "../../../../components/button/CustomButton02";
import CategoryProductItem from "./components/CategoryProductItem";
import ProductCard01 from "../../../../components/card/product-card/ProductCard01";
import { styled } from "@mui/material/styles";
import { useState } from "react";

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.only("md")]: {
    "& .category-product-link": {
      display: "none",
    },
    "& .category-product-sidebar": {
      display: "none",
    },
    "& .category-product-tab": {
      display: "block",
    },
  },
  [theme.breakpoints.down("md")]: {
    "& .category-product-link-box": {
      display: "block",
    },
    "& .category-product-link": {
      display: "none",
    },
    "& .category-product-sidebar": {
      display: "none",
    },
    "& .category-product-tab": {
      display: "block",
    },
  },
  [theme.breakpoints.up("md")]: {
    "& .category-product-link-box": {
      display: "none",
    },
    "& .category-product-sidebar": {
      display: "block",
    },
    "& .category-product-tab": {
      display: "none",
    },
  },
}));

CategoryProductSection.propTypes = {};

function CategoryProductSection(props) {
  const [value, setValue] = useState(0);

  return (
    <ResponsiveLayout>
      <section className="home-section category-product-section">
        <Box
          className="category-product-text"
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
            className="category-product-title"
            sx={{ display: "flex", alignItems: "center", columnGap: "8px" }}
          >
            <CakeIcon color="error.main" />
            Danh mục sản phẩm
          </Typography>
          <Link to="/category" className="category-product-link">
            <CustomButton02 text="Xem thêm" />
          </Link>
        </Box>
        <Box className="category-product-list">
          <Grid container spacing={1}>
            <Grid size={{ lg: 3, md: 3, sm: 12, xs: 12 }}>
              <Box className="category-product-sidebar">
                <List
                  className="product-sidebar-list"
                  sx={{
                    background: "#FCF3C7",
                    borderRadius: "8px",
                    padding: "8px",
                  }}
                >
                  <CategoryProductItem title="Tất cả" />
                  <CategoryProductItem title="Bánh tráng" />
                  <CategoryProductItem title="Bò" />
                  <CategoryProductItem title="Mực" />
                  <CategoryProductItem title="Cá" />
                  <CategoryProductItem title="Heo" />
                  <CategoryProductItem title="Gà" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                  <CategoryProductItem title="Chà bông" />
                </List>
              </Box>
            </Grid>
            <Grid size={{ lg: 9, md: 9, sm: 12, xs: 12 }}>
              <Box
                className="category-product-tab"
                sx={{ marginBottom: "8px", display: "none" }}
              >
                <Tabs
                  value={value}
                  onChange={(e, newValue) => setValue(newValue)}
                  variant="scrollable"
                  allowScrollButtonsMobile={true}
                  scrollButtons={false}
                  className="product-tab-list"
                  sx={{
                    "& ..MuiTabs-indicator": {
                      backgroundColor: "primary.dark",
                      height: "3px",
                    },
                  }}
                >
                  <Tab label="Item One" className="product-tab-item" />
                  <Tab label="Item Two" className="product-tab-item" />
                  <Tab label="Item Three" className="product-tab-item" />
                  <Tab label="Item Four" className="product-tab-item" />
                  <Tab label="Item Five" className="product-tab-item" />
                  <Tab label="Item Six" className="product-tab-item" />
                  <Tab label="Item Seven" className="product-tab-item" />
                  <Tab label="Item Seven" className="product-tab-item" />
                  <Tab label="Item Seven" className="product-tab-item" />
                  <Tab label="Item Seven" className="product-tab-item" />
                  <Tab label="Item Seven" className="product-tab-item" />
                  <Tab label="Item Seven" className="product-tab-item" />
                  <Tab label="Item Seven" className="product-tab-item" />
                </Tabs>
              </Box>
              <Box className="category-product-list">
                <Grid container spacing={1}>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                  <Grid size={{ lg: 3, md: 3, sm: 6, xs: 6 }}>
                    <ProductCard01 />
                  </Grid>
                </Grid>
              </Box>
              <Box
                className="category-product-pagination"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  margin: "16px 0px",
                }}
              >
                <Pagination count={10} variant="outlined" color="primary" />
              </Box>
              <Box className="category-product-link-box">
                <Link to="/category" className="category-product-link-mobile">
                  <CustomButton02 text="Xem thêm" width="100%" />
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </section>
    </ResponsiveLayout>
  );
}

export default CategoryProductSection;
