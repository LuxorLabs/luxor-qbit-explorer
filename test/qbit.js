"use strict";

const assert = require("assert");

process.env.BTCEXP_COIN = "QBT";

const coins = require("../app/coins.js");
const utils = require("../app/utils.js");
require("../app/currencies.js");

const qbit = coins.QBT;

assert(coins.coins.includes("QBT"));
assert.strictEqual(qbit.genesisBlockHashesByNetwork.main, "0000000000004d60aa5d46013991d0a0e2995d89ee98e53068ae196d763e79f2");
assert.strictEqual(qbit.blockRewardFunction(0, "main").toString(), "210");
assert.strictEqual(qbit.blockRewardFunction(43199, "main").toString(), "210");
assert.strictEqual(qbit.blockRewardFunction(43200, "main").toString(), "200.928");
assert.strictEqual(qbit.blockRewardFunction(150, "regtest").toString(), "200.928");
assert.strictEqual(qbit.blockRewardFunction(43200 * 480, "main").toString(), "0");
assert.strictEqual(qbit.currencyUnitsByName.bits.multiplier, 100000000);
assert.strictEqual(qbit.currencyUnitsByName["µQBT"].multiplier, 1000000);
assert.strictEqual(global.currencyTypes.btc.name, "QBT");
assert.strictEqual(global.currencyTypes.sat.name, "bits");
assert.strictEqual(utils.formatCurrencyAmount(210, "btc").currencyUnit, "QBT");

const p2mrAddress = "qb1z2dywzkum67x0r8kl3kx43wn3gnqrvs5ara8x9hws6x98xx4pe83s363m8e";
assert.deepStrictEqual(utils.getVoutAddresses({
	scriptPubKey: { address: p2mrAddress, type: "witness_v2_p2mr" }
}), [p2mrAddress]);
assert.strictEqual(utils.tryParseAddress(p2mrAddress).parsedAddress.prefix, "qb");

console.log("Qbit configuration tests passed");
process.exit(0);
