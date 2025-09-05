import CakeIcon from "@mui/icons-material/Cake";
import {
  Box,
  Container,
  Grid,
  List,
  Pagination,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import ProductCard01 from "../../components/card/product-card/ProductCard01";
import CategoryProductItem from "../home/components/CategoryProductSection/components/CategoryProductItem";
import SlideHeader from "../../components/slide/SlideHeader";

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.only("md")]: {
    "& #product .category-product-link": {
      display: "none",
    },
    "& #product .category-product-sidebar": {
      display: "none",
    },
  },
  [theme.breakpoints.down("md")]: {
    "& #product .category-product-link-box": {
      display: "block",
    },
    "& #product .category-product-link": {
      display: "none",
    },
    "& #product .category-product-sidebar": {
      display: "none",
    },
  },
  [theme.breakpoints.up("md")]: {
    "& #product .category-product-link-box": {
      display: "none",
    },
    "& #product .category-product-sidebar": {
      display: "block",
    },
  },
}));

Product.propTypes = {};

function Product(props) {
  const [value, setValue] = useState(0);

  return (
    <ResponsiveLayout>
      <Box className="product" id="product">
        <SlideHeader />
        <Container maxWidth="lg">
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
                    sx={{ marginBottom: "8px" }}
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
                </Grid>
              </Grid>
            </Box>
          </section>
        </Container>
      </Box>
    </ResponsiveLayout>
  );
}

export default Product;
