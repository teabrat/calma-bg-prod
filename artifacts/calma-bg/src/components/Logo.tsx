import { FC } from "react";
import logoSrc from "@assets/Calma_Logo_transparent.png";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const Logo: FC<LogoProps> = ({
  className = "",
  size = 40,
  showText = true,
}) => (
  <div className={`flex items-center gap-3 ${className}`}>
    <img
      src={logoSrc}
      alt="CALMA BG"
      width={size}
      height={size}
      style={{ width: size, height: size }}
      className="object-contain drop-shadow-[0_0_12px_rgba(0,201,177,0.35)]"
    />
    {showText && (
      <span className="text-xl font-bold tracking-wider text-white">
        CALMA <span className="text-[#00c9b1]">BG</span>
      </span>
    )}
  </div>
);
