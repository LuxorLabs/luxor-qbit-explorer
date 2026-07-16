"use strict";

const Decimal = require("decimal.js");

const COIN = 100000000n;
const INITIAL_SUBSIDY = 210n * COIN;
const STEP_NUMERATOR = 598n;
const STEP_DENOMINATOR = 625n;

const currencyUnits = [
	{
		type: "native",
		name: "QBT",
		multiplier: 1,
		default: true,
		values: ["", "qbt", "QBT"],
		decimalPlaces: 8
	},
	{
		type: "native",
		name: "mQBT",
		multiplier: 1000,
		values: ["mqbt"],
		decimalPlaces: 5
	},
	{
		type: "native",
		name: "µQBT",
		multiplier: 1000000,
		values: ["uqbt", "µqbt"],
		decimalPlaces: 2
	},
	{
		type: "native",
		name: "bits",
		multiplier: 100000000,
		values: ["bit", "bits"],
		decimalPlaces: 0
	}
];

function blockReward(blockHeight, chain) {
	const interval = chain === "regtest" ? 150 : 43200;
	const stepCount = Math.floor(blockHeight / interval);
	let subsidy = INITIAL_SUBSIDY;

	for (let step = 0; step < stepCount && subsidy > 0n; step++) {
		subsidy = subsidy * STEP_NUMERATOR / STEP_DENOMINATOR;
	}

	return new Decimal(subsidy.toString()).dividedBy(COIN.toString());
}

const logoUrl = "./img/logo/qbit.svg";

