import { Delete } from "@mui/icons-material";
import { IconButton, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Select from "@mui/material/Select";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import PropTypes from "prop-types";
import * as React from "react";
import InputFieldProductQuantity from "../../../components/form-field/input-field/InputFieldProductQuantity";

const CustomProductCartTableComp = styled(Box)({
  "& .MuiPaper-root.MuiPaper-elevation": {
    border: "none",
    background: "none",
  },
  "& .MuiTableContainer-root": {
    border: "none !important",
  },
  "& .MuiTable-root": {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    border: "none !important",
  },

  "& .MuiTableHead-root": {
    borderBottom: "1px solid #e5e5e5",
    background: "white",
    borderRadius: "8px",
    padding: "20px 0px",
    "& .MuiTableRow-root.MuiTableRow-head": {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "16px",
    },
    "& .MuiTableCell-root.MuiTableCell-head": {
      borderBottom: "none !important",
    },
    "& .MuiTableSortLabel-root": {
      width: "100%",
      textAlign: "left",
    },
  },
  "& .MuiTableBody-root": {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    background: "white",
    borderRadius: "8px",
    "& .MuiTableRow-root": {
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      gap: "16px",
      padding: "8px 0px",
      alignItems: "center",
      borderBottom: "1px solid #e5e5e5",
      "&:hover": {
        background: "white",
        borderRadius: "8px",
      },
      "& .MuiTableCell-root.MuiTableCell-body": {
        borderBottom: "none !important",
      },
    },
  },
});

function createData(id, image, name, prices, quantity, priceSum) {
  return {
    id,
    image,
    name,
    prices,
    quantity,
    priceSum,
  };
}

const rows = [
  createData(
    1,
    "/images/product/4.jpg",
    "Bánh Tráng Sate Tôm",
    45000,
    3.7,
    45000
  ),
  createData(
    2,
    "/images/product/4.jpg",
    "Bánh Tráng Sate Tỏi",
    45000,
    51,
    45000
  ),
  createData(
    3,
    "/images/product/4.jpg",
    "Cơm Cháy Chiên Nước Mắm",
    45000,
    24,
    45000
  ),
  createData(
    4,
    "/images/product/4.jpg",
    "Bánh Tráng Khô Gà",
    45000,
    24,
    45000
  ),
  createData(5, "/images/product/4.jpg", "Gingerbread", 356, 16.0, 49, 3.9),
  createData(6, "/images/product/4.jpg", "Xí muội mặn", 408, 3.2, 87, 6.5),
  createData(
    7,
    "/images/product/4.jpg",
    "Rong Biển Kẹp Hạt Dinh Dưỡng",
    45000,
    37,
    45000
  ),
  createData(
    8,
    "/images/product/4.jpg",
    "Rong Biển Cháy Tỏi Ớt",
    45000,
    94,
    45000
  ),
  createData(9, "", "Cơm Cháy Siêu Chà Bông", 518, 65, 45000),
  createData(10, "/images/product/4.jpg", "Sốt Muối Béo", 392, 98, 45000),
  createData(11, "", "Kho Quẹt Tôm Khô", 318, 81, 45000),
  createData(12, "/images/product/4.jpg", "Tôm cháy mắm kẹo", 45000, 9, 45000),
];

const headCells = [
  {
    id: "name",
    numeric: false,
    disablePadding: true,
    label: "Chọn tất cả (11 sản phẩm)",
  },
  {
    id: "prices",
    numeric: true,
    disablePadding: false,
    label: "Đơn giá",
  },
  {
    id: "quantity",
    numeric: true,
    disablePadding: false,
    label: "Số lượng",
  },
  {
    id: "priceSum",
    numeric: true,
    disablePadding: false,
    label: "Thành tiền",
  },
];

function EnhancedTableHead(props) {
  const { onSelectAllClick, numSelected, rowCount } = props;

  return (
    <TableHead sx={{ marginBottom: "20px" }}>
      <TableRow>
        <TableCell padding="checkbox">
          <Checkbox
            color="primary"
            indeterminate={numSelected > 0 && numSelected < rowCount}
            checked={rowCount > 0 && numSelected === rowCount}
            onChange={onSelectAllClick}
            inputProps={{
              "aria-label": "select all desserts",
            }}
          />
        </TableCell>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            align={headCell.numeric ? "right" : "left"}
            padding={headCell.disablePadding ? "none" : "normal"}
          >
            <TableSortLabel>{headCell.label}</TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  numSelected: PropTypes.number.isRequired,
  onRequestSort: PropTypes.func.isRequired,
  onSelectAllClick: PropTypes.func.isRequired,
  order: PropTypes.oneOf(["asc", "desc"]).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

export default function ProductCartTable() {
  const [selected, setSelected] = React.useState([]);

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = rows.map((n) => n.id);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, id) => {
    const selectedIndex = selected.indexOf(id);
    let newSelected = [];

    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selected, id);
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selected.slice(1));
    } else if (selectedIndex === selected.length - 1) {
      newSelected = newSelected.concat(selected.slice(0, -1));
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selected.slice(0, selectedIndex),
        selected.slice(selectedIndex + 1)
      );
    }
    setSelected(newSelected);
  };

  return (
    <CustomProductCartTableComp>
      <Box>
        <Paper>
          <TableContainer>
            <Table sx={{ minWidth: 750 }} aria-labelledby="tableTitle">
              <EnhancedTableHead
                numSelected={selected.length}
                onSelectAllClick={handleSelectAllClick}
                rowCount={rows.length}
                className="custom-table-head"
              />
              <TableBody>
                {rows.map((row, index) => {
                  const isItemSelected = selected.includes(row.id);
                  const labelId = `enhanced-table-checkbox-${index}`;

                  return (
                    <TableRow
                      hover
                      role="checkbox"
                      aria-checked={isItemSelected}
                      tabIndex={-1}
                      key={row.id}
                      selected={isItemSelected}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox
                          color="primary"
                          checked={isItemSelected}
                          inputProps={{
                            "aria-labelledby": labelId,
                          }}
                          onClick={(event) => handleClick(event, row.id)}
                        />
                      </TableCell>
                      <TableCell
                        component="th"
                        id={labelId}
                        scope="row"
                        padding="none"
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "20px",
                          width: "100%",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          className="cart-img"
                          sx={{
                            width: "100px",
                            height: "100px",
                            overflow: "hidden",
                            borderRadius: "8px",
                            aspectRatio: "1/1",
                          }}
                        >
                          <img src={row.image} alt="ddd" width={"100%"} fluid />
                        </Box>
                        <Box className="cart-name">
                          <Typography variant="body2" color="secondary.dark">
                            {row.name}
                          </Typography>
                          <FormControl sx={{ width: "100%" }} size="small">
                            <Select
                              labelId="demo-select-small-label"
                              id="demo-select-small"
                              sx={{
                                width: "100%",
                                borderRadius: "50px",
                                background: "#edf1f4",
                              }}
                            >
                              <MenuItem value="Hũ: 200Gr" selected={true}>
                                Hũ: 200Gr
                              </MenuItem>
                            </Select>
                          </FormControl>
                        </Box>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="title">{row.prices}đ</Typography>
                      </TableCell>
                      <TableCell align="right">
                        <InputFieldProductQuantity />
                      </TableCell>
                      <TableCell align="right">
                        {row.priceSum}
                        <IconButton sx={{ marginLeft: "10px" }}>
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box>
    </CustomProductCartTableComp>
  );
}
