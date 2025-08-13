import CryptoJS from "crypto-js";

export function encryptMessage(message, key, callback) {
  const encryptedMessage = CryptoJS.AES.encrypt(message, key).toString();
  callback(encryptedMessage);
}

export function encryptMessagePromise(message, key) {
  return new Promise((resolve, reject) => {
    setImmediate(() => {
      const encryptedMessage = CryptoJS.AES.encrypt(message, key).toString();
      if (encryptedMessage) {
        resolve(encryptedMessage);
      } else {
        reject(new Error("Failed to encrypt message"));
      }
    }, 2000);
  });
}

// const message = {
//   name: "Athkia",
//   password: "11223344",
// };

// const secretKey = "4kijeioda#6^82";

// encryptMessage(JSON.stringify(message), secretKey, (encryptedMessage) => {
//   console.log(encryptedMessage);
// });

// encryptMessagePromise(JSON.stringify(message), secretKey).then(
//   (encryptedMessage) => console.log(encryptedMessage)
// );
