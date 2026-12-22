import { useState } from "react";
import { Box, Container, Stack, Tab, Tabs } from "@mui/material";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import { Settings } from "./Settings";
import { Favorites } from "./Favorites";
import { useGlobals } from "../../hooks/useGlobals";
import { Redirect } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enam";
import "../../../css/userPage.css";

export default function UserPage() {
  const { authMember } = useGlobals();
  const { t } = useTranslation();
  const [tab, setTab] = useState<string>("details");

  if(!authMember) return <Redirect to="/" />;
  return (
    <div className={"user-page"}>
      <Container>
        <Stack className={"my-page-frame"}>
          <Stack className={"my-page-left"}>
            <TabContext value={tab}>
              <Box className={"user-tabs"}>
                <Tabs
                  value={tab}
                  onChange={(e, value: string) => setTab(value)}
                  aria-label={t("user.tabsLabel")}
                >
                  <Tab label={t("user.myDetails")} value={"details"} />
                  <Tab label={t("favorites.tab")} value={"favorites"} />
                </Tabs>
              </Box>
              <TabPanel value={"details"} className={"menu-content"}>
                <Settings />
              </TabPanel>
              <TabPanel value={"favorites"} className={"menu-content"}>
                <Favorites />
              </TabPanel>
            </TabContext>
          </Stack>

          <Stack className={"my-page-right"}>
            <Box className={"order-info-box"}>
              <Box
                display={"flex"}
                flexDirection={"column"}
                alignItems={"center"}
              >
                <div className={"order-user-img"}>
                  <img
                    src={
                      authMember?.memberImage
                       ? `${serverApi}/${authMember.memberImage}`
                       : "/icons/default-user.svg"}
                    className={"order-user-avatar"}
                    alt=""
                  />
                  <div className={"order-user-icon-box"}>
                    <img src={
                      authMember?.memberType === MemberType.SHOP 
                      ? "/icons/shop.svg"
                      : "/icons/user-badge.svg"
                      }
                      alt=""
                      />
                  </div>
                </div>
                <span className={"order-user-name"}>{authMember?.memberNick}</span>
                <span className={"order-user-prof"}>{t(`memberType.${authMember.memberType}`, { defaultValue: authMember.memberType })}</span>
                <span className={"order-user-prof"}>{authMember?.memberAddress ? authMember.memberAddress : t("user.noAddress")}</span>
              </Box>
              <p className={"user-desc"}>{
              authMember?.memberDesc 
              ? authMember.memberDesc 
              : t("user.noDescription")}
              </p>
              </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
