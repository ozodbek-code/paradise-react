import { Box, Container, Stack } from "@mui/material";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveTopUsers } from "./selector";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";

/** REDUX SLICE & SELECTOR */
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);
  const { t } = useTranslation();

  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title">{t("home.topUsersTitle")}</Box>

          <Stack className="cards-frame">
            {topUsers.length !== 0 ? (
              topUsers.map((member: Member) => (
                <Stack key={member._id} className="user-card">
                  <img
                    src={
                      member.memberImage
                        ? `${serverApi}/${member.memberImage}`
                        : "/icons/default-user.svg"
                    }
                    alt=""
                  />
                  <span className="member-nickname">{member.memberNick}</span>
                  <span className="member-points">
                    {t("home.points", { count: member.memberPoints })}
                  </span>
                </Stack>
              ))
            ) : (
              <Box className="no-data">
                {t("home.topUsersEmpty")}
              </Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
