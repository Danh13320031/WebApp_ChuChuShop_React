import { Box } from "@mui/material";
import { Link } from "react-router-dom";
import CustomButton01 from "../../button/CustomButton01";

ProductCard02.propTypes = {};

function ProductCard02(props) {
  return (
    <Box
      className="product-card-bg product-card-02"
      sx={{
        width: "100%",
        height: "222px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <Box
        className="product-card-image"
        sx={{
          width: "100%",
          height: "100%",
          position: "absolute",
          top: "0",
          left: "0",
        }}
      >
        <img
          src="/images/product/cx59kybljfdhm417xvsgkw66r27z.jpg"
          alt="anh1"
          loading="lazy"
          width={"100%"}
          className="card-img"
        />
      </Box>
      <Box
        className="product-card-text"
        sx={{
          width: "100%",
          position: "absolute",
          bottom: "10%",
          left: "0",
          textAlign: "center",
        }}
      >
        <Link to="/" className="product-card-link">
          <CustomButton01 text="Xem chi tiết" width="75%" />
        </Link>
      </Box>
    </Box>
  );
}

export default ProductCard02;
