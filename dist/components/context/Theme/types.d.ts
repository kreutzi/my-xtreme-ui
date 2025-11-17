import { ReactNode } from 'react';
export type TThemeInitialType = {
    themeScheme: TThemeScheme;
    setThemeScheme: (scheme: TThemeScheme) => void;
    themeColor: TThemeColor;
    setThemeColor: (color: TThemeColor) => void;
};
export type TThemeProviderProps = {
    children?: ReactNode;
};
export declare enum EThemeScheme {
    light = "light",
    dark = "dark",
    system = "system"
}
export type TThemeScheme = keyof typeof EThemeScheme | undefined;
export declare const defaultScheme = EThemeScheme.system;
export declare enum EThemeColor {
    red = "red",
    pink = "pink",
    orange = "orange",
    green = "green",
    blue = "blue",
    violet = "violet"
}
export type TThemeColor = keyof typeof EThemeColor | undefined;
export declare const defaultColor = EThemeColor.violet;
//# sourceMappingURL=types.d.ts.map