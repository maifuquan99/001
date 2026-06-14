export function Toast({ message }: { message: string }) {
  if (!message) {
    return null;
  }

  return (
    <div aria-live="polite" className="fixed bottom-6 left-1/2 z-50 w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 rounded-lg bg-ink px-6 py-4 text-center text-lg font-bold text-white shadow-soft">
      {message}
    </div>
  );
}
