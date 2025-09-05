import { IconButton } from "@mui/material";
import { styled } from "@mui/material/styles";
import PropTypes from "prop-types";

const IconButtonComp = styled(IconButton)(({ theme }) => ({
  background: theme.palette.primary.main,
  color: theme.palette.secondary.light,
  "&:hover": {
    background: theme.palette.primary.hover,
  },
}));

CustomIconButton01.propTypes = {
  icon: PropTypes.element,
  classButton: PropTypes.string,
  variant: PropTypes.string,
  borderRadiusButton: PropTypes.string,
};

function CustomIconButton01(props) {
  const {
    icon = null,
    classButton = "",
    variant = "",
    borderRadiusButton = "",
  } = props;

  return (
    <IconButtonComp
      aria-label="cart"
      variant={variant}
      className={`custom-icon-button-01 ${classButton}`}
      sx={{ borderRadius: `${borderRadiusButton}` }}
    >
      {icon}
    </IconButtonComp>
  );
}

export default CustomIconButton01;
