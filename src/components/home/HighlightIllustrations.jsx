import { motion } from "framer-motion";

/**
 * First Illustration (Technologia 2.0):
 * Three interlocking puzzle pieces connected by a continuous electric-blue
 * single-line loop, with the center piece filled solid blue.
 */
export function TechnologiaPuzzleIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[520px] mx-auto select-none"
    >
      <svg
        viewBox="0 0 600 320"
        className="w-full h-auto block overflow-visible"
        role="img"
        aria-label="Interlocking blue puzzle pieces illustration for Technologia 2.0"
        fill="none"
      >
        {/* Left Puzzle Piece (Outline) + Entering Continuous Loop */}
        <motion.path
          d="M 12 162 C 38 156, 56 178, 72 198 C 88 218, 128 228, 134 205 C 138 189, 108 184, 108 202 C 108 220, 146 218, 178 208 C 204 200, 212 222, 208 242 L 172 242 C 172 224, 134 224, 134 242 L 76 242 C 66 242, 62 236, 62 226 L 62 174 C 62 154, 92 154, 92 174 C 92 184, 62 184, 62 174 L 62 112 C 62 102, 68 96, 78 96 L 134 96 C 134 72, 172 72, 172 96 L 208 96 C 216 96, 222 102, 222 112 L 222 138"
          stroke="#60a5fa"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.15, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Center Puzzle Piece (Solid Electric Blue Fill) */}
        <motion.path
          d="M 232 98 L 282 98 C 282 76, 318 76, 318 98 L 368 98 C 378 98, 384 104, 384 114 L 384 148 C 362 148, 362 188, 384 188 L 384 226 C 384 236, 378 242, 368 242 L 318 242 C 318 220, 282 220, 282 242 L 232 242 C 222 242, 216 236, 216 226 L 216 188 C 190 188, 190 148, 216 148 L 216 114 C 216 104, 222 98, 232 98 Z"
          fill="#3b82f6"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "300px 170px" }}
        />

        {/* Right Puzzle Piece (Outline) + Exiting Flowing Line */}
        <motion.path
          d="M 392 138 L 392 112 C 392 102, 398 96, 408 96 L 456 96 C 456 72, 494 72, 494 96 L 534 96 C 544 96, 550 102, 550 112 L 550 152 C 524 152, 524 188, 550 188 C 556 218, 570 250, 594 232"
          stroke="#60a5fa"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.15, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.0, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 392 204 L 392 226 C 392 236, 398 242, 408 242 L 456 242 C 456 220, 494 220, 494 242 L 534 242 C 544 242, 550 236, 550 226 L 550 202"
          stroke="#60a5fa"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.15, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </motion.div>
  );
}

/**
 * Second Illustration (Mother Foundation / Social Outreach):
 * Warm interlocking cupped hands cradling together in golden ochre, soft cream,
 * blush pink, and amber orange (faithful to the shared illustration).
 */
export function OutreachHandsIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-[400px] mx-auto select-none"
    >
      <svg
        viewBox="0 0 420 460"
        className="w-full h-auto block overflow-visible drop-shadow-[0_18px_32px_rgba(0,0,0,0.12)]"
        role="img"
        aria-label="Interlocking warm cupped hands illustration for Mother Foundation outreach"
        fill="none"
      >
        {/* Top Golden-Ochre Hand Arching Over */}
        <g stroke="#7b6b2b" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 96 146 C 84 128, 108 106, 134 92 C 176 68, 240 58, 294 84 C 336 104, 356 150, 352 198 C 350 220, 342 232, 330 236 C 322 216, 326 178, 304 150 C 280 120, 232 106, 184 114 C 152 120, 128 140, 108 148 Z"
            fill="#eab308"
          />
          {/* Top hand finger seams & nails */}
          <path d="M 106 130 C 138 112, 182 96, 224 94" />
          <path d="M 122 110 C 154 94, 198 82, 236 82" />
          <path d="M 224 78 C 242 78, 256 84, 256 94 C 242 98, 226 96, 220 88 Z" fill="#f3c63b" />
          <path d="M 118 122 C 130 116, 140 120, 140 128 C 128 134, 118 132, 118 122 Z" fill="#f3c63b" />
        </g>

        {/* Inner Left Cream Hand */}
        <g stroke="#857437" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 116 250 C 110 212, 116 152, 148 124 C 166 108, 192 100, 212 114 C 228 126, 236 152, 236 184 L 284 226 C 304 202, 314 176, 324 184 C 336 196, 326 248, 296 286 C 266 322, 194 334, 146 300 C 128 286, 120 270, 116 250 Z"
            fill="#f5f1d8"
          />
          <path d="M 140 144 C 136 176, 140 206, 148 228" />
          <path d="M 164 128 C 160 162, 162 194, 172 220" />
          <path d="M 188 126 C 186 156, 188 184, 196 208" />
        </g>

        {/* Inner Right Soft Blush-Pink Clasping Fingers */}
        <g stroke="#8c6d6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {/* Four interlocked fingers curving diagonally */}
          <path
            d="M 214 114 C 234 110, 252 126, 250 148 L 234 174 C 218 184, 202 174, 200 156 L 204 128 C 204 120, 208 116, 214 114 Z"
            fill="#e2c3c6"
          />
          <path
            d="M 244 134 C 262 132, 278 148, 274 168 L 254 198 C 238 206, 224 196, 224 178 L 230 148 C 232 140, 238 136, 244 134 Z"
            fill="#e2c3c6"
          />
          <path
            d="M 268 158 C 284 158, 298 174, 292 194 L 270 226 C 254 232, 240 220, 242 202 L 252 172 C 256 164, 262 160, 268 158 Z"
            fill="#e2c3c6"
          />
          <path
            d="M 284 188 C 298 190, 308 206, 300 224 L 280 250 C 266 254, 254 242, 258 226 L 268 200 C 272 192, 278 188, 284 188 Z"
            fill="#e2c3c6"
          />
          {/* Subtle fingernails */}
          <rect x="208" y="150" width="16" height="16" rx="5" fill="#ebd4d6" />
          <rect x="231" y="173" width="16" height="16" rx="5" fill="#ebd4d6" />
          <rect x="251" y="198" width="15" height="15" rx="5" fill="#ebd4d6" />
        </g>

        {/* Bottom Warm Amber-Orange Cradling Hand */}
        <g stroke="#7a5718" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M 86 240 C 86 222, 102 220, 108 236 L 122 292 C 134 252, 114 218, 120 202 C 126 190, 144 192, 150 212 L 164 268 C 174 274, 186 270, 184 252 C 182 232, 198 220, 224 228 C 256 238, 272 262, 264 282 C 254 300, 228 292, 206 294 C 242 308, 286 298, 308 262 C 324 234, 326 206, 342 204 C 354 202, 358 236, 350 278 C 338 342, 278 394, 208 394 C 136 394, 86 334, 86 240 Z"
            fill="#eca126"
          />
          {/* Finger creases & nails on cradling hand */}
          <path d="M 102 262 C 106 300, 122 332, 144 352" />
          <path d="M 122 288 C 128 320, 144 342, 166 356" />
          <path d="M 146 274 C 154 304, 170 326, 194 338" />
          <path d="M 224 232 C 238 236, 250 246, 246 258 C 232 258, 220 250, 218 240 Z" fill="#f5b84d" />
          <path d="M 124 204 C 132 202, 142 208, 142 218 C 132 222, 124 216, 124 204 Z" fill="#f5b84d" />
        </g>
      </svg>
    </motion.div>
  );
}
