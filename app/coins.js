"use strict";

const btc = require("./coins/btc.js");
const qbit = require("./coins/qbit.js");

module.exports = {
	"BTC": btc,
	"QBT": qbit,

	"coins":["BTC", "QBT"]
};
