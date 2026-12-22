/** SweetAlertHandling **/
import Swal from "sweetalert2";
import i18n from "../i18n";
import { Messages } from "./config";

/** English messages sent by the backend, mapped to translation keys */
const BACKEND_ERRORS: Record<string, string> = {
  "Something went wrong": "backendErrors.somethingWrong",
  "No data found": "backendErrors.noData",
  "Create failed": "backendErrors.createFailed",
  "Updated failed": "backendErrors.updateFailed",
  "You are inserting already used nick or phone!": "backendErrors.usedNickOrPhone",
  "Token creation error!": "backendErrors.tokenError",
  "No member with that member!": "backendErrors.noMember",
  "You have been blocked, contact Shop!": "backendErrors.blocked",
  "Wrong password intered, please try again!": "backendErrors.wrongPassword",
  "You are not authenticated, Please login first": "backendErrors.notAuthenticated",
  "Delivery date must be between today and 30 days from today": "backendErrors.invalidDeliveryDate",
  "Gift message must be at most 150 characters": "backendErrors.giftMessageTooLong",
  "Not enough stock": "backendErrors.notEnoughStock",
};

/** The backend adds the product name as "Not enough stock: <name>" and in error.detail */
const NOT_ENOUGH_STOCK = "Not enough stock";

const MESSAGE_KEYS = new Set<string>(Object.values(Messages));

/** Translates our own message keys and known backend errors; other text is shown unchanged */
export const translateMessage = (message: string, detail?: string): string => {
  if (MESSAGE_KEYS.has(message)) return i18n.t(message);
  if (message.startsWith(`${NOT_ENOUGH_STOCK}: `)) {
    const name = detail || message.slice(NOT_ENOUGH_STOCK.length + 2);
    return i18n.t("backendErrors.notEnoughStockItem", { name });
  }
  const key = BACKEND_ERRORS[message];
  return key ? i18n.t(key) : message;
};

export const sweetErrorHandling = async (err: any) => {
  const error = err.response?.data ?? err;
  const message =
    typeof error?.message === "string" ? error.message : Messages.error1;
  await Swal.fire({
    icon: "error",
    text: translateMessage(
      message,
      typeof error?.detail === "string" ? error.detail : undefined
    ),
    showConfirmButton: false,
  });
};

export const sweetTopSuccessAlert = async (
  msg: string,
  duration: number = 2000
) => {
  await Swal.fire({
    position: "top-end",
    icon: "success",
    title: msg,
    showConfirmButton: false,
    timer: duration,
  });
};

export const sweetTopSmallSuccessAlert = async (
  msg: string,
  duration: number = 2000
) => {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: duration,
    timerProgressBar: true,
  });

  Toast.fire({
    icon: "success",
    title: msg,
  }).then();
};

export const sweetFailureProvider = (
  msg: string,
  show_button: boolean = false,
  forward_url: string = ""
) => {
  Swal.fire({
    icon: "error",
    title: translateMessage(msg),
    showConfirmButton: show_button,
    confirmButtonText: i18n.t("alerts.ok"),
  }).then(() => {
    if (forward_url !== "") {
      window.location.replace(forward_url);
    }
  });
};
