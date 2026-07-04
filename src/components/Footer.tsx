export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-neutral-950/40 py-6 mt-auto no-print">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-neutral-500 sm:px-6 lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} AI Learning Path Generator. Designed to accelerate your artificial intelligence engineering skills.
        </p>
      </div>
    </footer>
  );
}
