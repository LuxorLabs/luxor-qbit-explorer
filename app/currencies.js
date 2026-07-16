const config = require("./config.js");
const coins = require("./coins.js");

const coinConfig = coins[config.coin];

// Keep the internal "btc" and "sat" setting keys for compatibility with
// existing sessions, while deriving their display units from the active coin.
global.currencyTypes = {
	"btc": {
		id: "btc",
		type:"native",
		name:coinConfig.defaultCurrencyUnit.name,
		multiplier:coinConfig.defaultCurrencyUnit.multiplier,
		default:true,
		decimalPlaces:coinConfig.defaultCurrencyUnit.decimalPlaces
	},
	"sat": {
		id: "sat",
		type:"native",
		name:coinConfig.baseCurrencyUnit.name,
		multiplier:coinConfig.baseCurrencyUnit.multiplier,
		decimalPlaces:coinConfig.baseCurrencyUnit.decimalPlaces
	},
	"usd": {
		id: "usd",
		type:"exchanged",
		name:"USD",
		multiplier:"usd",
		decimalPlaces:2,
		symbol:"$"
	},
	"eur": {
		id: "eur",
		type:"exchanged",
		name:"EUR",
		multiplier:"eur",
		decimalPlaces:2,
		symbol:"€"
	},
	"gbp": {
		id: "gbp",
		type:"exchanged",
		name:"GBP",
		multiplier:"gbp",
		decimalPlaces:2,
		symbol:"£"
	},
};

coinConfig.currencyUnits.forEach(function(unit) {
	const aliases = [unit.name].concat(unit.values || []);
	aliases.filter(Boolean).forEach(function(alias) {
		global.currencyTypes[alias.toLowerCase()] = Object.assign({
			id: alias.toLowerCase()
		}, unit);
	});
});

global.currencySymbols = {
	"btc": coinConfig.ticker == "BTC" ? "₿" : coinConfig.ticker,
	"usd": "$",
	"eur": "€",
	"gbp": "£"
};
