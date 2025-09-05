import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import { Box, IconButton } from "@mui/material";
import PropTypes from "prop-types";

SearchBarMobile.propTypes = {
  handleDisplaySearch: PropTypes.func.isRequired,
  displaySearch: PropTypes.bool.isRequired,
};

function SearchBarMobile(props) {
  const { handleDisplaySearch = null, displaySearch = false } = props;

  return (
    <Box
      className="header-search-mobile"
      sx={{
        width: "100%",
        height: "100%",
        position: "fixed",
        top: "0",
        left: "0",
        background: "white",
        zIndex: "999",
        transform: displaySearch ? "translateY(0)" : "translateY(-100%)",
        transition: "all 0.3s ease-in-out",
      }}
    >
      <Box
        className="header-search-mobile-close"
        sx={{
          textAlign: "right",
          margin: "16px 0px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <IconButton onClick={handleDisplaySearch}>
          <ClearIcon />
        </IconButton>
      </Box>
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
    </Box>
  );
}

export default SearchBarMobile;
