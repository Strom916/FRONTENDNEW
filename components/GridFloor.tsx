
export default function GridFloor() {
  return (
    <div className="absolute bottom-0 left-0 w-full h-[400px] overflow-hidden pointer-events-none">

      {/* Perspective Grid */}
      <div
        className="
        absolute
        inset-0
        opacity-20
        bg-[linear-gradient(to_right,rgba(0,255,255,.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,255,255,.15)_1px,transparent_1px)]
        bg-[size:70px_70px]
        [transform:perspective(600px)_rotateX(80deg)]
        origin-bottom
        "
      />

     
      {/* Glow */}
      <div
        className="
        absolute
        bottom-[-100px]
        left-1/2
        -translate-x-1/2
        w-[1000px]
        h-[300px]
        bg-cyan-500/10
        blur-[120px]
        "
      />
    </div>
  );
}