module.exports = {
	name: "Qbit",
	ticker: "QBT",
	// Qbit 1.0 is based on a recent Bitcoin Core RPC surface. This version is
	// used only by btc-rpc-explorer's feature gates, not as the Qbit release.
	rpcSemverOverride: "30.0.0",
	logoUrlsByNetwork: {
		main: logoUrl,
		test: logoUrl,
		testnet4: logoUrl,
		signet: logoUrl,
		regtest: logoUrl
	},
	coinIconUrlsByNetwork: {
		main: logoUrl,
		test: logoUrl,
		testnet4: logoUrl,
		signet: logoUrl,
		regtest: logoUrl
	},
	coinColorsByNetwork: {
		main: "#1ab453",
		test: "#1ab453",
		testnet4: "#1ab453",
		signet: "#1ab453",
		regtest: "#777777"
	},
	siteTitlesByNetwork: {
		main: "Qbit Explorer",
		test: "Qbit Testnet Explorer",
		testnet4: "Qbit Testnet4 Explorer",
		signet: "Qbit Signet Explorer",
		regtest: "Qbit Regtest Explorer"
	},
	demoSiteUrlsByNetwork: {},
	knownTransactionsByNetwork: {
		main: "584b62d357e3213ae27815d53b41efc869cc91fcf73d6a81dcab5e08508cb6f1"
	},
	miningPoolsConfigUrls: [],
	maxBlockWeight: 2000000,
	maxBlockSize: 2000000,
	minTxBytes: 166,
	minTxWeight: 166,
	difficultyAdjustmentBlockCount: 20160,
	maxSupplyByNetwork: {
		main: new Decimal(210000000),
		test: new Decimal(210000000),
		testnet4: new Decimal(210000000),
		signet: new Decimal(210000000),
		regtest: new Decimal(210000000)
	},
	targetBlockTimeSeconds: 60,
	targetBlockTimeMinutes: 1,
	subsidyAdjustmentName: "Subsidy Step-down",
	subsidyAdjustmentNamePlural: "Subsidy Step-downs",
	subsidyAdjustmentDescription: "Qbit subsidy step-downs occur every 43,200 blocks and reduce the block subsidy to 598/625 (95.68%) of the previous era.",
	currencyUnits,
	currencyUnitsByName: {
		QBT: currencyUnits[0],
		mQBT: currencyUnits[1],
		"µQBT": currencyUnits[2],
		bits: currencyUnits[3]
	},
	baseCurrencyUnit: currencyUnits[3],
	defaultCurrencyUnit: currencyUnits[0],
	feeSatoshiPerByteBucketMaxima: [1, 2, 3, 4, 5, 10, 25, 50, 100, 250],
	halvingBlockIntervalsByNetwork: {
		main: 43200,
		test: 43200,
		testnet4: 43200,
		signet: 43200,
		regtest: 150
	},
	terminalHalvingCountByNetwork: {
		main: 480,
		test: 480,
		testnet4: 480,
		signet: 480,
		regtest: 480
	},
	coinSupplyCheckpointsByNetwork: {
		main: [0, new Decimal(210)],
		test: [0, new Decimal(210)],
		testnet4: [0, new Decimal(210)],
		signet: [0, new Decimal(210)],
		regtest: [0, new Decimal(210)]
	},
	utxoSetCheckpointsByNetwork: {},
	genesisBlockHashesByNetwork: {
		main: "0000000000004d60aa5d46013991d0a0e2995d89ee98e53068ae196d763e79f2",
		test: "0000c20791706c6940a43d75db44d1ae9dadeb637cedfbaa5cf293435eeaab3c",
		testnet4: "000000000000796fe86bbc0bf1b66a07e4b4c0676f74b54cf7e5ce8b3f1a0090",
		signet: "0000000a5698c727f05cbdaeaff3e48b48ab187aeb03414e783ea81fed14d65c",
		regtest: "0ee96aa77c4b600850e349344fa21b107e805f5370ddc7a6189db12cf69acce6"
	},
	genesisCoinbaseTransactionIdsByNetwork: {
		main: "584b62d357e3213ae27815d53b41efc869cc91fcf73d6a81dcab5e08508cb6f1"
	},
	genesisCoinbaseTransactionsByNetwork: {
		main: {
			hex: "01000000010000000000000000000000000000000000000000000000000000000000000000ffffffff6404ffff001d08044c0000000000004c54476f6f676c653a205365637572696e67204543432043727970746f63757272656e6369657320616761696e7374205175616e74756d2056756c6e65726162696c6974696573203935383135373a33616261663835ffffffff010092b2e3040000002321000000000000000000000000000000000000000000000000000000000000000000ac00000000",
			txid: "584b62d357e3213ae27815d53b41efc869cc91fcf73d6a81dcab5e08508cb6f1",
			hash: "584b62d357e3213ae27815d53b41efc869cc91fcf73d6a81dcab5e08508cb6f1",
			version: 1,
			size: 195,
			vsize: 195,
			weight: 195,
			locktime: 0,
			vin: [{
				coinbase: "04ffff001d08044c0000000000004c54476f6f676c653a205365637572696e67204543432043727970746f63757272656e6369657320616761696e7374205175616e74756d2056756c6e65726162696c6974696573203935383135373a33616261663835",
				sequence: 4294967295
			}],
			vout: [{
				value: 210,
				n: 0,
				scriptPubKey: {
					asm: "000000000000000000000000000000000000000000000000000000000000000000 OP_CHECKSIG",
					hex: "21000000000000000000000000000000000000000000000000000000000000000000ac",
					type: "nonstandard"
				}
			}],
			blockhash: "0000000000004d60aa5d46013991d0a0e2995d89ee98e53068ae196d763e79f2",
			time: 1784131083,
			blocktime: 1784131083
		}
	},
	genesisBlockStatsByNetwork: {
		main: {
			avgfee: 0,
			avgfeerate: 0,
			avgtxsize: 0,
			blockhash: "0000000000004d60aa5d46013991d0a0e2995d89ee98e53068ae196d763e79f2",
			feerate_percentiles: [0, 0, 0, 0, 0],
			height: 0,
			ins: 0,
			maxfee: 0,
			maxfeerate: 0,
			maxtxsize: 0,
			medianfee: 0,
			mediantime: 1784131083,
			mediantxsize: 0,
			minfee: 0,
			minfeerate: 0,
			mintxsize: 0,
			outs: 1,
			subsidy: 21000000000,
			swtotal_size: 0,
			swtotal_weight: 0,
			swtxs: 0,
			time: 1784131083,
			total_out: 0,
			total_size: 0,
			total_weight: 0,
			totalfee: 0,
			txs: 1,
			utxo_increase: 1,
			utxo_size_inc: 85
		}
	},
	testData: { txDisplayTestList: {} },
	historicalData: [{
		type: "blockheight",
		date: "2026-07-15",
		chain: "main",
		blockHeight: 0,
		blockHash: "0000000000004d60aa5d46013991d0a0e2995d89ee98e53068ae196d763e79f2",
		summary: "Qbit Genesis Block",
		alertBodyHtml: "The first block in the Qbit blockchain.",
		referenceUrl: "https://github.com/LuxorLabs/qbit"
	}],
	blockRewardFunction: blockReward
};
