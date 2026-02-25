
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { Stage, Layer, Rect, Circle } from "react-konva";

type PlayGroundProps = React.HTMLAttributes<HTMLDivElement>;


const VIRTUAL_WIDTH = 1920;
const VIRTUAL_HEIGHT = 1080;

const PlayGround = ({ className, ...props }: PlayGroundProps) => {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      setDimensions({ width, height });
    });
    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  const scale = Math.min(
    dimensions.width / VIRTUAL_WIDTH,
    dimensions.height / VIRTUAL_HEIGHT
  );

  const stageX = (dimensions.width - VIRTUAL_WIDTH * scale) / 2;
  const stageY = (dimensions.height - VIRTUAL_HEIGHT * scale) / 2;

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
      // className="bg-red-300"
      >
        <Layer>
          <Rect
            x={0}
            y={0}
            width={VIRTUAL_WIDTH}
            height={VIRTUAL_HEIGHT}
            stroke="gray"
            strokeWidth={2}
            fill={"#181818"}
          />
          <Circle
            x={VIRTUAL_WIDTH / 2}
            y={VIRTUAL_HEIGHT / 2}
            radius={50}
            fill="blue"
            draggable
          />
        </Layer>
      </Stage>
    </div>
  );
};

export default PlayGround;
