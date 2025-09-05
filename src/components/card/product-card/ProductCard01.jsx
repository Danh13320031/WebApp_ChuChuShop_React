import LocalMallOutlinedIcon from "@mui/icons-material/LocalMallOutlined";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useState } from "react";
import { Link } from "react-router-dom";
import CustomButton02 from "../../button/CustomButton02";
import CustomIconButton01 from "../../button/CustomIconButton01";
import InputFieldProductQuantity from "../../form-field/input-field/InputFieldProductQuantity";

const ProductCardBoxComp = styled(Box)(({ theme }) => ({
  "& .card-img": {
    transition: "all 0.3s ease-in-out",
  },
  "&:hover": {
    background: theme.palette.primary.light,
    "& .card-img": {
      transform: "scale(1.1)",
    },
  },
}));

const ResponsiveLayout = styled(Box)(({ theme }) => ({
  [theme.breakpoints.up("md")]: {
    "& .header-cart-icon-mobile": {
      display: "none",
    },
    "& .field-product-quantity": {
      display: "block",
    },
    "& .field-product-quantity-mobile": {
      display: "none",
    },
  },
  [theme.breakpoints.only("md")]: {
    "& .product-card-price": {
      flexDirection: "column",
    },
    "& .header-cart-icon": {
      display: "none",
    },
    "& .header-cart-icon-mobile": {
      display: "block",
    },
    "& .field-product-quantity-mobile": {
      display: "none",
    },
    "& .field-product-quantity": {
      display: "block",
    },
  },
  [theme.breakpoints.down("md")]: {
    "& .product-card-price": {
      flexDirection: "column",
    },
    "& .header-cart-icon": {
      display: "none",
    },
    "& .field-product-quantity": {
      display: "none",
    },
    "& .field-product-quantity-mobile": {
      display: "block",
    },
    "& .header-cart-icon-mobile": {
      display: "block",
      marginTop: "16px",
    },
  },
}));

ProductCard01.propTypes = {};

function ProductCard01(props) {
  const [displayInputQuantity, setDisplayInputQuantity] = useState(false);

  const handleDisplayInputQuantity = () => {
    setDisplayInputQuantity(!displayInputQuantity);
  };

  return (
    <ResponsiveLayout>
      <ProductCardBoxComp
        className="product-card-bg"
        sx={{
          padding: "16px",
          background: "white",
          borderRadius: "8px",
          border: "1px solid white",
          transition: "all 0.3s ease-in-out",
        }}
      >
        <Box
          className="product-card-image"
          sx={{ width: "100%", aspectRatio: "1/1", overflow: "hidden" }}
        >
          <Link to="/product/123256" className="product-card-link">
            <img
              src="/images/product/cx59kybljfdhm417xvsgkw66r27z.jpg"
              alt="anh1"
              loading="lazy"
              width={"100%"}
              className="card-img"
            />
          </Link>
        </Box>
        <Box className="product-card-text" sx={{ margin: "16px 0" }}>
          <Typography variant="title">Cơm Cháy Chiên Nước Mắm</Typography>
        </Box>
        <Box
          className="product-card-price"
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="title" color="primary.main">
            10.000 đ
          </Typography>
          {displayInputQuantity ? (
            <InputFieldProductQuantity
              className="field-product-quantity"
              displayInputQuantity={displayInputQuantity}
              handleDisplayInputQuantity={handleDisplayInputQuantity}
            />
          ) : (
            <>
              <CustomIconButton01
                icon={
                  <LocalMallOutlinedIcon onClick={handleDisplayInputQuantity} />
                }
                variant="contained"
                classButton="header-cart-icon"
              />
              <CustomButton02
                startIcon={
                  <LocalMallOutlinedIcon
                    onClick={handleDisplayInputQuantity}
                    handleDisplayInputQuantity={handleDisplayInputQuantity}
                  />
                }
                width="100%"
                classButton="header-cart-icon-mobile"
              />
            </>
          )}
        </Box>
      </ProductCardBoxComp>
    </ResponsiveLayout>
  );
}

export default ProductCard01;
