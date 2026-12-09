export default function Coracao({ className = "", size = 24 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M12 21s-7.2-4.6-9.7-9.2C.5 8.4 2.8 4.8 6.4 4.8c2 0 3.6 1 5.6 3.1 2-2.1 3.6-3.1 5.6-3.1 3.6 0 5.9 3.6 4.1 7C19.2 16.4 12 21 12 21z" />
    </svg>
  );
}
