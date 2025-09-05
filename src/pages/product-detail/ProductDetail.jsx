import { Box, Button, Container, Grid, Typography } from "@mui/material";
import InputFieldProductQuantity from "../../components/form-field/input-field/InputFieldProductQuantity";
import styled from "@emotion/styled";

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    "& .detail-img-list-container": {
      display: "none",
    },
    "& .detail-img-main": {
      width: "100%",
      display: "flex",
      justifyContent: "center",
    },
    "& .detail-img-item": {
      width: "60%",
      borderRadius: "8px",
    },
  },
}));

ProductDetail.propTypes = {};

function ProductDetail(props) {
  return (
    <ResponsiveLayout>
      <Box
        className="product-detail"
        id="product-detail"
        sx={{ margin: "60px 0" }}
      >
        <Container maxWidth="lg">
          <Typography variant="title" className="product-detail-path">
            ChuChu Shop - Danh mục sản phẩm - Bánh tráng
          </Typography>
          <Grid container spacing={4} sx={{ marginTop: "16px" }}>
            <Grid size={{ lg: 6, md: 6, sm: 12, xs: 12 }}>
              <Grid container spacing={2}>
                <Grid
                  size={{ lg: 3, md: 3, sm: 12, xs: 12 }}
                  className="detail-img-list-container"
                >
                  <Box
                    className="detail-img-list"
                    sx={{
                      width: "100%",
                      overflowY: "scroll",
                      borderRadius: "8px",
                    }}
                  >
                    <img
                      src="/images/product/z5929640535194_bca52bd1f22af150d500017cde4a87d7.jpg"
                      alt=""
                      width="100%"
                      className="detail-img-item"
                      fluid
                    />
                  </Box>
                </Grid>
                <Grid size={{ lg: 9, md: 9, sm: 12, xs: 12 }}>
                  <Box
                    className="detail-img-main"
                    sx={{
                      width: "100%",
                      overflow: "hidden",
                      borderRadius: "8px",
                    }}
                  >
                    <img
                      src="/images/product/z5929640535194_bca52bd1f22af150d500017cde4a87d7.jpg"
                      alt=""
                      width="100%"
                      className="detail-img-item"
                      fluid
                    />
                  </Box>
                </Grid>
              </Grid>
            </Grid>
            <Grid size={{ lg: 6, md: 6, sm: 12, xs: 12 }}>
              <Box
                className="product-detail-info"
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  rowGap: "18px",
                }}
              >
                <Typography
                  variant="h1"
                  className="detail-info-title"
                  color="secondary.dark"
                  sx={{ fontWeight: 700, fontSize: "36px", marginTop: "0px" }}
                >
                  Bánh Tráng Sate Tôm
                </Typography>
                <Typography
                  variant="h1"
                  color="primary.hover"
                  className="detail-info-price"
                  sx={{ fontWeight: 700, fontSize: "36px", marginTop: "0px" }}
                >
                  45.000 đ
                </Typography>
                <Box
                  className="detail-info-type"
                  sx={{
                    display: "flex",
                    columnGap: "8px",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="title"
                    color="secondary.dark"
                    className="info-type-title"
                  >
                    Chọn loại:
                  </Typography>
                  <Button
                    className="info-type-button"
                    sx={{
                      background: "#FAE88F",
                      borderRadius: "40px",
                      borderWidth: "1px",
                      borderStyle: "solid",
                      borderColor: "primary.main",
                      textTransform: "none",
                      color: "black",
                      transition: "all 0.3s ease-in-out",
                      "&:hover": {
                        backgroundColor: "primary.main",
                        color: "secondary.light",
                      },
                    }}
                  >
                    Bịch Hút Chân Không 150Gr
                  </Button>
                </Box>
                <Box className="detail-info-quantity">
                  <InputFieldProductQuantity />
                </Box>
                <Box
                  className="detail-info-desc"
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    rowGap: "16px",
                  }}
                >
                  <Typography variant="title" sx={{ display: "block" }}>
                    Mô tả sản phẩm:
                  </Typography>
                  <Box className="detail-info-list">
                    <Typography>🦐 𝑩𝒂́𝒏𝒉 𝑻𝒓𝒂́𝒏𝒈 𝑺𝒂𝒕𝒆 𝑻𝒐̂𝒎🦐</Typography>
                    <Typography
                      variant="title"
                      sx={{ display: "block" }}
                      color="secondary.dark"
                    >
                      Siêu ngon👉👉Nổ đơn thôi mọi người ơi !!! 😗
                    </Typography>
                    <Typography
                      variant="title"
                      sx={{ display: "block" }}
                      color="secondary.dark"
                    >
                      Món này các bé rất thích nha. Nghe sate chứ ko có cay, mặn
                      mặn ngọt ngọt ăn thích lắm ạ
                    </Typography>
                  </Box>
                  <Box className="detail-info-list">
                    <Typography
                      variant="title"
                      sx={{ display: "block" }}
                      color="secondary.dark"
                    >
                      ✅ Thành phần: Bánh tráng, tôm khô, dầu ăn, tỏi, ớt, đường
                    </Typography>
                    <Typography
                      variant="title"
                      sx={{ display: "block" }}
                      color="secondary.dark"
                    >
                      ✅ Đi nước ngoài thoải mái luôn nha
                    </Typography>
                  </Box>
                  <Typography
                    variant="title"
                    sx={{ display: "block" }}
                    color="secondary.dark"
                  >
                    ✅ HSD : 60 ngày
                  </Typography>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </ResponsiveLayout>
  );
}

export default ProductDetail;
