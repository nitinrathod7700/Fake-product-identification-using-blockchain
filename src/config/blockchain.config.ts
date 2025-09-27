import contractABI from "../../build/contracts/ProductVerification.json";
import Web3 from "web3";

const web3 = new Web3(
  new Web3.providers.HttpProvider(
    process.env.BLOCKCHAIN_RPC_URL || "http://127.0.0.1:7545"
  )
);

const getContract = async () => {
  const networkId = 5777;

  const deployedNetwork = contractABI.networks[networkId];
  if (!deployedNetwork) {
    throw new Error("Contract not deployed on this network");
  }

  const instance = new web3.eth.Contract(
    contractABI.abi,
    deployedNetwork.address
  );

  return instance;
};

export { getContract, web3 };
