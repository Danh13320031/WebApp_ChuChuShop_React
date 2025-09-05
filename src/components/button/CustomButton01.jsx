import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";
import PropTypes from "prop-types";

const ButtonTag = styled(Button)(({ theme }) => ({
  background: theme.palette.button01.bg,
  color: theme.palette.button01.text,
  "&:hover": {
    background: theme.palette.button01.bgHover,
    color: theme.palette.button01.textHover,
  },
  borderRadius: "50px",
  padding: "5px 10px",
  textTransform: "capitalize",
}));

CustomButton01.propTypes = {
  text: PropTypes.string,
  width: PropTypes.string,
};

function CustomButton01(props) {
  const { text = "", width = "" } = props;

  return (
    <ButtonTag className="custom-button-01" sx={{ width: { width } }}>
      {text}
    </ButtonTag>
  );
}

export default CustomButton01;
