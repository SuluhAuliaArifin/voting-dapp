// 1️⃣ Jalankan Hardhat console dulu
// npx hardhat console --network localhost

const hre = require("hardhat");

async function main() {
  // Ambil akun default (0 = deployer)
  const [owner, voter1, voter2] = await hre.ethers.getSigners();

  // Hubungkan ke kontrak Voting yang sudah deploy
  const votingAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // ganti dengan hasil deploy
  const Voting = await hre.ethers.getContractFactory("Voting");
  const voting = await Voting.attach(votingAddress);

  // ✅ Menambah kandidat (hanya owner bisa)
  await voting.addProposal("Alice");
  await voting.addProposal("Bob");
  await voting.addProposal("Charlie");
  console.log("✅ Kandidat ditambahkan");

  // ✅ Voting dari akun lain
  await voting.connect(voter1).vote(0); // voter1 vote untuk Alice
  await voting.connect(voter2).vote(1); // voter2 vote untuk Bob
  console.log("✅ Voting selesai");

  // ✅ Cek hasil voting
  const proposals = await voting.getProposals();
  proposals.forEach((p, i) => {
    console.log(`${i}: ${p.description} => ${p.voteCount.toString()} vote(s)`);
  });
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
