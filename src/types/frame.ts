export type FrameStyle = 'wooden' | 'metal' | 'minimal';

export type FrameType = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    frameImgUrl: string;
    frameStyle: FrameStyle;
};
