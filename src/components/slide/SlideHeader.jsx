import { Box } from "@mui/material";
import Slider from "react-slick";
import { slideHeaderSettings } from "./slide";

SlideHeader.propTypes = {};

function SlideHeader(props) {
  return (
    <Box className="slide-header" id="slide-header">
      <Slider
        {...slideHeaderSettings}
        className="slide-header-slider"
        style={{ overflow: "hidden" }}
      >
        <Box
          className="slide-header-item"
          sx={{ width: "100%", overflow: "hidden" }}
        >
          <img
            srcSet="/images/banner/chuchu_banner1.jpeg"
            alt="banner-slide-header-1"
            className="slide-header-img"
            width="100%"
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Box
          className="slide-header-item"
          sx={{ width: "100%", overflow: "hidden" }}
        >
          <img
            srcSet="/images/banner/chuchu_banner2.png"
            alt="banner-slide-header-1"
            width="100%"
            className="slide-header-img"
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Box
          className="slide-header-item"
          sx={{ width: "100%", overflow: "hidden" }}
        >
          <img
            srcSet="/images/banner/chuchu_banner3.png"
            alt="banner-slide-header-1"
            width="100%"
            className="slide-header-img"
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Box
          className="slide-header-item"
          sx={{ width: "100%", overflow: "hidden" }}
        >
          <img
            srcSet="/images/banner/chuchu_banner4.jpeg"
            alt="banner-slide-header-1"
            width="100%"
            className="slide-header-img"
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </Box>
      </Slider>
    </Box>
  );
}

export default SlideHeader;
