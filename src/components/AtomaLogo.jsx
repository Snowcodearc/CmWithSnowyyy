function AtomaLogo({ size = 'md' }) {
  const dimension = size === 'lg' ? 34 : 28;
  return (
    <div className={`atoma-logo-badge atoma-logo-badge--${size}`} aria-hidden="true">
      <svg viewBox="0 0 40 40" width={dimension} height={dimension} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M16.5 9.5L8.5 20L16.5 30.5"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M23.5 9.5L31.5 20L23.5 30.5"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
    </div>
  );
}

export default AtomaLogo;
