import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import { Box, IconButton, TextField } from "@mui/material";
import { styled } from "@mui/material/styles";
import { useRef, useState } from "react";
import PropTypes from "prop-types";

const InputFieldProductQuantityComp = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  gap: "5px",
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
    overflow: "unset",
  },
  "& .product-quantity-button": {
    background: "none",
    color: theme.palette.secondary.dark,
    borderRadius: "8px",
    border: `1px solid ${theme.palette.primary.main}`,
    "&:hover": {
      background: theme.palette.primary.main,
      color: theme.palette.primary.light,
    },
  },
  "& .product-quantity-input": {
    width: "50px",
    textAlign: "center",
    "& .MuiInputBase-input": {
      border: "none",
    },
  },
}));

InputFieldProductQuantity.protoTypes = {
  handleDisplayInputQuantity: PropTypes.func,
  displayInputQuantity: PropTypes.bool,
};

function InputFieldProductQuantity(props) {
  const { displayInputQuantity, handleDisplayInputQuantity = null } = props;
  const [inputQuantityValue, setInputQuantityValue] = useState(1);
  const inputQuantityRef = useRef();

  const handleSubQuantity = () => {
    if (inputQuantityValue <= 1) {
      handleDisplayInputQuantity(!displayInputQuantity);
    }
    if (inputQuantityRef.current.value) {
      const valueSub = parseInt(inputQuantityRef.current.value) - 1;
      setInputQuantityValue(valueSub);
    }
  };

  const handleAddQuantity = () => {
    if (inputQuantityRef.current.value) {
      const valueAdd = parseInt(inputQuantityRef.current.value) + 1;
      setInputQuantityValue(valueAdd);
    }
  };

  return (
    <InputFieldProductQuantityComp className="input-field input-field-product-quantity">
      <IconButton
        className="product-quantity-button quantity-button-remove"
        onClick={handleSubQuantity}
      >
        <RemoveIcon fontSize="small" className="quantity-icon-remove" />
      </IconButton>
      <TextField
        variant="outlined"
        value={inputQuantityValue}
        min={0}
        size="small"
        type="number"
        className="product-quantity-input"
        inputRef={inputQuantityRef}
      />
      <IconButton
        className="product-quantity-button quantity-button-add"
        onClick={handleAddQuantity}
      >
        <AddIcon fontSize="small" className="quantity-icon-add" />
      </IconButton>
    </InputFieldProductQuantityComp>
  );
}

export default InputFieldProductQuantity;
