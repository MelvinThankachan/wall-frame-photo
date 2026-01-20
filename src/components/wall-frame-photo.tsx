import AnimatedThemeToggler from "@/components/ui/animated-theme-toggler";

const WallFramePhoto = () => {
  return (
    <div className="h-dvh w-full flex justify-center items-center gap-10 flex-col relative">
      <h1 className="text-5xl text-center">
        Welcome to Wall Frame Photo Visualizer!
      </h1>
      <img
        className="h-50 w-50"
        src="/framed-picture.svg"
        alt="framed-picture"
      />
      <div className="absolute top-4 left-4">
        <AnimatedThemeToggler />
      </div>
    </div>
  );
};

export default WallFramePhoto;
