export function BlockGradient() {
  return (
    <div
      className="block-gradient-animate flex h-2 w-full max-w-md overflow-hidden rounded-[var(--radius-soft)]"
      aria-hidden
    >
      <div className="h-full flex-1 bg-gemini-green" />
      <div className="h-full flex-1 bg-gemini-yellow" />
      <div className="h-full flex-1 bg-gemini-red" />
      <div className="h-full flex-1 bg-gemini-blue" />
      <div className="h-full flex-1 bg-gemini-blue-light" />
      <div className="h-full flex-1 bg-gemini-blue-dark" />
    </div>
  );
}
