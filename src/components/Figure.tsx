// The leaping figure from the clinic's logo, redrawn as a vector so it stays sharp at any size.
export default function Figure({ className }: { className?: string }) {
  return (
    <svg viewBox="30 40 1090 1140" fill="currentColor" aria-hidden="true" className={className}>
      {/* Arms and torso */}
      <path d="M1095 62C985 245 800 435 695 474C655 488 634 462 640 420C646 360 680 295 722 222C630 350 530 520 502 640C500 662 540 668 575 655C760 560 960 330 1095 62Z" />
      {/* Head */}
      <path d="M820 165C765 245 705 345 662 428C660 442 672 444 684 436C745 395 800 340 835 268C800 310 765 345 735 362C718 366 716 350 724 330C745 280 785 220 820 165Z" />
      {/* Legs */}
      <path d="M590 662C430 715 190 930 50 1155C190 990 340 860 455 822C490 812 502 835 498 870C488 950 440 1030 390 1092C500 970 590 800 610 695C612 672 605 660 590 662Z" />
    </svg>
  )
}
