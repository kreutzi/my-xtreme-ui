import { ReactNode } from 'react';
export type TSiderProps = {
    className?: string;
    children?: ReactNode;
    leftSider?: ReactNode;
    showMiniLeftSider?: boolean;
    rightSider?: ReactNode;
    showMiniRightSider?: boolean;
};
export declare enum ESiderModes {
    left = "left",
    right = "right",
    closed = "closed"
}
export type TSiderModes = keyof typeof ESiderModes;
export declare const defaultSiderMode = ESiderModes.closed;
//# sourceMappingURL=types.d.ts.map