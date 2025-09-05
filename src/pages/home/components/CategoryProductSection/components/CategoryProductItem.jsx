import { ListItem, ListItemButton, ListItemText } from "@mui/material";
import PropTypes from "prop-types";

CategoryProductItem.propTypes = {
  title: PropTypes.string,
};

function CategoryProductItem(props) {
  const { title = "" } = props;

  return (
    <ListItem
      disablePadding
      className="product-sidebar-item"
      sx={{ padding: "4px 0px", borderRadius: "4px" }}
    >
      <ListItemButton
        sx={{
          borderRadius: "4px",
          padding: "8px 20px",
          margin: "0px",
          "&:hover": {
            backgroundColor: "#F8E069",
          },
        }}
      >
        <ListItemText primary={title} color="secondary.main" />
      </ListItemButton>
    </ListItem>
  );
}

export default CategoryProductItem;
