import CryptoJS from "crypto-js";

// Hex keys from your .env or inline
const KEY_HEX = "dc203d06303bbabff1da219d2889868a";
const IV_HEX = "7444abab4b147553b2fe4ecce6e7da8e";

/**
 * Decrypt an AES-128-CBC hex-encoded encrypted string
 * @param encryptedHex - Encrypted string (hex)
 * @returns Decrypted UTF-8 string
 */
export default function decryptLink(encryptedHex: string): string {
  try {
    const key = CryptoJS.enc.Hex.parse(KEY_HEX);
    const iv = CryptoJS.enc.Hex.parse(IV_HEX);
    const encryptedWords = CryptoJS.enc.Hex.parse(encryptedHex);

    // Construct the cipher params object
    const encrypted = CryptoJS.lib.CipherParams.create({
      ciphertext: encryptedWords,
    });

    // Perform decryption
    const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    return decrypted.toString(CryptoJS.enc.Utf8);
  } catch (error) {
    console.error("Decryption failed:", error);
    return "Invalid link";
  }
}
