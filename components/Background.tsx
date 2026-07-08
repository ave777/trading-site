export default function Background() {
  return (
    <>
      <div className="fixed inset-0 -z-20 bg-[#050505]" />

      <div className="fixed top-[-200px] left-[-150px] h-[500px] w-[500px] rounded-full bg-yellow-500/10 blur-[180px] animate-pulse -z-10" />

      <div
        className="fixed bottom-[-150px] right-[-100px] h-[450px] w-[450px] rounded-full bg-yellow-400/10 blur-[180px] -z-10"
        style={{
          animation: "floating 8s ease-in-out infinite",
        }}
      />

      <div
        className="fixed top-1/2 left-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/5 blur-[150px] -z-10"
      />
    </>
  );
}