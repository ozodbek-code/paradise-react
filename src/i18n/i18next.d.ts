import "i18next";

declare module "i18next" {
  interface CustomTypeOptions {
    // matches returnNull: false in ./index.ts, so t() is typed as returning a string
    returnNull: false;
  }
}
