import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

/**
 * Corporate logo for Consultoría Education Technology.
 * - Preserves the geometric interlocking open-book isotipo.
 * - Renders both "CONSULTORÍA" and "EDUCATION TECHNOLOGY" in pure #FFFFFF (dark mode)
 *   or pure #09090B (light mode) without blue subtitle text.
 */
export default function BrandLogo({
  theme = 'light',
  size = 'full',
  layoutId,
  transition,
  className = '',
}) {
  const isDark = theme === 'dark';
  const monoColor = isDark ? '#FFFFFF' : '#09090B';

  if (size === 'compact') {
    const Wrapper = layoutId ? motion.div : 'div';
    return (
      <Wrapper
        {...(layoutId ? { layoutId, transition } : {})}
        className={`inline-flex items-center justify-center ${className}`}
        aria-label={siteConfig.brandName}
      >
        <svg
          viewBox="0 0 120 110"
          className="h-8 w-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-hidden="true"
        >
          {/* Left geometric ribbons (electric blue + cyan) */}
          <path
            d="M12 24L56 46V98L12 76V24Z"
            stroke="#2563EB"
            strokeWidth="8"
            strokeLinejoin="miter"
          />
          <path
            d="M28 14L56 28V74L28 60V14Z"
            stroke="#06B6D4"
            strokeWidth="8"
            strokeLinejoin="miter"
          />
          {/* Right geometric ribbons (monochromatic: #FFFFFF in dark / #09090B in light) */}
          <path
            d="M108 24L64 46V98L108 76V24Z"
            stroke={monoColor}
            strokeWidth="8"
            strokeLinejoin="miter"
          />
          <path
            d="M92 14L64 28V74L92 60V14Z"
            stroke={monoColor}
            strokeWidth="8"
            strokeLinejoin="miter"
          />
        </svg>
      </Wrapper>
    );
  }

  const Wrapper = layoutId ? motion.div : 'div';

  return (
    <Wrapper
      {...(layoutId ? { layoutId, transition } : {})}
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-label={siteConfig.brandName}
    >
      {/* Geometric Isotipo */}
      <svg
        viewBox="0 0 120 110"
        className={size === 'footer' ? 'h-12 w-auto sm:h-14' : 'h-24 w-auto sm:h-28 md:h-32'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-hidden="true"
      >
        {/* Left geometric ribbons (electric blue + cyan) */}
        <path
          d="M12 24L56 46V98L12 76V24Z"
          stroke="#2563EB"
          strokeWidth="8"
          strokeLinejoin="miter"
        />
        <path
          d="M28 14L56 28V74L28 60V14Z"
          stroke="#06B6D4"
          strokeWidth="8"
          strokeLinejoin="miter"
        />
        {/* Right geometric ribbons (monochromatic: #FFFFFF in dark / #09090B in light) */}
        <path
          d="M108 24L64 46V98L108 76V24Z"
          stroke={monoColor}
          strokeWidth="8"
          strokeLinejoin="miter"
        />
        <path
          d="M92 14L64 28V74L92 60V14Z"
          stroke={monoColor}
          strokeWidth="8"
          strokeLinejoin="miter"
        />
      </svg>

      {/* Monochromatic Wordmark — #FFFFFF in Dark Mode, #09090B in Light Mode */}
      <div className="mt-3 flex flex-col items-center text-center leading-none">
        <span
          className={`font-display font-bold tracking-[0.22em] ${
            size === 'footer' ? 'text-sm sm:text-base' : 'text-lg sm:text-2xl md:text-[1.65rem]'
          } ${isDark ? 'text-white' : 'text-[#09090B]'}`}
        >
          CONSULTORÍA
        </span>
        <span
          className={`mt-1.5 font-medium tracking-[0.26em] ${
            size === 'footer' ? 'text-[9px] sm:text-[10px]' : 'text-[10px] sm:text-xs md:text-[13px]'
          } ${isDark ? 'text-white' : 'text-[#09090B]'}`}
        >
          EDUCATION TECHNOLOGY
        </span>
      </div>
    </Wrapper>
  );
}
