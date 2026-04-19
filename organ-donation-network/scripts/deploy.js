const hre = require("hardhat");

async function main() {
  const OrganDonation = await hre.ethers.getContractFactory("OrganDonation");
  const contract = await OrganDonation.deploy();

  await contract.deployed();

  console.log("OrganDonation deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

