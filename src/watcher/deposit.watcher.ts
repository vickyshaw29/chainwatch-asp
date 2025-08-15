import { ethers } from "ethers";
import axios from "axios";

const RPC_URL = "wss://YOUR_RPC_URL"; 
const CONTRACT_ADDRESS = "0xYourContract";

// Only the event ABI is needed
const ABI = [
  "event Deposit(address indexed sender, uint256 amount)"
];

async function startWatcher() {
  const provider = new ethers.WebSocketProvider(RPC_URL);

  const contract = new ethers.Contract(
    CONTRACT_ADDRESS,
    ABI,
    provider
  );

  console.log("Watcher started...");

  contract.on("Deposit", async (sender, amount, event) => {
    console.log("Deposit detected:", sender, amount.toString());

    try {
      await axios.post("http://localhost:3000/events", {
        txHash: event.transactionHash,
        logIndex: event.logIndex,
        blockNumber: event.blockNumber,
        chainId: 1,
        eventType: "deposit",
        payload: {
          sender,
          amount: amount.toString()
        }
      });

      console.log("Event sent to ASP backend");
    } catch (err) {
      console.error("Failed to send event", err);
    }
  });
}

startWatcher();
