/** Cartoon character on the footer card. The "wave" parts move together on hover. */
export function Mascot() {
  return (
    <svg viewBox="24 44 432 456" className="mascot" aria-hidden="true">
    <g stroke="#101617" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
    {/* hair behind the head */}
    <path fill="#4a2a1e" d="M112 176C84 214 74 262 90 300c-8 30 14 54 42 50h142c30 4 50-22 40-50 16-40 4-88-24-124z"/>
    {/* raised arm */}
    <g className="wave">
    <path fill="#ffc53d" d="M300 384c26-12 44-52 52-110l62 12c-2 92-32 160-92 192z"/>
    <path fill="#fff" d="M347 262l72 13-4 27-73-13z"/>
    </g>
    {/* jacket */}
    <path fill="#ffc53d" d="M36 510c-2-92 36-134 106-150h118c72 16 104 62 102 150z"/>
    <path fill="#fff" d="M150 350h102l-14 160h-76z"/>
    {/* neck */}
    <path fill="#d98f66" d="M168 316h64v44c-8 26-56 26-64 0z"/>
    {/* collar */}
    <path fill="#ff8a4c" d="M142 358l24-14 36 76-28 30c-22-26-32-56-32-92zM260 358l-26-14-32 76 26 30c22-26 32-56 32-92z"/>
    <path fill="none" d="M202 450v60M92 510c2-26 0-44-6-60M314 510c-2-22 0-40 6-56"/>
    {/* head */}
    <path fill="#f0ab82" d="M108 236c-18-6-28 8-24 26 4 20 18 30 32 26M292 236c18-6 28 8 24 26-4 20-18 30-32 26"/>
    <path fill="#f0ab82" d="M106 180h188v64c0 62-40 100-94 100s-94-38-94-100z"/>
    {/* cap */}
    <path fill="#2b8f96" d="M96 186C92 108 134 62 200 62s108 46 104 124c-66-20-142-20-208 0z"/>
    <path fill="none" strokeWidth="4" d="M200 64v18M142 172c0-40 8-72 28-98M258 172c0-40-8-72-28-98"/>
    <circle cx="200" cy="60" r="8" fill="#1d6d73"/>
    <path fill="#1d6d73" d="M82 192c62-34 174-34 236 0 12 8 6 22-8 20-70-16-150-16-220 0-14 2-20-12-8-20z"/>
    </g>
    {/* cap patch */}
    <circle cx="200" cy="124" r="32" fill="#fff" stroke="#101617" strokeWidth="6"/>
    <circle cx="200" cy="124" r="25" fill="none" stroke="#ff8a4c" strokeWidth="3" strokeDasharray="6 4"/>
    <path fill="#ff6f9a" d="M200 140c-24-15-17-31-7-29 4 0 6 3 7 6 1-3 3-6 7-6 10-2 17 14-7 29z"/>
    {/* face */}
    <g fill="none" stroke="#101617" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M140 226c8-8 22-8 30 0M230 226c8-8 22-8 30 0" stroke="#4a2a1e"/>
    <path d="M200 252c-8 12-6 20 4 20"/>
    <path fill="#fff" d="M162 288c24 8 54 8 78 0-4 26-20 38-39 38s-35-12-39-38z"/>
    </g>
    <path fill="#ff7b86" d="M178 317c12-10 34-10 46 0-6 6-14 9-23 9s-17-3-23-9z"/>
    <path fill="none" stroke="#101617" strokeWidth="6" strokeLinejoin="round" d="M162 288c24 8 54 8 78 0-4 26-20 38-39 38s-35-12-39-38z"/>
    <g fill="#101617"><ellipse cx="156" cy="250" rx="9" ry="12"/><ellipse cx="246" cy="250" rx="9" ry="12"/></g>
    <g fill="#fff"><circle cx="159" cy="245" r="3.5"/><circle cx="249" cy="245" r="3.5"/></g>
    <g fill="#ff8a7a" opacity=".55"><ellipse cx="132" cy="280" rx="14" ry="9"/><ellipse cx="270" cy="280" rx="14" ry="9"/></g>
    {/* patch held up */}
    <g className="wave">
    <circle cx="390" cy="150" r="60" fill="#5a4bd0" stroke="#101617" strokeWidth="7"/>
    <circle cx="390" cy="150" r="49" fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="9 6"/>
    <path fill="#ffd34d" stroke="#101617" strokeWidth="5" strokeLinejoin="round" d="M390 114l11 23 25 3-18 18 4 25-22-12-22 12 4-25-18-18 25-3z"/>
    {/* hand */}
    <g fill="#f0ab82" stroke="#101617" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round">
    <path d="M352 264c-10-26-6-46 6-58 14-8 50-4 64 8 10 14 8 38-2 62z"/>
    <path d="M362 214c-14-14-18-30-10-36 10-6 20 8 28 26 4 14-6 20-18 10z"/>
    <path fill="none" strokeWidth="5" d="M394 210v18M411 215l-2 16"/>
    </g>
    </g>
    {/* jacket patches */}
    <path fill="#8fdbe2" stroke="#101617" strokeWidth="5" d="M84 412h46v42H84z"/><path fill="none" stroke="#101617" strokeWidth="3" strokeDasharray="6 4" d="M91 419h32v28H91z"/>
    <path fill="#ff6f9a" stroke="#101617" strokeWidth="5" strokeLinejoin="round" d="M286 408l-22 34h16l-6 28 28-38h-17l9-24z"/>
    </svg>
  );
}
