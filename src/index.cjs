'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	recognizeForeignerId: { path: "/rest/ocr_identi5", method: "POST" },
};

/** 외국인등록증 텍스트 추출 */
function recognizeForeignerId(input, options) {
	return request(OPS.recognizeForeignerId, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		recognizeForeignerId: bind(recognizeForeignerId),
	};
}

module.exports = recognizeForeignerId;
module.exports.default = recognizeForeignerId;
Object.assign(module.exports, { recognizeForeignerId, createClient, ApickError });
