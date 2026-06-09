import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const COMMERCE_PATH: string = "/icons/_commerce";

export const BAG_ICON: AppIconTemp = {
    key: "bag",
    src: asset(`${COMMERCE_PATH}/bag/bag.png`),
    alt: "bag-icon",
    color: "#000000"
};
export const CART_ICON: AppIconTemp = {
    key: "cart",
    src: asset(`${COMMERCE_PATH}/cart/cart.png`),
    alt: "cart-icon",
    color: "#000000"
};
export const GIFT_ICON: AppIconTemp = {
    key: "gift",
    src: asset(`${COMMERCE_PATH}/gift/gift.png`),
    alt: "gift-icon",
    color: "#000000"
};


export const COMMERCE_ICONS: AppIconTemp[] = [ 
    BAG_ICON,
    CART_ICON,
    GIFT_ICON
];