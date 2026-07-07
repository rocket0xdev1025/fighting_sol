/**
 * Attack on Pumpfun — site config
 */
const AOP_CONFIG = {
  contractAddress: "GreEPdQkkg6ZuK62JyixfiiUqSHj4vMA7owJBfgbpump",

  symbol: "$AOP",
  name: "Attack on Pumpfun",
  xUrl: "https://x.com/blknoiz06/status/2074100341155434793",
  tgUrl: "https://t.me/AttackonPumpfun",

  shortBio: "Attack on Pumpfun | $ANSEM degen charging the walls 🐂🔥",

  fullDescription:
    "Attack on Pumpfun is the epic crypto rebellion inspired by Attack on Titan. Led by Ansem, the $ANSEM community has sighted the first target and is charging the walls of Pump.fun with bull power. Join the degen army as we break free, meme hard, and push $ANSEM to billions. First target in sight – the revolution starts now! Bulls unite under the banner of freedom on Solana. 🐂🀄️ Join the charge today!",
};

function getPumpSwapUrl() {
  const mint = AOP_CONFIG.contractAddress;
  if (!mint) return "https://swap.pump.fun/";
  const sol = "So11111111111111111111111111111111111111112";
  return `https://swap.pump.fun/?input=${sol}&output=${mint}`;
}

function getDexScreenerUrl() {
  const mint = AOP_CONFIG.contractAddress;
  if (!mint) return "https://dexscreener.com/solana";
  return `https://dexscreener.com/solana/${mint}`;
}

function getDexScreenerEmbedUrl() {
  const mint = AOP_CONFIG.contractAddress;
  if (!mint) return "";
  return `https://dexscreener.com/solana/${mint}?embed=1&theme=dark&trades=0&info=0`;
}
