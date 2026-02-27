import useSelectedPhotoStore from "@/store/photo-store";
import { MATERIALS, type FrameType } from "@/types/frame";
import { Group, Image, Rect } from "react-konva";
import useImage from "use-image";

const PhotoFrame = ({ frame }: { frame: FrameType }) => {
    const config = MATERIALS[frame.frameStyle];
    const selectedPhoto = useSelectedPhotoStore((state) => state.selectedPhoto);

    const [photoImg] = useImage(selectedPhoto?.imageSrc || "");

    const [frameTexture] = useImage(config.fillPatternImageURL);

    return (
        <Group
            x={frame.x}
            y={frame.y}
            draggable
        // onDragEnd={(e) => {
        //     // We'll update the store here later!
        // }}
        >
            {/* This Rect is the Frame itself */}
            <Rect
                width={frame.width}
                height={frame.height}
                fill={config.fill}
                stroke={config.stroke}
                strokeWidth={config.strokeWidth}
                shadowBlur={config.shadowBlur}
            />

            {/* The actual photo goes inside the frame */}
            {/* ... photo logic ... */}
            {selectedPhoto ? (
                <Image
                    image={photoImg}
                    x={10}
                    y={10}
                    width={frame.width - 20}
                    height={frame.height - 20}
                    fillPatternImage={frameTexture}
                    fillPatternRepeat={config.fillPatternRepeat}
                />
            ) : (
                <Rect
                    x={10}
                    y={10}
                    width={frame.width - 20}
                    height={frame.height - 20}
                    fill="#ccc"
                />
            )}
        </Group>
    );
};


export default PhotoFrame