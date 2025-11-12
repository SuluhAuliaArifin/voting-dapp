import { ethers } from "ethers";

// Ganti sesuai hasil deploy Hardhat
const contractAddress = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80";
const contractABI = [
  // masukkan ABI Voting.sol di sini
];

let provider, signer, contract;
let account; // simpan alamat wallet

// -------------------- Connect Wallet --------------------
async function connectMetamask() {
  if (!window.ethereum) return alert("❌ Tidak ada wallet extension!");
  if (!window.ethereum.isMetaMask) return alert("❌ Metamask tidak aktif!");

  try {
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    account = accounts[0]; // simpan akun pertama

    provider = new ethers.BrowserProvider(window.ethereum);
    signer = await provider.getSigner();
    contract = new ethers.Contract(contractAddress, contractABI, signer);

    // tampilkan alamat wallet di halaman
    const shortAddress = account.slice(0, 6) + "..." + account.slice(-4);
    document.getElementById("walletAddress").textContent = `🟢 Terhubung: ${shortAddress}`;

    alert("✅ Metamask terhubung!");
    loadProposals();
  } catch (err) {
    alert("❌ Gagal connect: " + err.message);
  }
}

document.getElementById("connectMetamaskBtn").onclick = connectMetamask;

// -------------------- Add Proposal (Owner) --------------------
document.getElementById("addProposalBtn").onclick = async () => {
  const name = document.getElementById("proposalInput").value.trim();
  if (!name) return alert("Masukkan nama proposal!");
  if (!contract) return alert("Connect wallet dulu!");

  try {
    const tx = await contract.addProposal(name);
    await tx.wait();
    alert("✅ Proposal ditambahkan!");
    document.getElementById("proposalInput").value = "";
    loadProposals();
  } catch (err) {
    alert("❌ Gagal tambah proposal: " + err.message);
  }
};

// -------------------- Load Proposals --------------------
async function loadProposals() {
  if (!contract) return;
  const proposals = await contract.getProposals();
  const listDiv = document.getElementById("proposalList");
  listDiv.innerHTML = "";

  proposals.forEach((p, i) => {
    const div = document.createElement("div");
    div.className =
      "flex justify-between items-center p-4 bg-gray-50 rounded-lg shadow-sm";
    div.innerHTML = `
      <div>
        <p class="font-medium text-gray-800">${i + 1}. ${p.description}</p>
        <p class="text-sm text-gray-500">${p.voteCount.toString()} vote(s)</p>
      </div>
      <button class="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Vote</button>
    `;

    const btn = div.querySelector("button");
    btn.onclick = async () => {
      try {
        const tx = await contract.vote(i);
        await tx.wait();
        alert(`✅ Kamu vote untuk ${p.description}`);
        loadProposals();
      } catch (err) {
        alert("❌ Gagal vote: " + err.message);
      }
    };

    listDiv.appendChild(div);
  });
}
