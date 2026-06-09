import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


const LANG_PATH: string = "/icons/_tech/_dev/_langs";

export const CODELANG_ICON: AppIconTemp = {
    key: "codelang",
    src: asset(`${LANG_PATH}/codelang/v3.4-codelang--3d-alt_dk_blue-x1-195br-256p.png`),
    alt: "codelang-icon",
    color: "#004480"
}

export const JAVASCRIPT_ICON: AppIconTemp = {
    key: "javascript",
    src: asset(`${LANG_PATH}/javascript/v3.4-javascript--3d-std-x1-195br-256p.png`),
    alt: "javascript-icon",
    color: "#E0CA00"
}
export const PHP_ICON: AppIconTemp = {
    key: "php",
    src: asset(`${LANG_PATH}/php/v3.4-php--3d-std-x1-195br-256p.png`),
    alt: "php-icon",
    color: "#9F57FF"
}
export const TYPESCRIPT_ICON: AppIconTemp = {
    key: "typescript",
    src: asset(`${LANG_PATH}/typescript/v3.4-typescript--3d-std-x1-195br-256p.png`),
    alt: "typescript-icon",
    color: "#006AFF"
}
export const CSS_ICON: AppIconTemp = {
    key: "css",
    src: asset(`${LANG_PATH}/css/v3.4-css--3d-std-x1-195br-256p.png`),
    alt: "css-icon",
    color: "#A72BFF"
}
export const HTML_ICON: AppIconTemp = {
    key: "html",
    src: asset(`${LANG_PATH}/html/v3.4-html_5--3d-std-x1-195br-256p.png`),
    alt: "html5-icon",
    color: "#FF4000"
}
export const JAVA_ICON: AppIconTemp = {
    key: "java",
    src: asset(`${LANG_PATH}/java/v3.4-java--3d-alt_lt-x1-195br-256p.png`),
    alt: "java-icon",
    color: "#E93323"
}
export const PWRSH_ICON: AppIconTemp = {
    key: "powershell",
    src: asset(`${LANG_PATH}/powershell/v3.4-powershell--3d-alt_lt-x1-195br-256p.png`),
    alt: "powershell-icon",
    color: "#4D7BD8"
}
export const PYTHON_ICON: AppIconTemp = {
    key: "python",
    src: asset(`${LANG_PATH}/python/v3.4-python--3d-std-x1-195br-256p.png`),
    alt: "python-icon",
    color: "#002B80",
    boostcontrast: true
}
export const RUST_ICON: AppIconTemp = {
    key: "rust",
    src: asset(`${LANG_PATH}/rust/v3.4.1-rust--3d-std-x1-195br-256p.png`),
    alt: "rust-icon",
    color: "#F98315"
}


export const CODELANG_ICONS: AppIconTemp[] = [
    CODELANG_ICON,
    JAVASCRIPT_ICON,
    PHP_ICON,
    TYPESCRIPT_ICON,
    CSS_ICON,
    HTML_ICON,
    JAVA_ICON,
    PWRSH_ICON,
    PYTHON_ICON,
    RUST_ICON
];