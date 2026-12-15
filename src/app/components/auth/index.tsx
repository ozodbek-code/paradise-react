import React, { useState } from "react";
import { Box, Button, Modal, Stack, TextField } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  /** HANDLERS **/

  const handleUsername = (e: T) => {
    setMemberNick(e.target.value);
  }
    const handlePhone = (e: T) => {
    setMemberPhone(e.target.value);
  }
    const handlePassword = (e: T) => {
    setMemberPassword(e.target.value);
  }
  const handlePasswordKeyDown = (e: T) => {
    if(e.key === "Enter" && signupOpen) {
      handleSignupRequest().then();
    } else if(e.key === "Enter" && loginOpen) {
      handleLoginRequest().then();
    }
  }
    const handleSignupRequest = async () => {
      try {
        const isFullfill =
         memberNick !== "" && memberPhone !== "" && memberPassword !== "";
        if(!isFullfill) throw new Error(Messages.error3);

        const signupInput: MemberInput = {
          memberNick: memberNick,
          memberPhone: memberPhone,
          memberPassword: memberPassword,
        };
        
        const member = new MemberService();
        const result = await member.signup(signupInput);

        setAuthMember(result);
        handleSignupClose();
      } catch(err) {
        console.log(err);
        handleSignupClose();
        sweetErrorHandling(err).then();
      };
    };

        const handleLoginRequest = async () => {
      try {
        const isFullfill =
         memberNick !== "" && memberPassword !== "";
        if(!isFullfill) throw new Error(Messages.error3);

        const loginInput: LoginInput = {
          memberNick: memberNick,
          memberPassword: memberPassword,
        };
        
        const member = new MemberService();
        const result = await member.login(loginInput);
       
        setAuthMember(result);
        handleLoginClose();
      } catch(err) {
        console.log(err);
        handleLoginClose();
        sweetErrorHandling(err).then();
      };
    };

  return (
    <Box>
      <Modal open={signupOpen} onClose={handleSignupClose} aria-labelledby="signup-title">
        <Stack className={"auth-modal"}>
          <img className={"auth-img"} src={"/img/auth.svg"} alt="" />
          <Stack className={"auth-form"}>
            <h2 id="signup-title">Sign up</h2>
            <TextField label="Username" autoComplete="username" onChange={handleUsername} />
            <TextField label="Phone number" type="tel" autoComplete="tel" onChange={handlePhone} />
            <TextField
              label="Password"
              type="password"
              autoComplete="new-password"
              onChange={handlePassword}
              onKeyDown={handlePasswordKeyDown}
            />
            <Button
              variant="contained"
              size="large"
              startIcon={<LoginIcon />}
              onClick={handleSignupRequest}
            >
              Sign up
            </Button>
          </Stack>
        </Stack>
      </Modal>

      <Modal open={loginOpen} onClose={handleLoginClose} aria-labelledby="login-title">
        <Stack className={"auth-modal"}>
          <img className={"auth-img"} src={"/img/auth.svg"} alt="" />
          <Stack className={"auth-form"}>
            <h2 id="login-title">Log in</h2>
            <TextField label="Username" autoComplete="username" onChange={handleUsername} />
            <TextField
              label="Password"
              type="password"
              autoComplete="current-password"
              onChange={handlePassword}
              onKeyDown={handlePasswordKeyDown}
            />
            <Button
              variant="contained"
              size="large"
              startIcon={<LoginIcon />}
              onClick={handleLoginRequest}
            >
              Log in
            </Button>
          </Stack>
        </Stack>
      </Modal>
    </Box>
  );
}
