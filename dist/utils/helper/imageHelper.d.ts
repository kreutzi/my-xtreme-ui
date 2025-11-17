import { Area } from 'react-easy-crop';
import { TEditedImageType } from '../../components/layout/ImageEditor/types';
export declare const readImageSrc: (src: string) => Promise<string>;
export declare const readImageFile: (file: Blob) => Promise<string>;
export declare const createImage: (url: string) => Promise<HTMLImageElement>;
export declare const getRadianAngle: (degreeValue: number) => number;
export declare const getImageSize: (imageSrc: string) => Promise<{
    width: number;
    height: number;
}>;
export declare const getCroppedImg: (imageSrc: string | undefined, pixelCrop: Area | undefined, rotation?: number) => Promise<TEditedImageType | null>;
//# sourceMappingURL=imageHelper.d.ts.map