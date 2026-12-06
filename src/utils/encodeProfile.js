import {
  compressToEncodedURIComponent
} from "lz-string";
export function encodeProfile(profile) {
  // const json = JSON.stringify(profile);

  // // Convert JSON to UTF-8 safely
  // const encoded = encodeURIComponent(json);

  // // Base64 encode
  // const base64 = btoa(encoded);

  // // Make Base64 URL-safe
  // return base64
  //   .replace(/\+/g, "-")
  //   .replace(/\//g, "_")
  //   .replace(/=/g, "");
   const json = JSON.stringify(profile);
   return compressToEncodedURIComponent(json);
   
}
