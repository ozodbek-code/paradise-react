import { Box, Container, Stack } from "@mui/material";
import { Settings } from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import { Redirect } from "react-router-dom";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enam";
import "../../../css/userPage.css";

export default function UserPage() {
  const { authMember } = useGlobals();

  if(!authMember) return <Redirect to="/" />;
  return (
    <div className={"user-page"}>
      <Container>
        <Stack className={"my-page-frame"}>
          <Stack className={"my-page-left"}>
            <Box display={"flex"} flexDirection={"column"}>
              <Box className={"menu-name"}>My details</Box>
              <Box className={"menu-content"}>
                <Settings />
              </Box>
            </Box>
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
                <span className={"order-user-prof"}>{authMember?.memberType}</span>
                <span className={"order-user-prof"}>{authMember?.memberAddress ? authMember.memberAddress : "No address"}</span>
              </Box>
              <p className={"user-desc"}>{
              authMember?.memberDesc 
              ? authMember.memberDesc 
              : "Nothing about you yet"}
              </p>
              </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
