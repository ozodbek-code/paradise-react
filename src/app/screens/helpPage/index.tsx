import React from "react";
import { Box, Container, Stack, Tabs } from "@mui/material";
import Typography from "@mui/material/Typography";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import "../../../css/help.css";
import { faq } from "../../../lib/data/faq";
import { shopInfo } from "../../../lib/data/shop";
import { terms } from "../../../lib/data/terms";
import { DELIVERY_COST, FREE_DELIVERY_FROM } from "../../../lib/data/shop";
import { useTranslation } from "react-i18next";

export default function HelpPage() {
  const [value, setValue] = React.useState("1");
  const { t } = useTranslation();

  /** HANDLERS **/
  const handleChange = (e: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <div className={"help-page"}>
      <Container className={"help-container"}>
        <TabContext value={value}>
          <Box className={"help-menu"}>
            <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
              <Tabs
                value={value}
                onChange={handleChange}
                aria-label={t("help.tabsLabel")}
                className={"table_list"}
              >
                <Tab label={t("help.terms")} value={"1"} />
                <Tab label={t("help.faq")} value={"2"} />
                <Tab label={t("help.contact")} value={"3"} />
              </Tabs>
            </Box>
          </Box>
          <Stack>
            <Stack className={"help-main-content"}>
              <TabPanel value={"1"}>
                <Stack className={"rules-box"}>
                  <Box className={"rules-frame"}>
                    {terms.map((key) => {
                      return <p key={key}>{t(`terms.${key}`)}</p>;
                    })}
                  </Box>
                </Stack>
              </TabPanel>
              <TabPanel value={"2"}>
                <Stack className={"accordion-menu"}>
                  {faq.map((key) => {
                    return (
                      <Accordion key={key}>
                        <AccordionSummary
                          expandIcon={<ExpandMoreIcon />}
                          aria-controls="panel1a-content"
                          id="panel1a-header"
                        >
                          <Typography>{t(`faq.${key}.question`)}</Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography>
                            {t(`faq.${key}.answer`, { cost: DELIVERY_COST, freeFrom: FREE_DELIVERY_FROM })}
                          </Typography>
                        </AccordionDetails>
                      </Accordion>
                    );
                  })}
                </Stack>
              </TabPanel>
              <TabPanel value={"3"}>
                <Stack className={"contact-box"}>
                  <h2>{t("help.contactUs")}</h2>
                  <p>{shopInfo.address}</p>
                  <a href={`tel:${shopInfo.phone.replace(/\s/g, "")}`}>{shopInfo.phone}</a>
                  <a href={`mailto:${shopInfo.email}`}>{shopInfo.email}</a>
                </Stack>
              </TabPanel>
            </Stack>
          </Stack>
        </TabContext>
      </Container>
    </div>
  );
}
