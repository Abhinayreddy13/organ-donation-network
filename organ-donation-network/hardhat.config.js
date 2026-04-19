require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.28",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545",
      accounts: ["0xbed793b06845bd9c058b79d6dd2243cff127df8dc19b9cf9dc46851da919e5a0"]
    }
  }
};
