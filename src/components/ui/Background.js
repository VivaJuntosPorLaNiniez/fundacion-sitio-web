export default function Background({ children }) {
  return (
    <div className="relative isolate w-full overflow-hidden">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1600 700"
        preserveAspectRatio="none"
      >
        <rect width="1600" height="700" fill="#2c439c" />
        <path
          d="M0 0h790c-150 120-20 190-190 300S240 300 0 450V0Z"
          fill="#ee2e2b"
        />
        <path
          d="M0 470c210-120 360 70 550-10s300 130 500 240H0V470Z"
          fill="#82c341"
        />
        <path
          d="M1600 0h-570c170 120 40 220 230 340s240-50 340 30V0Z"
          fill="#a3509e"
        />
        <path
          d="M1600 700V370c-160 70-180 210-350 140s-200 110-350 190h700Z"
          fill="#f9c74f"
        />
      </svg>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
