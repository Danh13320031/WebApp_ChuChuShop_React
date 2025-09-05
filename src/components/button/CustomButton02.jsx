import { Button } from "@mui/material";
import { styled } from "@mui/material/styles";
import PropTypes from "prop-types";

const ButtonTag = styled(Button)(({ theme }) => ({
  background: theme.palette.button02.bg,
  color: theme.palette.button02.text,
  "&:hover": {
    background: theme.palette.button02.bgHover,
  },
  borderRadius: "50px",
  padding: "5px 10px",
  textTransform: "capitalize",
}));

CustomButton02.propTypes = {
  text: PropTypes.string,
  width: PropTypes.string,
  startIcon: PropTypes.element,
  classButton: PropTypes.string,
};

function CustomButton02(props) {
  const { text = "", width = "", startIcon = null, classButton = "" } = props;

  return (
    <ButtonTag
      className={`custom-button-02 ${classButton}`}
      startIcon={startIcon}
      sx={{ width: { width } }}
    >
      {text}
    </ButtonTag>
  );
}

export default CustomButton02;
