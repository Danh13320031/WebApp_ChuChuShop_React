import ClearIcon from "@mui/icons-material/Clear";
import { Box, IconButton, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";

const ULTag = styled("ul")(({ theme }) => ({
  listStyle: "none",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  "& .bar-mobile-item": {
    "& .bar-mobile-item-link": {
      textDecoration: "none",
      color: theme.palette.secondary.dark,
      "&:hover": {
        color: theme.palette.primary.dark,
        backgroundColor: theme.palette.primary.light,
      },
    },
    "&:hover": {
      backgroundColor: theme.palette.primary.light,
    },
  },
}));

NavBarMobile.propTypes = {
  handleDisplayNavBar: PropTypes.func.isRequired,
  displayNavBar: PropTypes.bool.isRequired,
};

function NavBarMobile(props) {
  const { handleDisplayNavBar = null, displayNavBar = false } = props;

  return (
    <nav className="nav-bar-mobile">
      <Box
        className="bar-mobile-box"
        sx={{
          position: "fixed",
          width: "100%",
          height: "100%",
          top: "0",
          left: "0",
          background: "transparent",
          visibility: displayNavBar ? "visible" : "hidden",
        }}
      >
        <Box
          className="bar-mobile-content"
          sx={{
            position: "absolute",
            top: "0",
            left: "0",
            zIndex: "999",
            width: "250px",
            height: "100%",
            background: "white",
            padding: "30px",
            transition: "all 0.3s ease-in-out",
            transform: displayNavBar ? "translateX(0)" : "translateX(-250px)",
          }}
        >
          <Box className="bar-mobile-close" sx={{ textAlign: "right" }}>
            <IconButton onClick={handleDisplayNavBar}>
              <ClearIcon />
            </IconButton>
          </Box>
          <ULTag className="bar-mobile-list">
            <li className="bar-mobile-item" onClick={handleDisplayNavBar}>
              <Link to="/" className="bar-mobile-item-link">
                <Typography variant="body1">Trang chủ</Typography>
              </Link>
            </li>
            <li className="bar-mobile-item" onClick={handleDisplayNavBar}>
              <Link to="/category" className="bar-mobile-item-link">
                <Typography variant="body1">Tất cả sản phẩm</Typography>
              </Link>
            </li>
            <li className="bar-mobile-item" onClick={handleDisplayNavBar}>
              <Link to="/category" className="bar-mobile-item-link">
                <Typography variant="body1">Mới ra mắt</Typography>
              </Link>
            </li>
            <li className="bar-mobile-item" onClick={handleDisplayNavBar}>
              <Link to="/category" className="bar-mobile-item-link">
                <Typography variant="body1">Bán chạy</Typography>
              </Link>
            </li>
            <li className="bar-mobile-item" onClick={handleDisplayNavBar}>
              <Link to="/cart" className="bar-mobile-item-link">
                <Typography variant="body1">Giỏ hàng</Typography>
              </Link>
            </li>
          </ULTag>
        </Box>
        <Box
          className="bar-mobile-overlay"
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background: "rgba(0, 0, 0, 0.5)",
            display: displayNavBar ? "block" : "none",
            top: "0",
            left: "0",
            zIndex: "500",
          }}
          onClick={handleDisplayNavBar}
        ></Box>
      </Box>
    </nav>
  );
}

export default NavBarMobile;
