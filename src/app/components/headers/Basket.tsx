import React from "react";
import { Box, Button, Stack } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever"
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useHistory } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { CartItem } from "../../../lib/types/search";
import { Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { DELIVERY_COST, FREE_DELIVERY_FROM } from "../../../lib/data/shop";
import { useGlobals } from "../../hooks/useGlobals";
import { isAtStockLimit } from "../../../lib/product";
import CheckoutDialog from "./CheckoutDialog";

interface BasketProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
}

export default function Basket(props: BasketProps) {
 const { cartItems, onAdd, onRemove, onDelete, onDeleteAll } = props;
  const {authMember, setOrderBuilder} = useGlobals();
  const { t } = useTranslation();
  const history = useHistory();
  const itemsPrice: number = cartItems.reduce(
    (a: number, c: CartItem) => a + c.quantity*c.price,
     0
    );
    const shippingCost: number = itemsPrice < FREE_DELIVERY_FROM ? DELIVERY_COST : 0; 
    const totalPrice = (itemsPrice + shippingCost).toFixed(1);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [checkoutOpen, setCheckoutOpen] = React.useState<boolean>(false);

  /** HANDLERS **/
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(e.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  /** Order opens the checkout dialog; the order is sent from there */
  const proceedOrderHandler = () => {
    handleClose();
    if (!authMember) {
      sweetErrorHandling(new Error(Messages.error2)).then();
      return;
    }
    setCheckoutOpen(true);
  };

  const orderPlacedHandler = () => {
    onDeleteAll();
    // Refresh Via Context
    setOrderBuilder(new Date());
    history.push("/orders");
  };

  return (
    <Box className={"hover-line"}>
      <IconButton
        aria-label={t("basket.open")}
        id="basic-button"
        aria-controls={open ? "basic-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
      >
        <Badge badgeContent={cartItems.length} color="secondary">
          <img src={"/icons/shopping-cart.svg"} alt="" />
        </Badge>
      </IconButton>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        // onClick={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: "visible",
            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
            mt: 1.5,
            "& .MuiAvatar-root": {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            "&:before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: "background.paper",
              transform: "translateY(-50%) rotate(45deg)",
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <Stack className={"basket-frame"}>
          <Box className={"all-check-box"}>
            {cartItems.length === 0 ? ( 
              <div>{t("basket.empty")}</div> 
            ) : (
              <Stack flexDirection={"row"}>
                 <div>{t("basket.title")}</div>
                 <IconButton size="small" aria-label={t("basket.emptyAll")} onClick={() => onDeleteAll()}>
                   <DeleteForeverIcon color={"primary"} />
                 </IconButton>
                 </Stack>
                 )}
            
          </Box>

          <Box className={"orders-main-wrapper"}>
            <Box className={"orders-wrapper"}>
             {cartItems.map((item: CartItem) => {
              const imagePath = `${serverApi}/${item.image}`
              return (
                 <Box className={"basket-info-box"} key={item._id}>
                <div className={"cancel-btn"}>
                  <IconButton size="small" aria-label={t("basket.removeItem", { name: item.name })} onClick={() => onDelete(item)}>
                    <CancelIcon color={"primary"} fontSize="small" />
                  </IconButton>
                </div>
                <img src={imagePath} className={"product-img"} alt="" />
                <span className={"product-name"}>{item.name}</span>
                <p className={"product-price"}>${item.price} x {item.quantity} </p>
                <Box sx={{ minWidth: 120 }}>
                  <div className="col-2">
                    <button 
                     onClick={() => onRemove(item)}
                      className="remove"
                      aria-label={t("basket.removeOne")}>
                      -
                      </button>{" "}
                    <button
                     onClick={() => onAdd(item)}
                      className="add"
                      disabled={isAtStockLimit(item)}
                      aria-label={t("basket.addOne")}>
                        +
                        </button>
                  </div>
                </Box>
              </Box>
              );
             })}

             
            </Box>
          </Box>
          {cartItems.length !== 0 ? (<Box className={"basket-order"}>
            <span
               className={"price"}>
                {t("basket.total", { amount: totalPrice })}
                <small>{shippingCost ? t("basket.deliveryIncluded", { amount: shippingCost }) : t("basket.freeDelivery")}</small>
               </span>
            <Button 
            onClick={proceedOrderHandler} 
            startIcon={<ShoppingCartIcon />} 
            variant={"contained"}>
              {t("basket.order")}
            </Button>
          </Box>
         ) : (
          ""
          )}
          
        </Stack>
      </Menu>
      <CheckoutDialog
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        cartItems={cartItems}
        shippingCost={shippingCost}
        totalPrice={totalPrice}
        onPlaced={orderPlacedHandler}
      />
    </Box>
  );
}
