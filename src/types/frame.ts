type MaterialType = {
    fill: string;
    stroke: string;
    strokeWidth: number;
    shadowBlur: number;
    fillPatternImageURL: string;
    fillPatternRepeat: string;
}           

const MATERIALS: Record<string, MaterialType> = {
    wooden: {
        fill: '#8B4513', // A starting placeholder
        stroke: '#5D2E0C',
        strokeWidth: 4,
        shadowBlur: 10,
        fillPatternImageURL: "",
        fillPatternRepeat: "no-repeat",
    },
    metal: {
        fill: '#B0C4DE',
        stroke: '#708090',
        strokeWidth: 2,
        shadowBlur: 5,
        fillPatternImageURL: "",
        fillPatternRepeat: "no-repeat",
    },
    minimal: {
        fill: '#FFFFFF',
        stroke: '#000000',
        strokeWidth: 1,
        shadowBlur: 0,
        fillPatternImageURL : "",
        fillPatternRepeat: "no-repeat",
    },
    golden: {
        fill: '#FFD700',
        stroke: '#DAA520',
        strokeWidth: 2,
        shadowBlur: 10,
        fillPatternImageURL: "",
        fillPatternRepeat: "no-repeat",
    },
    darkOak: {
        fill: '#8B4513',
        stroke: '#5D2E0C',
        strokeWidth: 0,
        shadowBlur: 10,
        fillPatternImageURL: "images/frames/dark-oak-texture.png",
        fillPatternRepeat: "repeat",
    }
}

type FrameStyle = keyof typeof MATERIALS;

type FrameType = {
    id: string;
    x: number;
    y: number;
    width: number;
    height: number;
    frameImgUrl: string;
    frameStyle: FrameStyle;
};


export type { FrameStyle, FrameType }
export { MATERIALS }