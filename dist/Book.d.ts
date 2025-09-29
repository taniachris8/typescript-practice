import Buyable from "./Buyable";
export default class Book implements Buyable {
    readonly id: number;
    readonly name: string;
    readonly author: string;
    readonly price: number;
    readonly pages: number;
    constructor(id: number, name: string, author: string, price: number, pages: number);
}
//# sourceMappingURL=Book.d.ts.map