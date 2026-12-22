import { Box, Button, Container, IconButton, ListItemIcon, Menu, MenuItem, Stack, } from "@mui/material";
import { Link, NavLink } from "react-router-dom";
import Basket from "./Basket";
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import React from "react";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { Logout } from "@mui/icons-material";

interface HomeNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (isOpen: boolean) => void;
  setLoginOpen: (isOpen: boolean) => void;
  handleLogoutClick: (e: React.MouseEvent<HTMLElement>) => void;
  anchorEl: HTMLElement | null;
  handleCloseLogout: () => void;
  handleLogoutRequest: () => void;

}

export  default function HomeNavbar(props: HomeNavbarProps) {
    const {
       cartItems, onAdd, onRemove, onDelete, onDeleteAll, setSignupOpen, setLoginOpen, handleLogoutClick, anchorEl, handleCloseLogout, handleLogoutRequest
       } = props;
    const {authMember} = useGlobals();
    const { t } = useTranslation();

    /** HANDLERS */

  return (
    <div className="home-navbar">
      <Container className="navbar-container" >
        <Stack className="menu">
          <Box>
            <NavLink to="/">
            <span className="brand-logo"><img src="/icons/favicon.svg" alt="" />Paradise</span>
            </NavLink>
          </Box>
          <Stack className="links">
              <Box className={"hover-line"}>
                <NavLink exact to="/" activeClassName={"underline"}>
                {t("nav.home")}
                </NavLink>
              </Box>  
              <Box className={"hover-line"}>
                <NavLink to="/products" activeClassName={"underline"}>
                {t("nav.products")}
                </NavLink>
              </Box>  
              {authMember ? (
                  <Box className={"hover-line"}>
                <NavLink to="/orders" activeClassName={"underline"}>
                {t("nav.orders")}
                </NavLink>
                  </Box>  
              ) : null}

              {authMember ? (
                  <Box className={"hover-line"}>
                <NavLink to="/member-page" activeClassName={"underline"}>
                {t("nav.myPage")}
                </NavLink>
                  </Box>  
              ) : null}
              <Box className={"hover-line"}>
               <NavLink to="/help" activeClassName={"underline"}>
               {t("nav.help")}
               </NavLink>
              </Box> 
              <Basket 
              cartItems={cartItems}
              onAdd={onAdd}
              onRemove={onRemove} 
              onDelete={onDelete}
              onDeleteAll={onDeleteAll}
            />
              <LanguageSwitcher />

              {!authMember ? (
                <Box>
                    <Button
                     variant="contained" 
                     className="login-button"
                     onClick={() => setLoginOpen(true)}
                    >
                        {t("nav.logIn")}
                    </Button>
                </Box>
              ) : (
                <IconButton
                  aria-label={t("nav.accountMenu")}
                  aria-haspopup="true"
                  onClick={handleLogoutClick}
                  sx={{ p: 0 }}
                >
                  <img
                    className="user-avatar"
                    alt=""
                    src={
                      authMember.memberImage
                        ? `${serverApi}/${authMember.memberImage}`
                        : "/icons/default-user.svg"
                    }
                  />
                </IconButton>
                )}

                <Menu
                anchorEl={anchorEl}
	id="account-menu"
  open={Boolean(anchorEl)}
  onClose={handleCloseLogout}
  onClick={handleCloseLogout}
	PaperProps={{
		elevation: 0,
		sx: {
			overflow: 'visible',
			filter: 'drop-shadow(0px 2px 8px rgba(0,0,0,0.32))',
			mt: 1.5,
			'& .MuiAvatar-root': {
				width: 32,
				height: 32,
				ml: -0.5,
				mr: 1,
			},
			'&:before': {
				content: '""',
				display: 'block',
				position: 'absolute',
				top: 0,
				right: 14,
				width: 10,
				height: 10,
				bgcolor: 'background.paper',
				transform: 'translateY(-50%) rotate(45deg)',
				zIndex: 0,
			},
		},
	}}
	transformOrigin={{ horizontal: 'right', vertical: 'top' }}
	anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
>
	<MenuItem onClick={handleLogoutRequest}>
		<ListItemIcon>
			<Logout fontSize="small" color="primary" />
		</ListItemIcon>
		{t("nav.logOut")}
	</MenuItem>
</Menu>

          </Stack>
        </Stack>
        <Stack className={"header-frame"}>
          <Stack className={"detail"}>
            <Box className={"head-main-txt"}>
              {t("hero.title")}
            </Box>
            <Box className={"well-txt"}>
              {t("hero.subtitle")}
            </Box>
            <Box className={"signup"}>
              <Button variant={"contained"} component={Link} to="/products">
                {t("hero.shopFlowers")}
              </Button>
              {!authMember ? (
                <Button variant={"outlined"} onClick={() => setSignupOpen(true)}>
                  {t("nav.signUp")}
                </Button>
              ) : null}
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}