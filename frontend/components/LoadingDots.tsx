export default function LoadingDots() {
  return (
    <div className="flex gap-1 text-xl font-bold">

      <span className="animate-bounce">
        .
      </span>

      <span
        className="
        animate-bounce
        [animation-delay:0.15s]
        "
      >
        .
      </span>

      <span
        className="
        animate-bounce
        [animation-delay:0.3s]
        "
      >
        .
      </span>

    </div>
  );
}