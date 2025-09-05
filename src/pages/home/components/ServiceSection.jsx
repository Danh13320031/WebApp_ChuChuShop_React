import InboxOutlinedIcon from "@mui/icons-material/InboxOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import LunchDiningOutlinedIcon from "@mui/icons-material/LunchDiningOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import { Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import ServiceCard from "../../../components/card/service-card/ServiceCard";

const HomeSectionTag = styled("section")(({ theme }) => ({
  marginTop: "30px",
  marginBottom: "60px",
  "& .home-service-text": {
    "& .service-text-title": {
      color: theme.palette.secondary.dark,
    },
    "& .service-text-body": {
      color: theme.palette.secondary.main,
    },
  },
}));

ServiceSection.propTypes = {};

function ServiceSection(props) {
  return (
    <HomeSectionTag className="home-section home-service">
      <Grid container spacing={2}>
        <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
          <ServiceCard
            icon={
              <InboxOutlinedIcon
                color="primary"
                sx={{ display: "flex", alignItems: "center", fontSize: "45px" }}
                className="home-service-icon"
              />
            }
            titleText="Hàng hoá"
            bodyText="Luôn luôn tươi ngon"
          />
        </Grid>
        <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
          <ServiceCard
            icon={
              <LocalShippingOutlinedIcon
                color="primary"
                sx={{ display: "flex", alignItems: "center", fontSize: "45px" }}
                className="home-service-icon"
              />
            }
            titleText="Giao hàng"
            bodyText="Nhanh chóng, tiết kiệm"
          />
        </Grid>
        <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
          <ServiceCard
            icon={
              <PeopleAltOutlinedIcon
                color="primary"
                sx={{ display: "flex", alignItems: "center", fontSize: "45px" }}
                className="home-service-icon"
              />
            }
            titleText="Tư vấn"
            bodyText="Chu đáo, tận tâm"
          />
        </Grid>
        <Grid size={{ lg: 3, md: 6, sm: 6, xs: 6 }}>
          <ServiceCard
            icon={
              <LunchDiningOutlinedIcon
                color="primary"
                sx={{ display: "flex", alignItems: "center", fontSize: "45px" }}
                className="home-service-icon"
              />
            }
            titleText="Thực phẩm"
            bodyText="Vệ sinh, an toàn"
          />
        </Grid>
      </Grid>
    </HomeSectionTag>
  );
}

export default ServiceSection;
