var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
import Buyable from "./Buyable";
var Cart = /** @class */ (function () {
    function Cart() {
        this.items = [];
    }
    Cart.prototype.add = function (item) {
        this.items.push(item);
    };
    Cart.prototype.getAll = function () {
        return __spreadArray([], this.items, true);
    };
    return Cart;
}());
export default Cart;
//# sourceMappingURL=Cart.js.map