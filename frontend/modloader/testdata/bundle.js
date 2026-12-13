/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 179
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.cylcic = cylcic;
const b_1 = __webpack_require__(334);
const x = { a: 1 };
let l;
function cylcic() {
    for (let i = 0; i < globalThis['a']; i++) {
        if (globalThis['continue']) {
            (0, b_1.test)(x);
            console.log(x);
            console.log(l);
        }
    }
}


/***/ },

/***/ 334
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.harmony = exports.TestParent = void 0;
exports.test = test;
const a_1 = __webpack_require__(179);
const test_1 = __webpack_require__(346);
function test(asdfasdasd) {
    console.log('x');
    new test_1.Foo().bar();
    (0, a_1.cylcic)();
}
class TestParent {
    constructor() {
        this.msg = 'hi';
    }
    target() {
        console.log(this.msg);
    }
}
exports.TestParent = TestParent;
const harmony = () => 42;
exports.harmony = harmony;


/***/ },

/***/ 927
(__unused_webpack_module, exports, __webpack_require__) {


var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", ({ value: true }));
const b = __importStar(__webpack_require__(334));
const test_1 = __webpack_require__(346);
const x = { a: 1 };
let l;
class TestClient extends b.TestParent {
    constructor() {
        super();
        this.msg = 'hi2';
    }
    target() {
        console.log('test before super');
        super.target();
        console.log('test after super');
    }
}
function y() {
    l = 123;
    b.test(x);
    console.log(x);
    console.log(l);
    new TestClient().target();
    new test_1.Foo().bar();
}
y();
var PLAYER_CORE;
(function (PLAYER_CORE) {
    PLAYER_CORE[PLAYER_CORE["MOVE"] = 0] = "MOVE";
    PLAYER_CORE[PLAYER_CORE["DASH"] = 1] = "DASH";
    PLAYER_CORE[PLAYER_CORE["GUARD"] = 2] = "GUARD";
    PLAYER_CORE[PLAYER_CORE["MELEE"] = 3] = "MELEE";
    PLAYER_CORE[PLAYER_CORE["RANGE"] = 4] = "RANGE";
    PLAYER_CORE[PLAYER_CORE["CHARGE"] = 5] = "CHARGE";
    PLAYER_CORE[PLAYER_CORE["MONEY"] = 6] = "MONEY";
    PLAYER_CORE[PLAYER_CORE["MENU"] = 7] = "MENU";
    PLAYER_CORE[PLAYER_CORE["ELEMENT_NATURE"] = 8] = "ELEMENT_NATURE";
    PLAYER_CORE[PLAYER_CORE["ELEMENT_AETHER"] = 9] = "ELEMENT_AETHER";
    PLAYER_CORE[PLAYER_CORE["ELEMENT_FIRE"] = 10] = "ELEMENT_FIRE";
    PLAYER_CORE[PLAYER_CORE["ELEMENT_ICE"] = 11] = "ELEMENT_ICE";
    PLAYER_CORE[PLAYER_CORE["ELEMENT_CHANGE"] = 12] = "ELEMENT_CHANGE";
    PLAYER_CORE[PLAYER_CORE["EXP"] = 13] = "EXP";
    PLAYER_CORE[PLAYER_CORE["MODIFIER"] = 14] = "MODIFIER";
    PLAYER_CORE[PLAYER_CORE["ITEMS"] = 15] = "ITEMS";
})(PLAYER_CORE || (PLAYER_CORE = {}));
console.log(PLAYER_CORE);


/***/ },

/***/ 346
(__unused_webpack_module, exports, __webpack_require__) {


Object.defineProperty(exports, "__esModule", ({ value: true }));
exports.Foo = void 0;
const a_1 = __webpack_require__(179);
class Foo {
    bar() {
        console.log('asdf');
        (0, a_1.cylcic)();
    }
}
exports.Foo = Foo;


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	var __webpack_exports__ = __webpack_require__(927);
/******/ 	
/******/ })()
;