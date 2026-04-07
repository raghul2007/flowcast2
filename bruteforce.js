const { getAddress } = require('viem');
const prefix = "0x42bb40bF79730451B11f6De1CbA222F17b87Afd";
const chars = '0123456789abcdefABCDEF';
for (const c of chars) {
  try {
    const addr = prefix + c;
    if (addr === getAddress(addr)) {
       console.log("MATCH:", addr);
    }
  } catch(e) {}
}
