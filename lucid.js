import { Lucid } from "https://unpkg.com/lucid-cardano@0.10.11/web/mod.js";

const lucid = new Lucid();
console.log("selectionné");
document
  .getElementById("connectBtn")
  .addEventListener("click", async function () {
    if (!window.cardano || !window.cardano.lace) {
      alert("Nami Wallet non détecté !");
      return;
    }
    // Active le wallet
    const api = await window.cardano.lace.enable();

    // Connecte Lucid à la wallet CIP-30
    lucid.selectWallet(api);

    console.log("Wallet connecté:", api);
    const address = await lucid.wallet.address();
    console.log("addresse", address);
  });
