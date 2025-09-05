import { Box, Typography } from "@mui/material";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.down("md")]: {
    "& .home-service-text": {
      textAlign: "center",
    },
  },
  [theme.breakpoints.down("sm")]: {
    "& .home-service-item": {
      flexDirection: "column",
    },
    "& .home-service-icon": {
      width: "100%",
      textAlign: "center",
    },
  },
}));

ServiceCard.propTypes = {
  icon: PropTypes.element,
  titleText: PropTypes.string,
  bodyText: PropTypes.string,
};

function ServiceCard(props) {
  const { icon = null, titleText = "", bodyText = "" } = props;

  return (
    <ResponsiveLayout>
      <Box
        className="home-service-item"
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignContent: "center",
          columnGap: "10px",
          background: "white",
          padding: "24px",
          borderRadius: "8px",
        }}
      >
        {icon}
        <Box className="home-service-text">
          <Typography variant="h4" className="service-text-title">
            {titleText}
          </Typography>
          <Typography variant="body2" className="service-text-body">
            {bodyText}
          </Typography>
        </Box>
      </Box>
    </ResponsiveLayout>
  );
}

export default ServiceCard;
