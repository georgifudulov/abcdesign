import "@/styles/GF.css";

export default function GF() {
  return (
    <a
      className="GF-link"
      href="https://www.georgifudulov.com"
      target="_blank"
      rel="noopener noreferrer"
    >
      <p>Уеб дизайн и разработка</p>
      <svg
        className="GF-logo"
        xmlns="http://www.w3.org/2000/svg"
        width="50"
        height="50"
        viewBox="0 0 3840 2160"
      >
        <rect width="3840" height="2160" rx="300" fill="#FFFFFF" />
        <text
          x="1100"
          y="1510"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="1080"
          fontWeight="bold"
          fill="#000000"
        >
          G
        </text>
        <text
          x="1794"
          y="1510"
          fontFamily="Arial, Helvetica, sans-serif"
          fontSize="1080"
          fontWeight="bold"
          fill="#1976d2"
        >
          F
        </text>
      </svg>
    </a>
  );
}
