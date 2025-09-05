import styled from "@emotion/styled";
import { Box, Container, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const FooterTag = styled("footer")(({ theme }) => ({
  width: "100%",
  padding: "80px 0px",
  marginTop: "20px",
  background: theme.palette.primary.hover,
  "& .footer-logo-link, & .footer-address-link, & .footer-menu-link, & .footer-invitation-link":
    {
      textDecoration: "none",
      color: theme.palette.secondary.light,
    },
}));

Footer.propTypes = {};

function Footer(props) {
  return (
    <FooterTag className="footer" id="footer">
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ lg: 4, md: 4, sm: 12, xs: 12 }}>
            <Box
              className="footer-logo"
              sx={{ display: "flex", alignItems: "center", columnGap: "8px" }}
            >
              <img
                src="/images/web/chuchu_logo.png"
                alt="logo"
                width={50}
                className="footer-logo-img"
                fluid
              />
              <Link to="/" className="footer-logo-link">
                <Typography variant="h4" className="footer-logo-link-text">
                  ChuChu Shop
                </Typography>
              </Link>
            </Box>
            <Box className="footer-address" sx={{ color: "white" }}>
              <Link to="/" target="_blank" className="footer-address-link">
                <Typography variant="body1">Hotline: 0974 74 10 10</Typography>
              </Link>
              <Link to="/" target="_blank" className="footer-address-link">
                <Typography variant="body1">
                  Địa chỉ: 54/19A Đồng Đen, phường 14, quận Tân
                </Typography>
              </Link>
              <Link to="/" target="_blank" className="footer-address-link">
                <Typography variant="body1">Bình, TP. HCM</Typography>
              </Link>
            </Box>
          </Grid>
          <Grid size={{ lg: 4, md: 4, sm: 12, xs: 12 }}>
            <Box className="footer-menu">
              <Typography
                variant="h4"
                color="secondary.light"
                className="footer-menu-title"
                sx={{ marginBottom: "16px" }}
              >
                Truy cập nhanh
              </Typography>
              <Link to="/" target="_blank" className="footer-menu-link">
                <Typography variant="body1">Sản phẩm bán chạy</Typography>
              </Link>
              <Link to="/" target="_blank" className="footer-menu-link">
                <Typography variant="body1">Sản phẩm mới ra mắt</Typography>
              </Link>
              <Link to="/" target="_blank" className="footer-menu-link">
                <Typography variant="body1">Giỏ hàng</Typography>
              </Link>
            </Box>
          </Grid>
          <Grid size={{ lg: 4, md: 4, sm: 12, xs: 12 }}>
            <Box className="footer-invitation">
              <Typography
                variant="h4"
                color="secondary.light"
                className="footer-invitation-title"
                sx={{ marginBottom: "16px" }}
              >
                Theo dõi trang Facebook của chúng tôi
              </Typography>
              <Link to="/" target="_blank" className="footer-invitation-link">
                <Typography
                  variant="body2"
                  sx={{ marginLeft: "14px", marginBottom: "16px" }}
                >
                  ChuChu Shop
                </Typography>
              </Link>
              <Link
                to="https://www.facebook.com/ShopChuChu"
                target="_blank"
                className="footer-invitation-link"
              >
                <Typography variant="body1">
                  https://www.facebook.com/ShopChuChu
                </Typography>
              </Link>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </FooterTag>
  );
}

export default Footer;
