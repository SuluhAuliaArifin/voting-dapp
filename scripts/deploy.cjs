const hre = require("hardhat");

async function main() {
  const Voting = await hre.ethers.getContractFactory("Voting");
  // Deploy tanpa argumen
  const voting = await Voting.deploy();
  await voting.waitForDeployment();

  console.log("✅ Voting deployed to:", voting.target);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
