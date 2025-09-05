import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";

const NavTag = styled("nav")(({ theme }) => ({
  background: theme.palette.primary.dark,
  display: "flex",
  justifyContent: "center",
  "& .nav-box": {
    width: "100%",
    "& .nav-list": {
      display: "flex",
      justifyContent: "center",
      listStyle: "none",
      columnGap: "16px",
      "& .nav-item .nav-item-link": {
        padding: "20px 5px",
        display: "block",
        textDecoration: "none",
        "& .nav-item-link-text": {
          color: theme.palette.primary.light,
        },
        "&:hover": {
          background: theme.palette.primary.light,
        },
        "&:hover .nav-item-link-text": {
          color: theme.palette.primary.dark,
        },
      },
    },
  },
}));

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    "& #nav": {
      display: "none",
    },
  },
}));

Nav.propTypes = {};

function Nav(props) {
  return (
    <ResponsiveLayout>
      <NavTag className="nav" id="nav">
        <Box className="nav-box">
          <ul className="nav-list">
            <li className="nav-item">
              <Link to="/" className="nav-item-link">
                <Typography
                  variant="nav"
                  color="white"
                  className="nav-item-link-text"
                >
                  Trang chủ
                </Typography>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/category" className="nav-item-link">
                <Typography
                  variant="nav"
                  color="white"
                  className="nav-item-link-text"
                >
                  Tất cả sản phẩm
                </Typography>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-item-link">
                <Typography
                  variant="nav"
                  color="white"
                  className="nav-item-link-text"
                >
                  Mới ra mắt
                </Typography>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/" className="nav-item-link">
                <Typography
                  variant="nav"
                  color="white"
                  className="nav-item-link-text"
                >
                  Bán chạy
                </Typography>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/cart" className="nav-item-link">
                <Typography
                  variant="nav"
                  color="white"
                  className="nav-item-link-text"
                >
                  Giỏ hàng
                </Typography>
              </Link>
            </li>
          </ul>
        </Box>
      </NavTag>
    </ResponsiveLayout>
  );
}

export default Nav;
