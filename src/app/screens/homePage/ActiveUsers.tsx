import { Box, Container, Stack } from "@mui/material";
import { createSelector } from "@reduxjs/toolkit";
import { retrieveTopUsers } from "./selector";
import { useSelector } from "react-redux";
import { serverApi } from "../../../lib/config";
import { Member } from "../../../lib/types/member";

/** REDUX SLICE & SELECTOR */
const topUsersRetriever = createSelector(retrieveTopUsers, (topUsers) => ({
  topUsers,
}));

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);

  return (
    <div className="active-users-frame">
      <Container>
        <Stack className="main">
          <Box className="category-title">Our best customers</Box>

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
                    {member.memberPoints}{" "}
                    {member.memberPoints === 1 ? "point" : "points"}
                  </span>
                </Stack>
              ))
            ) : (
              <Box className="no-data">
                Nobody has points yet. Your first order earns one.
              </Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
