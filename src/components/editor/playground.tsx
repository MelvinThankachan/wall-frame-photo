
import PhotoFrame from "@/components/editor/photo-frame";
import { cn } from "@/lib/utils";
import useSelectedWallStore from "@/store/wall-store";
import type { FrameType } from "@/types/frame";
import { useEffect, useRef, useState } from "react";
import { Stage, Layer, Rect, Circle, Image } from "react-konva";
import useImage from "use-image";


type PlayGroundProps = React.HTMLAttributes<HTMLDivElement>;


const VIRTUAL_CANVAS_WIDTH = 1920;
const VIRTUAL_CANVAS_HEIGHT = 1080;

const PlayGround = ({ className, ...props }: PlayGroundProps) => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedWall = useSelectedWallStore((state) => state.selectedWall);
  const frame: FrameType = {
    id: "1",
    x: 100,
    y: 100,
    width: 200,
    height: 250,
    frameImgUrl: "",
    frameStyle: "wooden"
  }


  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setDimensions({ width, height });
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Virtual canvas dimensions calculation
  const scale = Math.min(
    dimensions.width / VIRTUAL_CANVAS_WIDTH,
    dimensions.height / VIRTUAL_CANVAS_HEIGHT
  );
  const stageX = (dimensions.width - VIRTUAL_CANVAS_WIDTH * scale) / 2;
  const stageY = (dimensions.height - VIRTUAL_CANVAS_HEIGHT * scale) / 2;

  // Load wall image and its width height calculation
  const [wallImg] = useImage(selectedWall?.imageSrc || "");
  let wallImgWidth = VIRTUAL_CANVAS_WIDTH;
  let wallImgHeight = VIRTUAL_CANVAS_HEIGHT;
  let wallImgX = 0
  let wallImgY = 0
  if (wallImg) {
    const wallImgRatio = wallImg.width / wallImg.height;
    const virtualCanvasRatio = VIRTUAL_CANVAS_WIDTH / VIRTUAL_CANVAS_HEIGHT;
    if (wallImgRatio > virtualCanvasRatio) {
      wallImgWidth = VIRTUAL_CANVAS_WIDTH;
      wallImgHeight = VIRTUAL_CANVAS_WIDTH / wallImgRatio;
    } else {
      wallImgHeight = VIRTUAL_CANVAS_HEIGHT;
      wallImgWidth = VIRTUAL_CANVAS_HEIGHT * wallImgRatio;
    }
    wallImgX = (VIRTUAL_CANVAS_WIDTH - wallImgWidth) / 2;
    wallImgY = (VIRTUAL_CANVAS_HEIGHT - wallImgHeight) / 2;
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "w-full h-full",
        className,
      )}
      {...props}
    >
      <Stage
        width={dimensions.width}
        height={dimensions.height}
        x={stageX}
        y={stageY}
        scaleX={scale}
        scaleY={scale}
      >
        <Layer>
          {wallImg && (
            <Image
              image={wallImg}
              x={wallImgX}
              y={wallImgY}
              width={wallImgWidth}
              height={wallImgHeight}
            />
          )}
          {/* <Circle
            x={VIRTUAL_CANVAS_WIDTH / 2}
            y={VIRTUAL_CANVAS_HEIGHT / 2}
            radius={50}
            fill="blue"
            draggable
          /> */}
          <PhotoFrame frame={frame} />
        </Layer>
      </Stage>
    </div>
  );
};

export default PlayGround;
