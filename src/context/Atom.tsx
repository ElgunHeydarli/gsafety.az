import { atom } from "recoil";

export const SelectedLanguageState = atom<string>({
    key: 'selected_lang_key',
    default: 'en',
});

export const ProductsDropdownMenuState = atom<boolean>({
    key: 'products_dropdown_menu_state_k',
    default: false,
});