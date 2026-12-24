// El mono de Moykey, redibujado en vector sobre su logo. Cada pieza se mueve sola.
// Colores por variables: --gorra --visera --logo --remera --remera2
let serie = 0;
// la pipa del pecho: la misma forma que la de la gorra
export const PIPA = '<path class="m-pipa" fill="var(--pipa,#0b0b0d)" transform="matrix(.275 0 0 .275 77 379)" d="M692 332C660 362 654 402 680 413C702 418 732 408 762 394L944 290L764 352C722 364 694 366 692 332Z"/>';
const ZAPA = `<path class="l" fill="#0b0b0d" d="M92 812Q92 806 100 805L160 803Q169 804 168 812L165 850Q185 862 196 850L211 846Q216 868 211 905Q219 935 218 978Q218 988 207 988L32 989Q21 988 21 976Q21 955 30 944Q44 918 72 893Q88 872 96 856Z"/>
<path fill="#f6f6f4" d="M97 814Q97 810 103 810L158 808Q164 809 163 815L160 846Q130 856 100 850Z"/><path fill="#111" d="M112 829Q122 834 138 818L126 822Q116 828 114 820Z"/>
<path fill="#fafafa" d="M35 940Q60 905 94 868Q116 860 142 872Q152 890 146 912Q132 934 104 940Z"/>
<path fill="#352f74" d="M26 944Q62 944 106 942Q136 936 150 908L160 878Q172 874 180 884L178 912L212 908L213 925Q180 930 160 944L118 962Q70 970 24 966Z"/>
<path fill="#fafafa" d="M184 868Q196 868 208 856Q210 880 206 900L186 904Q180 884 184 868Z"/>
<path fill="#e21a22" d="M150 916Q164 926 206 910Q188 930 162 938Q152 934 150 916Z"/>
<path fill="#fafafa" d="M60 968Q110 966 150 948L146 982L62 984Z"/><path fill="#e21a22" d="M26 966Q46 962 62 968L66 984L34 984Q25 982 26 966Z"/>
<path fill="#a9a5a6" d="M156 944Q180 932 213 926Q214 950 212 976Q212 982 204 982L150 982Z"/><rect x="164" y="957" width="33" height="11" rx="5.5" fill="#fff" stroke="#0b0b0d" stroke-width="3"/>
<g stroke="#0b0b0d" stroke-width="3.4" fill="#fff"><rect x="88" y="862" width="56" height="12" rx="6" transform="rotate(4 116 868)"/><rect x="76" y="877" width="58" height="12" rx="6" transform="rotate(3 105 883)"/><rect x="64" y="892" width="58" height="12" rx="6" transform="rotate(3 93 898)"/><rect x="54" y="907" width="54" height="12" rx="6" transform="rotate(3 81 913)"/></g>`;
// la espalda, para cuando se da vuelta: gorra de atrás y logo en la remera
const TALON = `<path class="l" fill="#0b0b0d" d="M-58 806H58L54 868Q76 926 74 978Q74 988 64 988H-64Q-74 988 -74 978Q-76 926 -54 868Z"/><path fill="#f6f6f4" d="M-50 813H50L46 866H-46Z"/><path fill="#fafafa" d="M-46 870H46Q62 910 64 946H-64Q-62 910 -46 870Z"/><path fill="#352f74" d="M-30 870H30Q44 912 46 946H-46Q-44 912 -30 870Z"/><path fill="#e21a22" d="M-15 880H15L18 918H-18Z"/><path fill="#fafafa" d="M-65 950H65L66 981H-66Z"/><path fill="#a9a5a6" d="M-34 950H34L36 981H-36Z"/><rect x="-18" y="959" width="36" height="11" rx="5.500" fill="#fff" stroke="#0b0b0d" stroke-width="3"/><path fill="none" stroke="#0b0b0d" stroke-width="3.600" d="M-12 813V846H12V813"/>`;
const OREJA = `<path class="L" fill="#7d6437" d="M236 566C160 480 24 520 -8 650C-36 800 50 930 184 938Q232 936 246 890Z"/><path fill="#5b4218" d="M214 610C150 550 70 580 50 680Q92 610 168 640Q204 700 214 800Z"/>`;
const ESPALDA = `<g class="m-espalda" style="display:none"><g transform="matrix(3.816 0 0 3.816 -504 -54)" stroke-linejoin="round" stroke-linecap="round">
<g transform="translate(196 0)">${TALON}</g><g transform="translate(350 0)">${TALON}</g>
<g transform="matrix(-1 0 0 1 536.600 0)"><path class="l" fill="#8a6d3b" d="M118 560Q118 600 130 614Q142 634 158 644L192 612L180 560Z"/><path class="l" fill="#8a6d3b" d="M368 636Q388 646 389 662Q386 684 374 694L360 680Z"/>
<path class="l" fill="#232326" d="M190 604Q160 630 153 652Q152 680 156 696Q139 716 139 742L141 768Q134 786 131 802Q146 842 168 850Q196 856 218 848Q240 806 249 772Q246 818 252 852Q278 860 300 850Q296 818 312 806Q346 802 376 806Q382 786 377 768L372 726Q382 708 372 692L366 660Z"/><path fill="none" stroke="#0b0b0d" stroke-width="4" d="M254 660Q250 720 249 772M176 690H226V722Q200 738 176 722ZM290 694H342V726Q316 742 290 726Z"/>
<path class="l" fill="var(--remera)" d="M326 402Q346 412 356 446Q372 474 378 502Q372 524 358 536L346 520Z"/>
<path class="l" fill="var(--remera)" d="M216 398Q186 400 170 408Q154 420 150 434Q124 474 106 504L89 535Q102 556 124 566Q146 574 172 571L187 560Q184 590 190 610Q226 642 266 651Q300 658 322 655Q348 670 364 679Q376 660 372 620Q368 560 356 500Q352 450 340 420Q328 402 302 397Q292 428 256 432Q222 424 216 398Z"/>
<path fill="var(--remera2)" d="M342 432Q354 480 357 520Q371 590 369 640Q370 664 362 672Q352 664 346 660Q362 630 354 560Q350 490 342 432ZM192 470Q198 510 214 522L200 524Q202 552 206 578Q188 560 188 530ZM98 536Q124 558 170 562L168 567Q124 566 98 536Z"/><path fill="none" stroke="#0b0b0d" stroke-width="3.600" d="M191 470Q184 520 187 560M193 478Q198 508 213 522"/></g>
<image href="comun/img/logo.svg" x="190" y="476" width="150" height="66" transform="rotate(-4 265 508)"/></g>
<g class="m-cuello" stroke-linejoin="round" stroke-linecap="round"><path class="L" fill="#7d6437" d="M352 1180L344 1470Q400 1560 520 1560Q640 1560 696 1470L688 1180Z"/><path fill="#4a3112" d="M358 1290Q520 1400 684 1290L686 1350Q520 1450 356 1350Z"/>
<path fill="var(--remera)" d="M330 1462Q520 1540 712 1462L730 1500Q700 1606 520 1616Q344 1606 312 1500Z"/><path class="L" fill="none" d="M322 1464Q520 1546 716 1464"/><path class="f" d="M318 1500Q520 1590 722 1500"/></g>
<g class="m-cabeza m-cab2" stroke-linejoin="round" stroke-linecap="round">${OREJA}<g transform="matrix(-1 0 0 1 1040 0)">${OREJA}</g><path fill="none" stroke="#0b0b0d" stroke-width="40" d="M868 930Q850 982 884 990Q910 986 914 962"/><path fill="none" stroke="#d9dade" stroke-width="17" d="M868 930Q850 982 884 990Q910 986 914 962"/>
<path class="L" fill="#7d6437" d="M196 600C196 330 340 170 520 170C700 170 844 330 844 600C862 860 806 1130 700 1250Q620 1324 520 1326Q420 1324 340 1250C234 1130 178 860 196 600Z"/>
<path fill="#4a3112" d="M214 640Q250 900 300 1010Q290 860 330 780Q350 940 420 1060Q420 930 470 860Q500 1010 520 1130Q540 1010 570 860Q620 930 620 1060Q690 940 710 780Q750 860 740 1010Q790 900 826 640Q520 740 214 640Z"/>
<g class="m-gorra"><path class="L" fill="var(--atras,var(--gorra))" d="M172 566C164 262 326 62 520 58C714 62 876 262 868 566Q700 640 520 642Q340 640 172 566Z"/><path fill="#000" opacity=".2" d="M868 566C876 262 714 62 520 58Q730 180 746 618Q810 600 868 566Z"/><path class="f" opacity=".75" d="M520 60V410M520 60Q316 190 296 612M520 60Q724 190 744 612"/>
<path class="L" fill="#4a3112" d="M388 632C384 480 450 414 520 414C590 414 656 480 652 632Q520 652 388 632Z"/><path class="L" fill="var(--visera)" d="M372 566Q520 598 668 566L670 632Q520 660 370 632Z"/><g fill="#fff" opacity=".8"><circle cx="440" cy="612" r="8"/><circle cx="480" cy="617" r="8"/><circle cx="520" cy="619" r="8"/><circle cx="560" cy="617" r="8"/><circle cx="600" cy="612" r="8"/></g><ellipse class="L" cx="520" cy="56" rx="44" ry="16" fill="var(--visera)"/></g></g></g>`;
// "lata": el brazo levantado con el aerosol en la mano. Recibe el dibujo de la lata, de 120 x 268
const dedo = y => `<rect class="L" x="1218" y="${y}" width="262" height="82" rx="40" fill="#7d6437"/><path class="f" d="M1262 ${y + 24}q-22 16 0 34"/>`;
const brazoLata = l => `<g class="m-spray" stroke-linejoin="round" stroke-linecap="round"><g class="m-ante"><path class="L" fill="#7d6437" d="M1010 1960Q1090 2200 1270 2204Q1420 2196 1440 2010L1452 1690L1240 1680L1232 1860Q1200 1880 1150 1800Z"/><path fill="#4a3112" d="M1040 2020Q1110 2190 1270 2194Q1412 2186 1430 2010L1442 1770L1400 1880L1384 1868L1376 1990Q1350 2100 1240 2100Q1130 2090 1060 1960Z"/><path class="f" d="M1300 1900l22 -44l4 46M1290 2030l30 -36l-4 42"/>
<path class="L" fill="#7d6437" d="M1226 1480Q1190 1600 1236 1716L1456 1726Q1510 1600 1470 1470Z"/><svg x="1216" y="1010" width="268" height="599" viewBox="0 0 120 268">${l}</svg>${[1410, 1486, 1562].map(dedo).join('')}<path class="L" fill="#7d6437" d="M1232 1690Q1180 1600 1196 1500Q1210 1440 1254 1452Q1290 1470 1278 1540Q1270 1600 1310 1660Z"/></g>
<path class="L" fill="var(--remera)" d="M800 1490Q950 1490 1060 1610Q1170 1730 1236 1880Q1180 2010 1044 2082Q930 2040 850 1900Q800 1700 800 1490Z"/><path fill="var(--remera2)" d="M812 1690Q830 1840 862 1894Q936 2026 1044 2070Q1110 2036 1160 1980Q1030 1990 940 1900Q860 1820 812 1690Z"/><path class="f" d="M1184 1850Q1130 1970 1008 2036M900 1640Q940 1730 1010 1770M980 1620Q1010 1670 1060 1700"/></g>`;
// "cuerpo": otro cuerpo para la misma cabeza (el del carrito, que va empujando)
export function monoSVG(op = {}) { const s = dibujo(op); if (!op.cuerpo) return s; const a = s.indexOf('<g class="m-cuerpo">'), b = s.indexOf('<g class="m-cuello"', a); return s.slice(0, a) + op.cuerpo + s.slice(b); }
function dibujo({ detras = '', delante = '', marco = '', busto = false, titulo = 'El mono de Moykey', vuelta = false, lata = '', piernas = '', brazo = '' } = {}) {
  const u = 'm' + ++serie;
  return `<svg class="mono-svg" viewBox="${marco ? marco : busto ? '-190 30 1480 2230' : '-450 30 1740 3710'}" role="img" aria-label="${titulo}">
<defs><clipPath id="${u}a"><path d="M525 682C556 622 590 606 752 590L770 660C760 708 700 726 640 723C590 721 550 712 525 682Z"/></clipPath><clipPath id="${u}b"><path d="M804 682C818 620 850 580 885 577C916 580 942 620 958 665C950 706 916 716 880 716C846 716 814 706 804 682Z"/></clipPath></defs>
${vuelta ? ESPALDA + '<g class="m-frente">' : ''}${detras}<g class="m-cuerpo"><g transform="matrix(3.816 0 0 3.816 -504 -54)" stroke-linejoin="round" stroke-linecap="round">
${busto || piernas ? '' : `<g class="m-pie m-izq">${ZAPA}</g><g class="m-pie m-der"><g transform="matrix(-1 0 0 1 461 0)">${ZAPA}</g></g>
<path class="l" fill="#8a6d3b" d="M368 636Q388 646 389 662Q386 684 374 694L360 680Z"/>
<path class="l" fill="#232326" d="M190 604Q160 630 153 652Q152 680 156 696Q139 716 139 742L141 768Q134 786 131 802Q146 842 168 850Q196 856 218 848Q240 806 249 772Q246 818 252 852Q278 860 300 850Q296 818 312 806Q346 802 376 806Q382 786 377 768L372 726Q382 708 372 692L366 660Z"/>
<path fill="#fff" d="M166 736Q152 762 144 786Q140 812 162 836Q186 834 222 812Q300 772 376 730Q318 752 262 768Q200 794 172 780Q160 766 166 736Z"/><path fill="none" stroke="#0b0b0d" stroke-width="4" d="M249 740L248 776L238 806M262 736L254 768"/>`}
<path class="l" fill="#7d6437" d="M118 560Q118 600 130 614Q142 634 158 644L192 612L180 560Z"/><path fill="#4a3112" d="M150 566Q168 590 190 604L180 560Z"/>${piernas ? `<g transform="matrix(.26205 0 0 .26205 132.075 14.151)">${piernas}</g>` : ''}${lata || piernas || brazo ? '' : `<path class="l" fill="var(--remera)" d="M326 402Q346 412 356 446Q372 474 378 502Q372 524 358 536L346 520Z"/>`}
<path class="l" fill="var(--remera)" d="M216 398Q186 400 170 408Q154 420 150 434Q124 474 106 504L89 535Q102 556 124 566Q146 574 172 571L187 560Q184 590 190 610Q226 642 266 651Q300 658 322 655Q348 670 364 679Q376 660 372 620Q368 560 356 500Q352 450 340 420Q328 402 302 397Q292 428 256 432Q222 424 216 398Z"/>
<path fill="var(--remera2)" d="M342 432Q354 480 357 520Q371 590 369 640Q370 664 362 672Q352 664 346 660Q362 630 354 560Q350 490 342 432ZM192 470Q198 510 214 522L200 524Q202 552 206 578Q188 560 188 530ZM98 536Q124 558 170 562L168 567Q124 566 98 536Z"/>
<path fill="none" stroke="#0b0b0d" stroke-width="3.6" d="M191 470Q184 520 187 560M193 478Q198 508 213 522M197 540Q198 560 205 576M213 408Q224 440 258 442Q296 438 308 404"/>
${PIPA}
</g></g>
${lata ? brazoLata(lata) : ''}${brazo}<g class="m-cuello" stroke-linejoin="round" stroke-linecap="round"><path class="L" fill="#7d6437" d="M450 1200Q376 1280 356 1370L338 1470Q400 1590 530 1586Q650 1576 686 1465L684 1300Z"/><path fill="#4a3112" d="M425 1240Q520 1330 684 1340L682 1385Q590 1400 520 1370Q460 1330 425 1240Z"/>
<path fill="none" stroke="#0b0b0d" stroke-width="9" d="M424 1200Q412 1330 505 1440M372 1360Q400 1470 470 1530M660 1420Q650 1480 600 1520"/><g fill="#0b0b0d"><path d="M372 1390q40 0 58 26q-40 4-58-26zM368 1420q10 40 0 60q-18-24 0-60zM400 1440q46-4 66 24q-44 6-66-24zM402 1460q10 34 6 54q-22-18-6-54zM440 1482q50-2 66 28q-46 2-66-28zM442 1498q14 20 8 44q-22-14-8-44zM612 1460q18-34 50-32q-8 36-50 32zM604 1494q-14-24-4-44q18 20 4 44zM630 1510q0-30 30-46q4 34-30 46z"/></g></g>
<g class="m-cabeza" stroke-linejoin="round" stroke-linecap="round">
<path class="L" fill="#7d6437" d="M372 620C330 300 540 170 690 170C890 170 1000 340 1006 610L960 900L520 1300L420 1330C350 1270 322 1190 326 1080C330 930 352 780 372 620Z"/>
<path fill="#4a3112" d="M440 600Q440 700 520 760L590 780Q500 850 412 872Q424 800 470 780Q400 720 398 610ZM334 1080Q360 1000 352 900Q380 1000 372 1120Q400 1180 428 1190Q440 1260 412 1300Q340 1240 334 1080Z"/>
<g class="m-oreja-d"><path class="L" fill="#5b4218" d="M995 562C1060 528 1152 540 1176 620C1202 740 1112 836 1004 892L985 750Z"/><path class="L" fill="#e2b5a6" d="M1002 588C1060 552 1122 580 1136 650C1142 734 1062 806 1006 852L990 740Z"/><path class="f" d="M1012 602Q1072 600 1086 668M1000 746L1022 772"/></g>
<path class="L" fill="#e2b5a6" d="M452 610L1002 555C1006 640 994 710 986 756L570 775C500 762 466 690 452 610Z"/>
<path fill="#c08f7e" d="M460 625L1000 565L998 600L880 590Q700 590 560 625Q520 650 510 690Q476 670 460 625Z"/>
<g class="m-ojo" clip-path="url(#${u}a)"><path fill="#fff6df" d="M500 560h290v180h-290z"/><g class="m-pupila"><circle cx="646" cy="676" r="46" fill="#4b2a10"/><circle cx="646" cy="676" r="27" fill="#0b0b0d"/><circle cx="660" cy="662" r="9" fill="#fff"/></g><g class="m-parpado"><path fill="#b9805c" stroke="#0b0b0d" stroke-width="13" d="M480 440L800 440L800 652Q650 664 480 676Z"/></g></g>
<g class="m-ojo" clip-path="url(#${u}b)"><path fill="#fff6df" d="M790 560h190v170h-190z"/><g class="m-pupila"><circle cx="884" cy="678" r="38" fill="#4b2a10"/><circle cx="884" cy="678" r="22" fill="#0b0b0d"/><circle cx="895" cy="667" r="7" fill="#fff"/></g><g class="m-parpado"><path fill="#b9805c" stroke="#0b0b0d" stroke-width="13" d="M780 440L990 440L990 664Q880 672 780 672Z"/></g></g>
<path class="f" d="M525 682C556 622 590 606 752 590L770 660C760 708 700 726 640 723C590 721 550 712 525 682ZM804 682C818 620 850 580 885 577C916 580 942 620 958 665C950 706 916 716 880 716C846 716 814 706 804 682Z"/>
<g class="m-hocico"><path class="L" fill="#e2b5a6" d="M577 802C586 828 600 838 616 844C490 884 412 976 414 1062C416 1130 440 1184 470 1240C540 1322 640 1346 730 1346C880 1340 1000 1272 1030 1132C1082 1112 1082 1080 1064 1038C1040 950 984 912 932 862C986 836 990 786 972 756C930 724 862 734 800 750C740 762 690 724 620 728C570 734 560 772 577 802Z"/>
<path fill="#cf9d8d" d="M1022 1140Q990 1280 730 1338Q560 1330 476 1236Q600 1300 760 1290Q940 1260 1022 1140ZM1056 1040Q1076 1090 1030 1122Q1030 1080 1004 1040Q980 960 930 880Q1030 950 1056 1040Z"/>
<path fill="#0b0b0d" d="M606 786C660 770 726 790 754 840C712 808 664 806 612 806ZM832 838C856 788 900 780 934 794L932 812C892 804 862 814 832 838Z"/><path class="f" d="M802 764C786 850 840 884 851 970L851 1030M822 1032Q850 1046 868 1036M552 908Q600 892 632 926M470 1166Q530 1160 592 1168M834 1214L810 1258M856 1220l-6 26"/><path stroke="#0b0b0d" stroke-width="15" fill="none" d="M734 1170Q830 1176 916 1166"/><g fill="#a77766"><circle cx="672" cy="885" r="9"/><circle cx="946" cy="936" r="9"/><circle cx="905" cy="900" r="5"/></g>
<path class="L" fill="#fff" d="M438 1066C470 1000 500 954 562 950C660 950 692 1012 762 1060C832 1102 920 1104 988 1094C952 1142 900 1152 840 1148C720 1152 600 1144 530 1126C490 1112 450 1092 438 1066Z"/><path fill="#c9705f" d="M486 996Q560 930 664 992Q600 978 562 990Q520 980 486 996Z"/><path fill="#dfe6ea" d="M540 1112Q700 1138 960 1110Q900 1146 840 1142Q700 1148 540 1120Z"/>
<path class="f" d="M474 1010C464 1060 500 1110 530 1122C556 1080 562 1040 556 988M566 988C570 1060 610 1096 642 1092C684 1082 700 1050 696 1012M660 1090L664 1142M700 1040C722 1076 750 1084 782 1074M836 1102L842 1146M452 1052Q470 1080 500 1090"/></g>
<g class="m-gorra"><path class="L" fill="var(--gorra)" d="M168 420C186 290 232 222 372 150C480 82 590 54 662 58C762 64 862 108 892 152C942 250 992 352 1016 476C800 460 560 490 380 548Z"/><path fill="#000" opacity=".2" d="M892 152C942 250 992 352 1016 476L926 468C934 330 912 240 892 152ZM168 420C186 290 232 222 372 150Q306 200 306 300L310 430Z"/><path class="f" d="M306 290Q298 206 372 150M662 58Q730 200 742 470" opacity=".75"/><ellipse class="L" cx="655" cy="55" rx="42" ry="15" fill="var(--visera)"/>
<path class="L" fill="var(--visera)" d="M380 546C600 474 900 460 1080 474L1262 494C1282 506 1240 522 1200 524C1000 526 900 542 780 572C640 602 500 612 386 602Z"/><path class="f" d="M392 562C500 586 600 582 700 560C850 506 1000 494 1210 504"/>
<g class="m-logo" fill="var(--logo)"><path d="M692 332C660 362 654 402 680 413C702 418 732 408 762 394L944 290L764 352C722 364 694 366 692 332Z"/><text class="m-nike" transform="translate(704 338) rotate(-5) skewX(-16)" font-family="Archivo,Arial Black,sans-serif" font-weight="800" font-size="100" textLength="168" lengthAdjust="spacingAndGlyphs">NIKE</text></g></g>
<g class="m-oreja-i"><path class="L" fill="#7d6437" d="M215 404C300 400 370 440 379 560C386 660 352 800 346 890C330 922 230 922 170 890C90 830 44 720 50 580C50 470 110 410 215 404Z"/><path fill="#4a3112" d="M100 520Q150 440 240 446Q320 460 345 560Q300 490 240 492Q150 500 118 590Z"/><path class="L" fill="#e2b5a6" d="M240 498C312 500 352 560 352 640C342 740 332 820 326 852C280 872 190 852 160 802C124 740 110 640 120 580C130 530 180 500 240 498Z"/><path fill="#b98474" d="M250 540C320 540 340 620 328 684C312 736 280 722 276 680C276 620 264 580 250 540Z"/><path class="f" d="M170 612Q188 534 255 536Q320 552 332 640M206 752Q240 710 292 722M284 734Q264 790 282 842"/><path fill="none" stroke="#0b0b0d" stroke-width="40" d="M166 896Q150 950 182 956Q206 952 212 930"/><path fill="none" stroke="#d9dade" stroke-width="17" d="M166 896Q150 950 182 956Q206 952 212 930"/></g>
</g>${vuelta ? '</g>' : ''}${delante}</svg>`;
}
const CALMA = matchMedia('(prefers-reduced-motion:reduce)').matches;
const vivos = new Set(); let mx = innerWidth / 2, my = innerHeight / 2, corre = 0;
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; prender(); }, { passive: true });
addEventListener('pointerdown', e => { mx = e.clientX; my = e.clientY; prender(); }, { passive: true });
// mientras la página se desliza los monos no se redibujan, que es lo más pesado; apenas frena, giran a mirar
let desliza = -1e9; addEventListener('scroll', () => { desliza = performance.now(); }, { passive: true });
function prender() { if (!corre && !CALMA) corre = requestAnimationFrame(cuadro); }
function cuadro() { // un solo bucle para todos; se apaga cuando nadie se mueve
  let sigue = false;
  if (performance.now() - desliza < 110) { corre = requestAnimationFrame(cuadro); return; }
  const L = [...vivos].filter(m => m.visible && !m.oculto); L.forEach(m => m.leer()); for (const m of L) sigue = m.paso() || sigue; // primero mide todos y después los mueve
  corre = sigue ? requestAnimationFrame(cuadro) : 0;
}
export function ponerMono(caja, op = {}) {
  caja.innerHTML = monoSVG(op);
  const q = s => [...caja.querySelectorAll(s)], fr = op.vuelta ? '.m-frente ' : '', [cab] = q(fr + '.m-cabeza'), [cab2] = q('.m-cab2'), pup = q('.m-pupila'), par = q('.m-parpado'), gorras = q('.m-gorra'), [gorra] = q(fr + '.m-gorra'), [hoc] = q('.m-hocico');
  const m = { visible: false, x: 0, y: 0, vx: 0, vy: 0, ojos: 0, giro: 0, mirar: null,
    leer() { m.r = caja.getBoundingClientRect(); },
    paso() {
      const r = m.r || caja.getBoundingClientRect(), [tx, ty] = m.mirar ? m.mirar() : m.fijo ? m.fijo() : [mx, my]; // fijo: mira un punto quieto; a diferencia de mirar, deja descansar el bucle
      const gx = Math.max(-1, Math.min(1, (tx - r.left - r.width * .55) / (innerWidth * .4))), gy = Math.max(-1, Math.min(1, (ty - r.top - r.height * (op.busto ? .32 : .18)) / (innerHeight * .45)));
      m.vx = (m.vx + (gx - m.x) * .06) * .78; m.vy = (m.vy + (gy - m.y) * .06) * .78; m.x += m.vx; m.y += m.vy;
      cab.style.transform = `translate(${m.x * 22}px,${m.y * 16}px) rotate(${m.x * 4.5 + m.y * 1.5}deg)`;
      if (cab2) cab2.style.transform = `translate(${m.x * 22}px,${m.y * 8}px) rotate(${m.x * 4}deg)`;
      hoc.style.transform = `translate(${m.x * 16 + m.giro * 90}px,${m.y * 12}px)`; gorra.style.translate = `${m.x * -5}px ${m.y * -5}px`;
      pup.forEach((p, i) => p.style.transform = `translate(${m.x * (i ? 30 : 58)}px,${m.y * 20}px)`);
      par.forEach(p => p.style.translate = `0 ${-14 - Math.max(0, -m.y) * 40 - m.ojos * 60}px`);
      return Math.abs(m.vx) + Math.abs(m.vy) + Math.abs(gx - m.x) + Math.abs(gy - m.y) > .004 || !!m.mirar;
    },
    despertar: prender,
    parpadear() { if (!CALMA) par.forEach(p => p.animate([{ transform: 'none' }, { transform: 'translateY(74px)', offset: .4 }, { transform: 'none' }], { duration: 190, easing: 'ease-in-out' })); },
    sorpresa() { m.ojos = 1; prender(); m.vx += .0001; clearTimeout(m.t); m.t = setTimeout(() => { m.ojos = 0; m.vx += .02; prender(); }, 900); },
    // la gorra vieja vuela y la nueva cae
    async vestir(g) {
      const c = caja.style, pinta = () => { c.setProperty('--gorra', g.d.frente || g.d.color); c.setProperty('--atras', g.d.color); c.setProperty('--visera', g.d.visera || g.d.color); c.setProperty('--logo', g.d.logo.color); caja.classList.toggle('swoosh', g.d.logo.nike !== 'futura'); };
      if (CALMA) return pinta();
      gorras.forEach(x => x.getAnimations().forEach(a => a.cancel())); const turno = m.turno = (m.turno || 0) + 1;
      await Promise.all(gorras.map(x => x.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(-260px,-520px) rotate(-48deg)', opacity: 0 }], { duration: 200, easing: 'cubic-bezier(.23,1,.32,1)' }).finished)).catch(() => {});
      if (turno !== m.turno) return; pinta(); m.sorpresa();
      for (const x of gorras) x.animate([{ transform: 'translateY(-620px) rotate(14deg)', opacity: 0 }, { opacity: 1, offset: .25 }, { transform: 'translateY(26px) rotate(-2deg)', offset: .62, easing: 'cubic-bezier(.23,1,.32,1)' }, { transform: 'none' }], { duration: 460, easing: 'cubic-bezier(.4,0,.8,.7)' });
      caja.querySelector('.m-cuerpo').animate([{ transform: 'none', offset: .5 }, { transform: 'scale(1.02,.975)', offset: .68 }, { transform: 'none' }], { duration: 520 });
    },
    saltar() { if (CALMA) return; m.sorpresa(); caja.firstChild.animate([{ transform: 'none' }, { transform: 'scale(1.05,.92)', offset: .2, easing: 'cubic-bezier(.23,1,.32,1)' }, { transform: 'translateY(-9%) scale(.98,1.03)', offset: .5, easing: 'cubic-bezier(.5,0,.8,.5)' }, { transform: 'scale(1.04,.95)', offset: .8 }, { transform: 'none' }], { duration: 620 }); },
    agitar() { const a = caja.querySelector('.m-ante'); if (a && !CALMA) a.animate([0, -7, 5, -7, 5, -3, 0].map(g => ({ transform: `rotate(${g}deg)` })), { duration: 460, easing: 'ease-in-out' }); },
    risa() { if (!CALMA) { m.sorpresa(); hoc.animate([0, -12, 6, -10, 5, -6, 0].map(y => ({ transform: hoc.style.transform + ` translateY(${y}px)` })), { duration: 520 }); } },
  };
  new IntersectionObserver(([e]) => { m.visible = e.isIntersecting; if (m.visible) prender(); }).observe(caja);
  setInterval(() => { if (m.visible && !m.oculto && !document.hidden) m.parpadear(); }, 3400 + serie * 700);
  vivos.add(m); m.paso(); prender(); return m;
}
