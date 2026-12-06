import {
  decompressFromEncodedURIComponent
} from "lz-string";
export function decodeProfile(encoded) {
  try {
    // // Restore Base64 characters
    // const base64 = encoded
    //   .replace(/-/g, "+")
    //   .replace(/_/g, "/");

    // // // Restore padding
    // const padded = base64.padEnd(
    //   base64.length + ((4 - (base64.length % 4)) % 4),
    //   "="
    // );

    // // // Decode Base64
    // const decoded = atob(padded);

    // // Decode UTF-8 and convert to JSON
    // const json = decodeURIComponent(decoded);

  const json = decompressFromEncodedURIComponent(encoded);

  if (json === null) {
    throw new Error("Invalid or corrupted profile data");
  }

  return JSON.parse(json);

  } catch (error) {
    console.error("Invalid profile data:", error);
    return null;
  }
}