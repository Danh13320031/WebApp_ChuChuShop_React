import {
  Box,
  Button,
  Container,
  Grid,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import ProductCartTable from "./components/ProductCartTable";

Cart.propTypes = {};

function Cart(props) {
  return (
    <Box className="cart" id="cart" sx={{ marginBottom: "32px" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          className="cart-title"
          sx={{ margin: "16px 0" }}
        >
          Giỏ hàng
        </Typography>
        <Grid container spacing={3}>
          <Grid size={{ lg: 8, md: 8, sm: 12, xs: 12 }}>
            <Box className="cart-table">
              <ProductCartTable />
            </Box>
          </Grid>
          <Grid size={{ lg: 4, md: 4, sm: 12, xs: 12 }} spacing={3}>
            <Box className="cart-address">
              <Paper
                sx={{
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <Box
                  className="cart-address-title"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    color="secondary.main"
                    className="cart-address-title-text"
                  >
                    Giao tới
                  </Typography>
                  <Button
                    className="cart-address-btn"
                    sx={{ textTransform: "none" }}
                  >
                    Đổi Địa Chỉ
                  </Button>
                </Box>
                <Box className="cart-address-content">
                  <Typography
                    variant="h4"
                    className="cart-address-name"
                    sx={{ marginBottom: "8px" }}
                  >
                    Bùi Pháp Danh | 0913929312
                  </Typography>
                  <Typography
                    variant="body2"
                    color="secondary.main"
                    className="cart-address-address"
                  >
                    58 P.Đại An, Phường Nguyễn Trãi, Quận Hà Đông, Thành phố Hà
                    Nội
                  </Typography>
                </Box>
              </Paper>
            </Box>

            <Box className="cart-promotion" sx={{ marginTop: "25px" }}>
              <Paper
                sx={{
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <Box
                  className="cart-promotion-title"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    variant="body2"
                    color="secondary.main"
                    className="cart-promotion-title-text"
                  >
                    Khuyễn mãi
                  </Typography>
                  <Button
                    className="cart-promotion-btn"
                    sx={{
                      textTransform: "none",
                      borderRadius: "50px",
                      background: "#F7D944",
                      color: "#000000",
                      transition: "all 0.3s ease-in-out",
                      "&:hover": {
                        backgroundColor: "primary.main",
                        color: "secondary.light",
                      },
                    }}
                  >
                    Áp dụng
                  </Button>
                </Box>
                <Box className="cart-promotion-form">
                  <TextField
                    id="cart-promotion-input"
                    variant="outlined"
                    size="small"
                    placeholder="Nhập mã khuyến mãi"
                    sx={{ width: "100%" }}
                  />
                </Box>
              </Paper>
            </Box>

            <Box className="cart-total" sx={{ marginTop: "25px" }}>
              <Paper
                sx={{
                  padding: "16px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "25px",
                }}
              >
                <Box
                  className="cart-price-item"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="body2" color="secondary.main">
                    Tạm tính
                  </Typography>
                  <Typography variant="body1" color="secondary.dark">
                    920.000 đ
                  </Typography>
                </Box>
                <Box
                  className="cart-discount-item"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="body2" color="secondary.main">
                    Giảm giá
                  </Typography>
                  <Typography variant="body1" sx={{ color: "#4E97FD" }}>
                    0 đ
                  </Typography>
                </Box>
                <Box
                  className="cart-shipping-item"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="body2" color="secondary.main">
                    Phí vận chuyển
                  </Typography>
                  <Typography
                    variant="body1"
                    color="secondary.dark"
                    sx={{ textAlign: "right" }}
                  >
                    BÁO GIÁ SHIP CỤ THỂ KHI XÁC NHẬN ĐƠN HÀNG
                  </Typography>
                </Box>
                <Box
                  className="cart-=total-item"
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="body2" color="secondary.main">
                    Phí vận chuyển
                  </Typography>
                  <Box className="cart-total-price">
                    <Typography variant="h3" color="primary.dark">
                      920.000 đ
                    </Typography>
                    <Typography variant="subtitle1" color="secondary.main">
                      (Đã bao gồm VAT nếu có)
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Cart;
