import PlayGround from "@/components/editor/playground";

const EditorCanvas = () => {
  return (
    <div className="flex flex-1 flex-col gap-4 p-2">
      <div className="h-full w-full rounded-xl md:min-h-min border bg-muted/50  bg-[radial-gradient(#d4d4d4_1px,transparent_1px)] bg-size-[20px_20px] dark:bg-[radial-gradient(#404040_1px,transparent_1px)]">
        <PlayGround />
      </div>
    </div>
  );
};

export default EditorCanvas;
