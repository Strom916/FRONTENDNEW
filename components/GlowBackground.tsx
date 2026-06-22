export default function GlowBackground() {
  return (
    <>
      <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/20 blur-[150px] top-0 left-0" />

      <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-[150px] bottom-0 right-0" />
    </>
  );
}