import styled from "@emotion/styled";
import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import { Box, Container, Grid, IconButton } from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";
import CustomIconButton01 from "../button/CustomIconButton01";
import NavBarMobile from "./components/NavBarMobile";
import SearchBarMobile from "./components/SearchBarMobile";

const HeaderTag = styled("header")(({ theme }) => ({
  position: "sticky !important",
  top: "0",
  left: "0",
  width: "100%",
  zIndex: "499",
  paddingTop: "20px",
  paddingBottom: "12px",
  background: theme.palette.primary.light,
  "& .header-search-form": {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    "& .header-search-box": {
      position: "relative",
      display: "flex",
      alignItems: "center",
      width: "75%",
      background: "#fff",
      borderRadius: "50px",
      border: "1px solid #e5e5e5",
      "& .header-search-input": {
        padding: "10px",
        border: "none",
        width: "100%",
        outline: "none",
        height: "100%",
        borderRadius: "50px",
      },
      "& .header-search-btn": {
        position: "absolute",
        right: "5px",
        top: "50%",
        transform: "translateY(-50%)",
        border: "none",
        background: "transparent",
        cursor: "pointer",
      },
    },
  },
}));

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.only("md")]: {
    "& .header-menu": {
      display: "block",
    },
    "& .header-search-box": {
      display: "block",
      "& .header-search": {
        display: "block",
      },
    },
    "& .header-cart-icon-mobile, .header-search-icon-mobile": {
      display: "block",
    },
    "& .header-cart-icon": {
      display: "block",
    },
  },
  [theme.breakpoints.down("md")]: {
    "& .header-menu": {
      display: "block",
    },
    "& .header-search-box": {
      display: "none",
      "& .header-search": {
        display: "none",
      },
    },
    "& .header-logo": {
      display: "flex",
      justifyContent: "center",
    },
    "& .header-cart-icon": {
      display: "none",
    },
    "& .header-cart-icon-mobile, .header-search-icon-mobile": {
      display: "block",
    },
  },
  [theme.breakpoints.up("md")]: {
    "& .header-menu": {
      display: "none",
    },
    "& .header-cart-icon-mobile, .header-search-icon-mobile": {
      display: "none",
    },
  },
}));

Header.propTypes = {};

function Header(props) {
  const [displaySearch, setDisplaySearch] = useState(false);
  const [displayNavBar, setDisplayNavBar] = useState(false);

  function handleDisplaySearch() {
    setDisplaySearch(!displaySearch);
  }

  const handleDisplayNavBar = () => {
    setDisplayNavBar(!displayNavBar);
  };

  return (
    <ResponsiveLayout>
      <HeaderTag className="header" id="header">
        <NavBarMobile
          displayNavBar={displayNavBar}
          handleDisplayNavBar={handleDisplayNavBar}
        />
        <SearchBarMobile
          displaySearch={displaySearch}
          handleDisplaySearch={handleDisplaySearch}
        />
        <Container maxWidth="lg">
          <Grid container spacing={2}>
            <Grid size={{ md: 2, sm: 2, xs: 2 }} className="header-menu">
              <Box className="header-menu-icon">
                <IconButton
                  onClick={handleDisplayNavBar}
                  sx={
                    displayNavBar ? { display: "none" } : { display: "block" }
                  }
                >
                  <MenuIcon color="secondary.main" fontSize="medium" />
                </IconButton>
              </Box>
            </Grid>
            <Grid size={{ lg: 2, md: 2, sm: 8, xs: 8 }}>
              <Box className="header-logo">
                <Link to="/" className="header-logo-link">
                  <img
                    src="/images/web/chuchu_logo.png"
                    alt="logo"
                    height={44}
                    className="header-logo-img"
                    loading="lazy"
                  />
                </Link>
              </Box>
            </Grid>
            <Grid size={{ lg: 8, md: 8 }} className="header-search-box">
              <Box
                className="header-search"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  width: "100%",
                }}
              >
                <form action="" className="header-search-form">
                  <Box className="header-search-box" sx={{ height: "100%" }}>
                    <input
                      type="text"
                      className="header-search-input"
                      placeholder="Nhập từ khóa sản phẩm"
                    />
                    <button type="submit" className="header-search-btn">
                      <SearchIcon />
                    </button>
                  </Box>
                </form>
              </Box>
            </Grid>
            <Grid size={{ xs: 2 }}>
              <Box
                className="header-cart"
                sx={{
                  display: "flex",
                  justifyContent: "flex-end",
                  columnGap: "2px",
                }}
              >
                <CustomIconButton01
                  icon={<LocalMallOutlinedIcon />}
                  variant="contained"
                  classButton="header-cart-icon"
                />
                <IconButton
                  className="header-search-icon-mobile"
                  onClick={handleDisplaySearch}
                >
                  <SearchIcon
                    fontSize="medium"
                    className="header-search-icon-mobile"
                  />
                </IconButton>
                <IconButton className="header-cart-icon-mobile">
                  <LocalMallOutlinedIcon
                    fontSize="medium"
                    className="header-cart-icon-mobile"
                  />
                </IconButton>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </HeaderTag>
    </ResponsiveLayout>
  );
}

export default Header;
