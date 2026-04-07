fetch("https://subgraph-endpoints.superfluid.dev/polygon-amoy/protocol-v1", {
  "headers": {
    "content-type": "application/json",
  },
  "body": "{\\"query\\":\\"{ accounts(first: 5, orderBy: updatedAtBlockNumber, orderDirection: desc) { id accountTokenSnapshots { balanceUntilUpdatedAt token { symbol } } } }\\"}",
  "method": "POST"
}).then(r=>r.json()).then(o => console.log(JSON.stringify(o, null, 2))).catch(console.error);
