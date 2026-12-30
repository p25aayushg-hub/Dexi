{
/* =========================================================
   1. BASIS
   ========================================================= */
const IC={"hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2\" /> <path d=\"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2\" /> <path d=\"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8\" /> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "battery-low": "<rect width=\"16\" height=\"10\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\" /> <line x1=\"22\" x2=\"22\" y1=\"11\" y2=\"13\" /> <line x1=\"6\" x2=\"6\" y1=\"11\" y2=\"13\" />", "flower-2": "<path d=\"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1\" /> <circle cx=\"12\" cy=\"8\" r=\"2\" /> <path d=\"M12 10v12\" /> <path d=\"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z\" /> <path d=\"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\" />", "list-checks": "<path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" /> <path d=\"M13 6h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 18h8\" />", "syringe": "<path d=\"m18 2 4 4\" /> <path d=\"m17 7 3-3\" /> <path d=\"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5\" /> <path d=\"m9 11 4 4\" /> <path d=\"m5 19-3 3\" /> <path d=\"m14 4 6 6\" />", "pill": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\" /> <path d=\"m8.5 8.5 7 7\" />", "stethoscope": "<path d=\"M11 2v2\" /> <path d=\"M5 2v2\" /> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\" /> <path d=\"M8 15a6 6 0 0 0 12 0v-3\" /> <circle cx=\"20\" cy=\"10\" r=\"2\" />", "scan": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\" /> <path d=\"M17 3h2a2 2 0 0 1 2 2v2\" /> <path d=\"M21 17v2a2 2 0 0 1-2 2h-2\" /> <path d=\"M7 21H5a2 2 0 0 1-2-2v-2\" />", "mountain": "<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\" />", "calendar-days": "<path d=\"M8 2v4\" /> <path d=\"M16 2v4\" /> <rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\" /> <path d=\"M3 10h18\" /> <path d=\"M8 14h.01\" /> <path d=\"M12 14h.01\" /> <path d=\"M16 14h.01\" /> <path d=\"M8 18h.01\" /> <path d=\"M12 18h.01\" /> <path d=\"M16 18h.01\" />", "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /> <path d=\"M12 11h4\" /> <path d=\"M12 16h4\" /> <path d=\"M8 11h.01\" /> <path d=\"M8 16h.01\" />", "user": "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\" /> <circle cx=\"12\" cy=\"7\" r=\"4\" />", "lock": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\" />", "lock-open": "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\" /> <path d=\"M7 11V7a5 5 0 0 1 9.9-1\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "moon": "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\" /> <path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\" /> <path d=\"M16 17h4\" /> <path d=\"M4 13h4\" />", "wind": "<path d=\"M12.8 19.6A2 2 0 1 0 14 16H2\" /> <path d=\"M17.5 8a2.5 2.5 0 1 1 2 4H2\" /> <path d=\"M9.8 4.4A2 2 0 1 1 11 8H2\" />", "sparkles": "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\" /> <path d=\"M20 3v4\" /> <path d=\"M22 5h-4\" /> <path d=\"M4 17v2\" /> <path d=\"M5 18H3\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\" />", "bell": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" />", "person-standing": "<circle cx=\"12\" cy=\"5\" r=\"1\" /> <path d=\"m9 20 3-6 3 6\" /> <path d=\"m6 8 6 2 6-2\" /> <path d=\"M12 10v4\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "brain": "<path d=\"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z\" /> <path d=\"M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z\" /> <path d=\"M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4\" /> <path d=\"M17.599 6.5a3 3 0 0 0 .399-1.375\" /> <path d=\"M6.003 5.125A3 3 0 0 0 6.401 6.5\" /> <path d=\"M3.477 10.896a4 4 0 0 1 .585-.396\" /> <path d=\"M19.938 10.5a4 4 0 0 1 .585.396\" /> <path d=\"M6 18a4 4 0 0 1-1.967-.516\" /> <path d=\"M19.967 17.484A4 4 0 0 1 18 18\" />", "bed": "<path d=\"M2 4v16\" /> <path d=\"M2 8h18a2 2 0 0 1 2 2v10\" /> <path d=\"M2 17h20\" /> <path d=\"M6 8v9\" />", "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\" /> <path d=\"M12 2v2\" /> <path d=\"M12 20v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"m17.66 17.66 1.41 1.41\" /> <path d=\"M2 12h2\" /> <path d=\"M20 12h2\" /> <path d=\"m6.34 17.66-1.41 1.41\" /> <path d=\"m19.07 4.93-1.41 1.41\" />", "droplet": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\" />", "map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\" /> <path d=\"M15 5.764v15\" /> <path d=\"M9 3.236v15\" />", "shirt": "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\" />", "apple": "<path d=\"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z\" /> <path d=\"M10 2c1 .5 2 2 2 5\" />", "glasses": "<circle cx=\"6\" cy=\"15\" r=\"4\" /> <circle cx=\"18\" cy=\"15\" r=\"4\" /> <path d=\"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M2.5 13 5 7c.7-1.3 1.4-2 3-2\" /> <path d=\"M21.5 13 19 7c-.7-1.3-1.5-2-3-2\" />", "umbrella": "<path d=\"M22 12a10.06 10.06 1 0 0-20 0Z\" /> <path d=\"M12 12v8a2 2 0 0 0 4 0\" /> <path d=\"M12 2v1\" />", "compass": "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\" /> <circle cx=\"12\" cy=\"12\" r=\"10\" />", "camera": "<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\" /> <circle cx=\"12\" cy=\"13\" r=\"3\" />", "backpack": "<path d=\"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\" /> <path d=\"M8 10h8\" /> <path d=\"M8 18h8\" /> <path d=\"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6\" /> <path d=\"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\" />", "music": "<path d=\"M9 18V5l12-2v13\" /> <circle cx=\"6\" cy=\"18\" r=\"3\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" />", "bell-ring": "<path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\" /> <path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\" /> <path d=\"M4 2C2.8 3.7 2 5.7 2 8\" /> <path d=\"M22 8c0-2.3-.8-4.3-2-6\" />", "timer": "<line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\" /> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\" /> <circle cx=\"12\" cy=\"14\" r=\"8\" />", "trophy": "<path d=\"M6 9H4.5a2.5 2.5 0 0 1 0-5H6\" /> <path d=\"M18 9h1.5a2.5 2.5 0 0 0 0-5H18\" /> <path d=\"M4 22h16\" /> <path d=\"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22\" /> <path d=\"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22\" /> <path d=\"M18 2H6v7a6 6 0 0 0 12 0V2Z\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\" />", "award": "<path d=\"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526\" /> <circle cx=\"12\" cy=\"8\" r=\"6\" />", "flag": "<path d=\"M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z\" /> <line x1=\"4\" x2=\"4\" y1=\"22\" y2=\"15\" />", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\" />", "cloud-fog": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\" /> <path d=\"M16 17H7\" /> <path d=\"M17 21H9\" />", "cloud-sun": "<path d=\"M12 2v2\" /> <path d=\"m4.93 4.93 1.41 1.41\" /> <path d=\"M20 12h2\" /> <path d=\"m19.07 4.93-1.41 1.41\" /> <path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\" /> <path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z\" />", "thermometer-sun": "<path d=\"M12 9a4 4 0 0 0-2 7.5\" /> <path d=\"M12 3v2\" /> <path d=\"m6.6 18.4-1.4 1.4\" /> <path d=\"M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\" /> <path d=\"M4 13H2\" /> <path d=\"M6.34 7.34 4.93 5.93\" />", "share-2": "<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\" /> <path d=\"M2 12h20\" />", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 16v-4\" /> <path d=\"M12 8h.01\" />", "triangle-alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\" /> <path d=\"M12 9v4\" /> <path d=\"M12 17h.01\" />", "phone": "<path d=\"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z\" />", "external-link": "<path d=\"M15 3h6v6\" /> <path d=\"M10 14 21 3\" /> <path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />", "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" />", "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /> <path d=\"M3 3v5h5\" />", "play": "<polygon points=\"6 3 20 12 6 21 6 3\" />", "pause": "<rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" /> <rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\" />", "snowflake": "<line x1=\"2\" x2=\"22\" y1=\"12\" y2=\"12\" /> <line x1=\"12\" x2=\"12\" y1=\"2\" y2=\"22\" /> <path d=\"m20 16-4-4 4-4\" /> <path d=\"m4 8 4 4-4 4\" /> <path d=\"m16 4-4 4-4-4\" /> <path d=\"m8 20 4-4 4 4\" />", "tree-pine": "<path d=\"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z\" /> <path d=\"M12 22v-3\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <polyline points=\"12 6 12 12 16 14\" />", "file-text": "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\" /> <path d=\"M14 2v4a2 2 0 0 0 2 2h4\" /> <path d=\"M10 9H8\" /> <path d=\"M16 13H8\" /> <path d=\"M16 17H8\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "languages": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />", "waves": "<path d=\"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\" /> <path d=\"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\" /> <path d=\"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\" />", "trending-up": "<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\" /> <polyline points=\"16 7 22 7 22 13\" />", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m9 12 2 2 4-4\" />", "zap": "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\" />", "cable-car": "<path d=\"M10 3h.01\" /> <path d=\"M14 2h.01\" /> <path d=\"m2 9 20-5\" /> <path d=\"M12 12V6.5\" /> <rect width=\"16\" height=\"10\" x=\"4\" y=\"12\" rx=\"3\" /> <path d=\"M9 12v5\" /> <path d=\"M15 12v5\" /> <path d=\"M4 17h16\" />", "activity": "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\" />", "gamepad-2": "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\" /> <line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\" /> <line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\" /> <line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\" /> <path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\" />", "pen-line": "<path d=\"M12 20h9\" /> <path d=\"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z\" />"};
Object.assign(IC,{"circle-dot":'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/>',"key":'<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>',"paperclip":'<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',"link":'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',"volume-2":'<path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"/><path d="M16 9a5 5 0 0 1 0 6"/><path d="M19.364 18.364a9 9 0 0 0 0-12.728"/>',"shield":'<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',"chevrons-right":'<path d="m6 17 5-5-5-5"/><path d="m13 17 5-5-5-5"/>',"printer":'<path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect x="6" y="14" width="12" height="8" rx="1"/>',"type":'<path d="M12 4v16"/><path d="M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2"/><path d="M9 20h6"/>',"credit-card":'<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>'});
Object.assign(IC,{"coffee":'<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>',"database":'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/>',"circle-help":'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',"rocket":'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>'});
const MARK='assets/logo-mark.webp', WORD='assets/logo-word.webp';
const ic=(n,s=20,w=2)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const scr=$('scr');
let S;                                   // App-Zustand (siehe Abschnitt 3)
const L=(de,en)=>S&&S.lang==='en'?en:de;  // Sprache: L('Deutsch','English')
const LL=a=>Array.isArray(a)?L(a[0],a[1]):a;
let TO=[],raf=0;
const later=(f,ms)=>TO.push(setTimeout(f,ms));
function clearAll(){TO.forEach(clearTimeout);TO=[];cancelAnimationFrame(raf);raf=0}
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');setTimeout(()=>e.classList.remove('on'),2200)}
function fmtDate(off){const d=new Date();d.setDate(d.getDate()+off);return d.toLocaleDateString(S.lang==='en'?'en-GB':'de-DE',{weekday:'short',day:'numeric',month:'short'})}
let AC=null;
function tone(f,ms=260,type='sine',vol=.18){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+ms/1000);o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+ms/1000)}catch(e){}}

/* =========================================================
   2. INHALTE
   ========================================================= */
// Medikamente: typische Angaben laut Fachinformation (Stand 2025/26). Keine Therapieempfehlung.
// kind: inf = Infusion, inj = Spritze/Pen, oral = Tabletten, none
const MEDS=[
 {g:['Infusion oder Spritze in der Praxis','Infusion or injection at the clinic'],items:[
  {id:'tysabri',n:'Tysabri',w:'Natalizumab',kind:'inf',every:28,freq:['Infusion (oder Spritze) alle 4 Wochen','Infusion (or injection) every 4 weeks'],
   plan:[['syringe',['Behandlung alle 4 Wochen','Treatment every 4 weeks']],['droplet',['JCV-Antikörpertest etwa alle 6 Monate','JCV antibody test about every 6 months']],['scan',['MRT nach Absprache','MRI as agreed with your doctor']]],
   hints:[['Neue oder ungewöhnliche Beschwerden zeitnah ärztlich abklären lassen.','Have new or unusual symptoms checked promptly.']]},
  {id:'ocrevus',n:'Ocrevus',w:'Ocrelizumab',kind:'inf',every:182,freq:['Infusion oder Spritze alle 6 Monate','Infusion or injection every 6 months'],
   plan:[['syringe',['Behandlung alle 6 Monate, mit Beobachtungszeit','Treatment every 6 months, with observation time']],['shield',['Impfstatus vorab prüfen lassen','Check vaccinations beforehand']],['droplet',['Blutwerte nach Absprache','Blood tests as agreed']]],
   hints:[['Infekte können häufiger sein. Fieber ernst nehmen.','Infections can be more frequent. Take fever seriously.']]},
  {id:'briumvi',n:'Briumvi',w:'Ublituximab',kind:'inf',every:182,freq:['Infusion alle 6 Monate','Infusion every 6 months'],
   plan:[['syringe',['Infusion alle 6 Monate','Infusion every 6 months']],['droplet',['Blutwerte nach Absprache','Blood tests as agreed']]],
   hints:[['Infusionsreaktionen sind möglich, daher wirst du danach beobachtet.','Infusion reactions are possible, so you are observed afterwards.'],['Infekte können häufiger sein.','Infections can be more frequent.']]},
  {id:'lemtrada',n:'Lemtrada',w:'Alemtuzumab',kind:'inf',every:0,freq:['Infusionsphasen in Jahr 1 und 2','Infusion courses in year 1 and 2'],
   plan:[['syringe',['Infusionsphase: 5 Tage (Jahr 1), 3 Tage (Jahr 2)','Infusion course: 5 days (year 1), 3 days (year 2)']],['droplet',['Monatliche Blut- und Urinkontrollen über Jahre','Monthly blood and urine checks for years']]],
   hints:[['Die Monatskontrollen sind wichtig. Dexi erinnert dich daran.','Monthly checks matter. Dexi reminds you.']]}]},
 {g:['Spritze oder Pen zu Hause','Injection or pen at home'],items:[
  {id:'kesimpta',n:'Kesimpta',w:'Ofatumumab',kind:'inj',every:28,freq:['Pen alle 4 Wochen','Pen every 4 weeks'],
   plan:[['pen-line',['Pen-Injektion alle 4 Wochen','Pen injection every 4 weeks']],['droplet',['Blutwerte nach Absprache','Blood tests as agreed']]],
   hints:[['Nach den ersten Injektionen sind grippeähnliche Reaktionen möglich.','Flu-like reactions are possible after the first injections.'],['Infekte können häufiger sein.','Infections can be more frequent.']]},
  {id:'ifn',n:'Interferon beta',w:'Avonex, Rebif, Betaferon, Plegridy',kind:'inj',every:7,freq:['Spritze, je nach Präparat bis alle 2 Wochen','Injection, depending on product up to every 2 weeks'],
   plan:[['pen-line',['Spritze nach deinem Präparat-Rhythmus','Injection on your product schedule']],['droplet',['Blutbild und Leberwerte regelmäßig','Blood count and liver tests regularly']]],
   hints:[['Grippeähnliche Beschwerden nach der Spritze sind häufig. Dexi plant den Tag danach leichter.','Flu-like symptoms after injecting are common. Dexi plans the next day lighter.']],light:1},
  {id:'glat',n:'Copaxone / Clift',w:'Glatirameracetat',kind:'inj',every:2,freq:['Spritze täglich oder 3× pro Woche','Injection daily or 3× a week'],
   plan:[['pen-line',['Spritze täglich oder 3× pro Woche','Injection daily or 3× a week']]],
   hints:[['Einstichstellen wechseln. Hautreaktionen sind häufig.','Rotate injection sites. Skin reactions are common.']]}]},
 {g:['Tabletten oder Kapseln','Tablets or capsules'],items:[
  {id:'tecfidera',n:'Tecfidera',w:'Dimethylfumarat',kind:'oral',freq:['Kapsel 2× täglich','Capsule twice daily'],times:['08:00','20:00'],
   plan:[['pill',['Einnahme morgens und abends','Morning and evening dose']],['droplet',['Blutbild regelmäßig (Lymphozyten)','Regular blood count (lymphocytes)']]],
   hints:[['Flush und Magen-Darm-Beschwerden sind am Anfang häufig. Einnahme zu einer Mahlzeit kann helfen.','Flushing and stomach upset are common at first. Taking it with food can help.']]},
  {id:'vumerity',n:'Vumerity',w:'Diroximelfumarat',kind:'oral',freq:['Kapsel 2× täglich','Capsule twice daily'],times:['08:00','20:00'],
   plan:[['pill',['Einnahme morgens und abends','Morning and evening dose']],['droplet',['Blutbild regelmäßig','Regular blood count']]],
   hints:[['Flush ist möglich, Magen-Darm-Beschwerden seltener als bei Dimethylfumarat.','Flushing is possible, stomach upset less common than with dimethyl fumarate.']]},
  {id:'aubagio',n:'Aubagio',w:'Teriflunomid',kind:'oral',freq:['Tablette 1× täglich','Tablet once daily'],times:['20:00'],
   plan:[['pill',['Tägliche Einnahme','Daily dose']],['droplet',['Leberwerte regelmäßig','Liver tests regularly']]],
   hints:[['Haare können dünner werden. Sichere Verhütung ist wichtig.','Hair may thin. Reliable contraception is important.']]},
  {id:'gilenya',n:'Gilenya',w:'Fingolimod',kind:'oral',freq:['Kapsel 1× täglich','Capsule once daily'],times:['20:00'],
   plan:[['pill',['Tägliche Einnahme','Daily dose']],['droplet',['Blutbild und Leberwerte','Blood count and liver tests']],['activity',['Erste Einnahme mit Herzüberwachung','First dose with heart monitoring']]],
   hints:[['Infekte können häufiger sein. Nach einer Pause Neustart nur nach Rücksprache.','Infections can be more frequent. Restart after a break only after checking with your doctor.']]},
  {id:'zeposia',n:'Zeposia',w:'Ozanimod',kind:'oral',freq:['Kapsel 1× täglich, langsam aufdosiert','Capsule once daily, slowly titrated'],times:['20:00'],
   plan:[['pill',['Tägliche Einnahme','Daily dose']],['droplet',['Blutbild und Leberwerte','Blood count and liver tests']]],hints:[]},
  {id:'ponvory',n:'Ponvory',w:'Ponesimod',kind:'oral',freq:['Tablette 1× täglich, langsam aufdosiert','Tablet once daily, slowly titrated'],times:['20:00'],
   plan:[['pill',['Tägliche Einnahme','Daily dose']],['droplet',['Blutbild und Leberwerte','Blood count and liver tests']]],hints:[]},
  {id:'mayzent',n:'Mayzent',w:'Siponimod',kind:'oral',freq:['Tablette 1× täglich','Tablet once daily'],times:['20:00'],
   plan:[['pill',['Tägliche Einnahme','Daily dose']],['droplet',['Blutbild und Leberwerte','Blood count and liver tests']]],hints:[['Zugelassen für aktive sekundär progrediente MS.','Approved for active secondary progressive MS.']]},
  {id:'mavenclad',n:'Mavenclad',w:'Cladribin',kind:'oral',freq:['Kurze Tablettenphasen in Jahr 1 und 2','Short tablet courses in year 1 and 2'],times:['08:00'],
   plan:[['pill',['Behandlungswochen nach Plan','Treatment weeks as scheduled']],['droplet',['Lymphozyten-Kontrollen','Lymphocyte checks']]],hints:[['Zwischen den Phasen nimmst du keine Tabletten.','No tablets between the courses.']]}]},
 {g:['Sonstiges','Other'],items:[
  {id:'none',n:'Noch keine Therapie',ne:'No therapy yet',w:'',kind:'none',freq:['Dexi plant nur deine Kontrolltermine','Dexi only plans your check-ups'],plan:[],hints:[]},
  {id:'other',n:'Anderes Medikament',ne:'Other medication',w:'',kind:'none',freq:['Termine trägst du selbst ein','You add appointments yourself'],plan:[],hints:[]}]}
];
/* Häufige Begleiterkrankungen bei MS: [key, Name, Icon, Arzt/Termin, Rhythmus, Tage bis Beispieltermin, Medikament-Vorschlag] */
const COMOR=[
 ['dep',['Depression','Depression'],'brain',['Psychotherapie','Psychotherapy'],['wöchentlich','weekly'],5,['Antidepressivum','Antidepressant'],'depression,depressiv,depri,niedergeschlagen,fatigue depression,burnout'],
 ['anx',['Angststörung','Anxiety disorder'],'wind',['Psychotherapie','Psychotherapy'],['wöchentlich','weekly'],6,null,'angst,angststörung,panik,panikattacken,anxiety,phobie,zwang'],
 ['thy',['Schilddrüse (z. B. Hashimoto)','Thyroid (e.g. Hashimoto’s)'],'activity',['Hausarzt, TSH-Wert','GP, TSH test'],['alle 6 bis 12 Monate','every 6 to 12 months'],52,['L-Thyroxin','Levothyroxine'],'schilddrüse,hashimoto,hypothyreose,unterfunktion,überfunktion,basedow,thyroid,tsh'],
 ['bp',['Bluthochdruck','High blood pressure'],'heart',['Hausarzt, Blutdruck','GP, blood pressure'],['alle 3 bis 6 Monate','every 3 to 6 months'],27,['Blutdrucksenker','Blood pressure medication'],'bluthochdruck,hypertonie,blutdruck,hoher blutdruck,hypertension,blood pressure'],
 ['lip',['Erhöhte Blutfette','High cholesterol'],'droplet',['Hausarzt, Blutfette','GP, cholesterol'],['einmal im Jahr','once a year'],88,['Statin','Statin'],'cholesterin,blutfette,fettstoffwechsel,hyperlipidämie,ldl,cholesterol'],
 ['dia',['Diabetes','Diabetes'],'droplet',['Diabetologie, HbA1c','Diabetes clinic, HbA1c'],['alle 3 Monate','every 3 months'],45,['Metformin','Metformin'],'diabetes,zucker,zuckerkrank,diabetes typ 2,diabetes typ 1,blutzucker,insulin'],
 ['mig',['Migräne','Migraine'],'zap',['Neurologie, Kopfschmerz','Neurology, headache'],['alle 6 Monate','every 6 months'],70,['Migräne-Prophylaxe','Migraine prevention'],'migräne,kopfschmerz,kopfschmerzen,migraine,headache'],
 ['lung',['Asthma oder COPD','Asthma or COPD'],'wind',['Lungenfacharzt','Pulmonologist'],['einmal im Jahr','once a year'],96,['Asthma-Spray','Inhaler'],'asthma,copd,lunge,bronchitis,atemwege,lungenerkrankung'],
 ['ced',['Chronische Darmentzündung','Inflammatory bowel disease'],'activity',['Gastroenterologie','Gastroenterology'],['alle 6 Monate','every 6 months'],60,null,'darm,morbus crohn,crohn,colitis,colitis ulcerosa,ced,darmentzündung,reizdarm'],
 ['pso',['Schuppenflechte','Psoriasis'],'sun',['Hautarzt','Dermatologist'],['alle 3 bis 6 Monate','every 3 to 6 months'],40,null,'schuppenflechte,psoriasis,haut,neurodermitis,ekzem'],
 ['bla',['Blasenprobleme','Bladder problems'],'droplet',['Urologie','Urology'],['alle 6 bis 12 Monate','every 6 to 12 months'],75,['Blasenmedikament','Bladder medication'],'blase,blasenschwäche,inkontinenz,harndrang,reizblase,bladder']];
const coNorm=t=>t.toLowerCase().replace(/[^a-zäöüß0-9 ]/g,' ').replace(/\s+/g,' ').trim();
function coMatch(t){const q=coNorm(t);if(q.length<2)return[];const r=[];
 for(const c of COMOR){const terms=[coNorm(c[1][0]),coNorm(c[1][1]),...c[7].split(',')];let sc=0;
  for(const x of terms){if(x===q)sc=Math.max(sc,3);else if(x.startsWith(q)||q.startsWith(x)&&x.length>3)sc=Math.max(sc,2);else if(x.includes(q)||q.includes(x)&&x.length>3)sc=Math.max(sc,1)}
  if(sc)r.push([sc,c])}
 return r.sort((a,b)=>b[0]-a[0]).map(x=>x[1]).slice(0,3)}
const XT={mo:['morgens','morning','08:00'],mi:['mittags','midday','13:00'],ab:['abends','evening','20:00']};
const MED=id=>MEDS.flatMap(g=>g.items).find(m=>m.id===id);
const medName=m=>m?(S.lang==='en'&&m.ne?m.ne:m.n):'';

const DIAG=[['lt1',['Vor weniger als einem Jahr','Less than a year ago']],['m15',['1 bis 5 Jahre','1 to 5 years']],['gt5',['Über 5 Jahre','Over 5 years']]];
const SUP=[['hand',['Feinmotorik','Hand dexterity'],'hand'],['fat',['Fatigue','Fatigue'],'battery-low'],['str',['Stress','Stress'],'flower-2'],['alone',['Einsamkeit','Feeling alone'],'users'],['org',['Organisation','Staying organised'],'list-checks']];
const WX={sun:['sun',['Sonnig','Sunny'],3],cloud:['cloud-sun',['Wolkig','Cloudy'],2],fog:['cloud-fog',['Neblig','Foggy'],1]};

// Mini-Games: alle direkt auf dem Bildschirm (Tippen, Wischen, Halten, Neigen)
// tal = in welchem Tal das Spiel frei wird, sk = Fähigkeiten für "Meine Woche"
const GAMES={
 piano:{n:['Fingerklavier','Finger Piano'],ic:'music',col:'#4c7ff0',tal:1,sk:['me','co'],tr:['Fingerkoordination, Gedächtnis','Finger coordination, memory'],how:['Dexi spielt eine Melodie auf vier Tasten. Spiel sie nach. In der letzten Runde rückwärts.','Dexi plays a melody on four keys. Play it back. In the last round, backwards.']},
 marmot:{n:['Murmeltier-Alarm','Marmot Pop'],ic:'zap',col:'#f0954a',tal:1,sk:['sp'],tr:['Reaktion, Fokus','Reaction, focus'],how:['Murmeltiere tauchen auf. Tippe nur die orangen an und lass die grauen in Ruhe.','Marmots pop up. Tap only the orange ones and leave the grey ones alone.']},
 bells:{n:['Kuhglocken','Cow Bells'],ic:'bell-ring',col:'#2fa58a',tal:1,sk:['co','sp'],tr:['Fingerkontrolle','Finger control'],how:['Jede Glocke gehört zu einem Finger. Tippe die Glocke, die gerade läutet.','Each bell belongs to one finger. Tap the bell that is ringing.']},
 tilt:{n:['Kugelpfad','Tilt Trail'],ic:'compass',col:'#3f9b6b',tal:1,sk:['pr'],motion:1,tr:['Handgelenk, ruhige Kontrolle','Wrist, steady control'],how:['Neig das Handy und roll die Kugel über den Bergpfad zu allen Fähnchen. Ohne Bewegungssensor ziehst du die Kugel mit dem Finger.','Tilt the phone to roll the ball along the mountain path to every flag. Without a motion sensor, drag the ball with your finger.']},
 pinball:{n:['Alpen-Flipper','Alpine Pinball'],ic:'circle-dot',col:'#d9485f',tal:1,sk:['sp','co'],motion:1,tr:['Reaktion, Tippen, Handgelenk','Reaction, tapping, wrist'],how:['Tippe links oder rechts auf das Spielfeld, um den Flipper auf der Seite hochzuschlagen. Neig das Handy, um die Kugel zu lenken, und schüttle es kurz für einen Schubs. Jede Glocke, die du triffst, gibt einen Punkt. Am Laptop: Pfeiltasten links und rechts, Leertaste für den Schubs.','Tap the left or right side of the field to flip that flipper. Tilt the phone to steer the ball and give it a quick shake for a nudge. Every bell you hit scores a point. On a laptop: left and right arrow keys, space bar to nudge.']},
 avalanche:{n:['Lawine ausweichen','Avalanche Dodge'],ic:'snowflake',col:'#3b7dd8',tal:1,sk:['sp','pr'],motion:1,tr:['Reaktion, Handgelenk','Reaction, wrist'],how:['Neig das Handy nach links und rechts, damit die Skifahrerin den Schneebällen ausweicht. Ohne Sensor: Finger links oder rechts halten. Am Laptop: Pfeiltasten.','Tilt the phone left and right so the skier dodges the snowballs. Without a sensor: hold your finger left or right. On a laptop: arrow keys.']},
 cocoa:{n:['Ruhige Hand','Steady Hand'],ic:'coffee',col:'#a0643b',tal:2,sk:['pr'],motion:1,tr:['Ruhige Hand, Handgelenk','Steady hand, wrist']
 ,how:['Ein sanfter Wind schiebt die Tasse Kakao. Neig das Handy leicht dagegen und halt die Tasse im hellen Kreis. Jede Sekunde im Kreis zählt. Ohne Sensor: Finger gegen die Rutschrichtung ziehen.','A gentle wind pushes the cup of cocoa. Tilt the phone slightly against it and keep the cup in the light circle. Every second in the circle counts. Without a sensor: drag your finger against the way it slides.']},
 lakeflat:{n:['Stiller Bergsee','Mountain Lake'],ic:'waves',col:'#2f8fb5',tal:3,sk:['pr'],motion:1,tr:['Ruhe, ruhige Hände','Calm, steady hands'],how:['Leg das Handy flach hin oder halt es ganz ruhig, bis die Wellen verschwinden und der See still ist. Ohne Sensor: einen Finger ruhig auf den See legen. Kein Zeitdruck, nur Ruhe.','Lay the phone flat or hold it very still until the ripples fade and the lake is calm. Without a sensor: rest one finger on the lake. No rush, just calm.']},
 cable:{n:['Seilbahn','Cable Car'],ic:'cable-car',col:'#7b6ad8',tal:2,sk:['pr'],tr:['Ruhige, gleichmäßige Kontrolle','Calm, steady control'],how:['Halte den Finger auf dem Bildschirm, damit die Gondel fährt. Lass los, um zu bremsen. Bleib im grünen Bereich.','Hold your finger on the screen to move the cabin. Let go to slow down. Stay in the green zone.']},
 skater:{n:['Eiskunstlauf','Ice Skater'],ic:'snowflake',col:'#5aa9e6',tal:2,sk:['pr'],tr:['Präzision, Kontrolle','Precision, control'],how:['Fahr mit einem Finger die Acht auf dem Eis nach. Bleib in der Spur, Tempo ist egal.','Trace the figure 8 on the ice with one finger. Stay on track, speed does not matter.']},
 yodel:{n:['Jodel-Echo','Yodel Echo'],ic:'music',col:'#d4659b',tal:2,sk:['me'],tr:['Rhythmus, Gedächtnis','Rhythm, memory'],how:['Dexi tippt einen Rhythmus vor, zum Beispiel tap, tap, Pause, tap. Hör zu und tipp ihn genauso nach.','Dexi taps a rhythm, like tap, tap, pause, tap. Listen and tap it back the same way.']},
 pack:{n:['Rucksack packen','Pack the Backpack'],ic:'backpack',col:'#c9803a',tal:3,sk:['me'],tr:['Arbeitsgedächtnis','Working memory'],how:['Merk dir, was in welcher Reihenfolge in den Rucksack soll. Dann tippst du die Sachen nacheinander an.','Remember what goes into the backpack and in which order. Then tap the items one after another.']},
 bloom:{n:['Edelweiß aufblühen','Pinch & Bloom'],ic:'flower-2',col:'#8f78d8',tal:3,sk:['pr','co'],tr:['Präzise Fingerbewegung','Precise finger movement'],how:['Zieh das Edelweiß mit zwei Fingern auseinander, bis es in den hellen Ring passt, und halt es kurz still. Am Laptop ziehst du mit der Maus nach oben.','Spread the edelweiss with two fingers until it fits the light ring, then hold still briefly. On a laptop, drag upwards with the mouse.']},
 twohand:{n:['Zwei-Hand-Rennen','Two-Hand Race'],ic:'hand',col:'#e0703c',tal:4,sk:['co','sp'],tr:['Koordination beider Hände','Two-hand coordination'],how:['Die linke und die rechte Seite leuchten abwechselnd. Tippe links mit der linken Hand, rechts mit der rechten.','The left and right side light up in turns. Tap left with your left hand and right with your right hand.']}
};
const GKEYS=Object.keys(GAMES);
/* Bunte Spiel-Icons: jedes zeigt, worum es im Spiel geht */
const GICON={
 piano:'<rect x="7" y="17" width="34" height="24" rx="3" fill="#fff"/><path d="M15.5 17v24M24 17v24M32.5 17v24" stroke="#c4d3f5" stroke-width="1.6"/><rect x="12.5" y="17" width="6" height="13" rx="1.2" fill="#24304a"/><rect x="29.5" y="17" width="6" height="13" rx="1.2" fill="#24304a"/><path d="M39 4v10" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/><circle cx="36.3" cy="14.2" r="3" fill="#ffd166"/><path d="M39 4l5 2" stroke="#ffd166" stroke-width="2.6" stroke-linecap="round"/>',
 marmot:'<path d="M8 13l3.5 2M40 13l-3.5 2M24 5v4" stroke="#ffe08a" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="24" cy="40" rx="16" ry="5" fill="#5b3418"/><path d="M14 40c0-14 4-23 10-23s10 9 10 23z" fill="#8b5a2b"/><circle cx="17.5" cy="19.5" r="2.6" fill="#8b5a2b"/><circle cx="30.5" cy="19.5" r="2.6" fill="#8b5a2b"/><ellipse cx="24" cy="28" rx="6.5" ry="5.5" fill="#e3ae74"/><circle cx="21" cy="23.5" r="1.7" fill="#24304a"/><circle cx="27" cy="23.5" r="1.7" fill="#24304a"/><circle cx="24" cy="27" r="1.4" fill="#24304a"/><rect x="22.9" y="29" width="2.2" height="2.6" rx=".5" fill="#fff"/>',
 bells:'<rect x="19" y="5" width="10" height="7" rx="2" fill="#ef476f"/><path d="M14 35c0-13 3.5-21 10-21s10 8 10 21z" fill="#ffd166"/><rect x="12" y="33.5" width="24" height="4.5" rx="2.2" fill="#f4a261"/><circle cx="24" cy="41.5" r="3.2" fill="#24304a"/><path d="M8.5 21c-2.5 3.5-2.5 8.5 0 12M39.5 21c2.5 3.5 2.5 8.5 0 12" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
 tilt:'<path d="M9 38c9-11 14 3 20-8s8-14 11-18" stroke="#f1e3c2" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M38 5v13" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M38 5.5l7 3-7 3z" fill="#ef476f"/><circle cx="12" cy="34" r="5.5" fill="#ffd166" stroke="#24304a" stroke-width="1.6"/>',
 pinball:'<circle cx="15" cy="15" r="6" fill="#ffd166"/><circle cx="33" cy="13" r="4.5" fill="#06d6a0"/><circle cx="27" cy="26" r="4" fill="#fff"/><path d="M7 41l12-4.5M41 41l-12-4.5" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M30.5 21.5l3-3M32.5 26h4" stroke="#ffe08a" stroke-width="2.2" stroke-linecap="round"/>',
 avalanche:'<path d="M2 20 L14 8 L22 15 L32 5 L46 18 V24 H2z" fill="#fff"/><circle cx="12" cy="26" r="5" fill="#fff"/><circle cx="34" cy="22" r="4" fill="#fff"/><circle cx="25" cy="31" r="3.5" fill="#fff"/><path d="M14 44 H34" stroke="#24304a" stroke-width="2.4" stroke-linecap="round"/><rect x="20" y="32" width="8" height="10" rx="3.5" fill="#d9485f"/><circle cx="24" cy="29" r="3.6" fill="#f3c9a8"/><path d="M8 34 l-4 4M42 30 l3 4" stroke="#ffd166" stroke-width="2.4" stroke-linecap="round"/>',
 cocoa:'<ellipse cx="24" cy="30" rx="20" ry="9" fill="#e9c39b"/><ellipse cx="24" cy="29" rx="20" ry="9" fill="none" stroke="#fff" stroke-width="2"/><path d="M15 15 h18 l-2 15 a7 3 0 0 1 -14 0z" fill="#fff"/><ellipse cx="24" cy="15" rx="9" ry="3" fill="#7a4a2b"/><path d="M33 18 a5 5 0 0 1 0 8" stroke="#fff" stroke-width="3" fill="none"/><path d="M20 10 c-2-3 2-4 0-7M27 10 c-2-3 2-4 0-7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>',
 lakeflat:'<path d="M2 26 L14 12 L22 20 L30 9 L46 24z" fill="#cfe3f2"/><path d="M30 9 l-4 5 h8z M14 12 l-3 4 h6z" fill="#fff"/><ellipse cx="24" cy="34" rx="21" ry="10" fill="#9fd0f0"/><path d="M10 34 h28M15 39 h18" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".9"/><circle cx="36" cy="10" r="4" fill="#ffd166"/>',
 cable:'<path d="M3 43l12-16 8 9 8-12 14 19z" fill="#d6c9ff"/><path d="M15 27l-3.4 4.6 3.4-1.4 3 1.6z" fill="#fff"/><path d="M2 9l44 9" stroke="#24304a" stroke-width="2.2"/><path d="M24 13.5v6" stroke="#24304a" stroke-width="2.2"/><rect x="15.5" y="19.5" width="17" height="12.5" rx="3" fill="#ef476f"/><rect x="18.5" y="22.5" width="11" height="5" rx="1.2" fill="#fff"/>',
 skater:'<path d="M20 23c6-4.5 6-13 0-13s-6 8.5 0 13 6 13.5 0 13.5-6-9 0-13.5z" stroke="#fff" stroke-width="3" fill="none"/><path d="M29 42h14" stroke="#24304a" stroke-width="2.2" stroke-linecap="round"/><path d="M31 40.5v-8h5.5l4 5v3z" fill="#ef476f"/><path d="M38 6l1.6 3.4 3.4 1.6-3.4 1.6L38 16l-1.6-3.4-3.4-1.6 3.4-1.6z" fill="#ffd166"/>',
 yodel:'<path d="M4 42l13-21 7 10 5-7 15 18z" fill="#fff"/><path d="M17 21l-3.6 5.8 3.6-1.4 3.2 1.8z" fill="#ffd1e3"/><path d="M27 11c3 2 3 6 0 8M31.5 8c5 3.4 5 10.6 0 14M36 5c7 4.6 7 15.4 0 20" stroke="#ffd166" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
 pack:'<path d="M19.5 12.5c0-5 9-5 9 0" stroke="#264653" stroke-width="2.6" fill="none"/><rect x="12" y="12" width="24" height="30" rx="7" fill="#2a9d8f"/><path d="M12 21c0-6 5-9 12-9s12 3 12 9z" fill="#264653"/><rect x="16.5" y="28" width="15" height="10" rx="3" fill="#e9c46a"/><path d="M16.5 32h15" stroke="#c99a2e" stroke-width="1.4"/>',
 bloom:'<g fill="#fff"><ellipse cx="24" cy="13" rx="4.6" ry="8.5"/><ellipse cx="24" cy="13" rx="4.6" ry="8.5" transform="rotate(60 24 24)"/><ellipse cx="24" cy="13" rx="4.6" ry="8.5" transform="rotate(120 24 24)"/><ellipse cx="24" cy="13" rx="4.6" ry="8.5" transform="rotate(180 24 24)"/><ellipse cx="24" cy="13" rx="4.6" ry="8.5" transform="rotate(240 24 24)"/><ellipse cx="24" cy="13" rx="4.6" ry="8.5" transform="rotate(300 24 24)"/></g><circle cx="24" cy="24" r="5.5" fill="#ffd166"/><circle cx="22.5" cy="23" r="1" fill="#e09f3e"/><circle cx="25.5" cy="25" r="1" fill="#e09f3e"/>',
 twohand:'<path d="M5 33V21.5a2.8 2.8 0 0 1 5.6 0V16a2.8 2.8 0 0 1 5.6 0v17c0 4.4-2.7 7.5-5.6 7.5S5 37.4 5 33z" fill="#fff"/><path d="M43 33V21.5a2.8 2.8 0 0 0-5.6 0V16a2.8 2.8 0 0 0-5.6 0v17c0 4.4 2.7 7.5 5.6 7.5S43 37.4 43 33z" fill="#ffd166"/><path d="M20.5 14h7M20.5 14l2.6-2.6M27.5 20h-7M27.5 20l-2.6 2.6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>'
};
const gIcon=(k,s)=>GICON[k]?`<svg class="gsv" viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true">${GICON[k]}</svg>`:ic(GAMES[k].ic,Math.round(s*.5));

// Täler der Alpenreise: ab welchem Reisetag sie erreicht sind. Jedes Tal bringt neue Spiele.
const VAL=[{d:0,n:['Allgäuer Alpen','Allgäu Alps']},{d:7,n:['Lechtal','Lech Valley']},{d:14,n:['Inntal','Inn Valley']},{d:23,n:['Ötztaler Alpen','Ötztal Alps']}];
const talNow=(d=S.days)=>VAL.filter(v=>d>=v.d).length;
const talEff=()=>Math.min(talNow(),S.unl?4:3);   // Ötztal erst nach dem Freischalten
const gOpen=k=>GAMES[k].tal<=talEff();
const SK={sp:['Tempo','Speed','#f0954a'],pr:['Präzision','Precision','#4a7ab0'],me:['Gedächtnis','Memory','#8f78d8'],co:['Koordination','Coordination','#5d9a58']};
const SPD=()=>(S.speed==='slow'||S.ez)?1.35:1;   // langsames Spieltempo oder einfache Bedienung
const SAFE=()=>L('Hör sofort auf, wenn du Schmerzen oder Taubheit spürst.','Stop straight away if you feel pain or numbness.');
const SOON=[['calendar-days',['Termine mit deinem Kalender abgleichen','Sync appointments with your calendar']],['share-2',['Bericht sicher an deine Praxis senden','Send your report securely to your clinic']],['bell',['Erinnerungen als Push-Nachricht','Push reminders']],['users',['Mit Freund:innen gemeinsam wandern','Hike together with friends']]],
COMM=[['DMSG, Deutsche Multiple Sklerose Gesellschaft','Selbsthilfegruppen und Beratung vor Ort','Local self-help groups and advice','https://www.dmsg.de'],['AMSEL e.V.','Forum, Infos und Gruppen in Baden-Württemberg','Forum, info and groups (Baden-Württemberg)','https://www.amsel.de'],['MS Society (UK)','Englischsprachige Community und Infos','English-language community and info','https://www.mssociety.org.uk']];

/* =========================================================
   3. ZUSTAND (bleibt im Browser gespeichert)
   ========================================================= */
const KEY='dexi.app.v5';
function blank(lang){return{v:3,lang:lang||'de',onb:false,step:0,name:'',diag:null,sup:[],med:null,neu:true,mri:true,
 days:0,hist:[],inf:[],pause:null,unl:false,wx:null,st:null,sl:null,ci:null,cilog:{},remT:'20:00',hand:null,life:null,handDone:false,lifeDone:false,dayDone:false,light:false,
 heat:false,relapse:null,gentle:0,level:1,best:{},stars:{},plays:{},lvl:{},prac:{},pb:[],medLog:{},objDone:0,records:0,played:0,feel:[],wxlog:[],pins:['kemptner'],fact:false,co:[],cox:[],xmeds:[],ed:0,
 fs:0,hc:false,ez:false,speed:'normal',table:false,showSkills:false,trialAt:null,trialShift:0,sub:false,cal:0,used:{}}}
/* Speichern: immer im Browser (schnell, auch offline) und mit Konto zusätzlich auf dem Server */
const storeKey=()=>API.user?KEY+':'+API.user:API.demo?KEY+':demo':KEY;
function save(){try{localStorage.setItem(storeKey(),JSON.stringify(S))}catch(e){}if(API.user)queuePush()}
function load(){try{const o=JSON.parse(localStorage.getItem(storeKey()));if(o&&o.v===3)return Object.assign(blank(),o)}catch(e){}return null}

/* =========================================================
   SERVER: Konto, Anmeldung, Speichern (Backend: backend/api.mjs)
   ========================================================= */
const API={on:false,user:null,token:null,st:'',t:0,busy:false,again:false};
async function api(path,method='GET',body){
 const r=await fetch('api/'+path,{method,cache:'no-store',headers:{'Content-Type':'application/json',...(API.token?{Authorization:'Bearer '+API.token}:{})},body:body?JSON.stringify(body):undefined});
 let d={};try{d=await r.json()}catch(e){}
 if(!r.ok){const e=new Error(d.error||('HTTP '+r.status));e.status=r.status;e.code=d.code;throw e}return d}
function syncHTML(){const st=API.st;return st==='saving'?`<span class="spin"></span>${L('Speichert …','Saving …')}`:st==='offline'?`${ic('cloud-fog',14,2.4)}${L('Offline, wird später gespeichert','Offline, will save later')}`:`${ic('circle-check',14,2.4)}${L('Auf dem Server gespeichert','Saved on the server')}`}
function setSync(st){API.st=st;document.querySelectorAll('.sync').forEach(x=>{x.className='sync '+st;x.innerHTML=syncHTML()})}
function queuePush(){clearTimeout(API.t);if(API.st!=='saving')setSync('saving');API.t=setTimeout(pushNow,1200)}
async function pushNow(){if(!API.user)return;if(API.busy){API.again=true;return}API.busy=true;clearTimeout(API.t);
 try{await api('state','PUT',{state:S});setSync('saved')}
 catch(e){if(e.status===401){API.busy=false;return sessionLost()}setSync('offline');API.t=setTimeout(pushNow,8000)}
 finally{API.busy=false;if(API.again){API.again=false;pushNow()}}}
function keepSession(){try{API.user?localStorage.setItem('dexi.session',JSON.stringify({user:API.user,token:API.token})):localStorage.removeItem('dexi.session')}catch(e){}}
function sessionLost(){API.user=API.token=null;keepSession();toast(L('Bitte melde dich erneut an.','Please log in again.'));AUTHMODE='login';authPage()}
function adopt(state,uname){const lg=S.lang;S=state&&state.v===3?Object.assign(blank(),state):blank(lg);if(!S.name&&uname)S.name=uname.charAt(0).toUpperCase()+uname.slice(1)}
function afterAuth(){realDay();clearAll();unsheet();applyUI();buildMap();mapTop();$('mapv').classList.toggle('unl',!!S.unl);save();setSync('saved');
 if(S.onb){if(S.wx&&!S.hand&&S.relapse==null)pickTasks();show('mapv');scrollMap(focusY(S.days));mapCard()}else splash();
 toast(L('Angemeldet als ','Logged in as ')+API.user)}
let AUTHMODE='login';
function authPage(err){if(!API.on)AUTHMODE='login';const m=AUTHMODE,lg=m==='login';
 $('auth').innerHTML=`<div class="authc rise"><div class="obh"><div class="abrand"><img src="${MARK}" alt=""><img class="wd" src="${WORD}" alt="Dexi"></div>${langSeg()}</div>
 <h1 class="h1">${lg?L('Willkommen bei Dexi','Welcome to Dexi'):L('Konto erstellen','Create an account')}</h1>
 <p class="lead">${lg?L('Melde dich an, um deinen Fortschritt zu laden, oder erstelle ein neues Konto.','Log in to load your progress, or create a new account.'):L('Ein Benutzername und ein Passwort reichen. Dein Fortschritt wird auf dem Dexi-Server gespeichert und ist auf jedem Gerät da.','A username and a password are enough. Your progress is saved on the Dexi server and is there on any device.')}</p>
 ${API.on?'':`<div class="hint" style="margin:0 0 14px">${ic('info',16,2.4)}<span>${L('Diese Version läuft ohne Server: Hier funktioniert nur das Demo-Konto.','This version runs without a server: only the demo account works here.')}</span></div>`}<div class="seg wide" role="group" ${API.on?'':'style="display:none"'}><button data-act="amode" data-v="login" class="${lg?'on':''}" aria-pressed="${lg}">${L('Anmelden','Log in')}</button><button data-act="amode" data-v="signup" class="${lg?'':'on'}" aria-pressed="${!lg}">${L('Neues Konto','New account')}</button></div>
 <form id="af" novalidate><label class="fl">${L('Benutzername','Username')}<input class="inp" id="au" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="24" placeholder="${L('z. B. prof.mueller','e.g. prof.smith')}"></label>
 <label class="fl">${L('Passwort','Password')}<input class="inp" id="ap" type="password" autocomplete="${lg?'current-password':'new-password'}" maxlength="200" placeholder="${L('mindestens 6 Zeichen','at least 6 characters')}"></label>
 ${lg?'':`<label class="fl">${L('Passwort wiederholen','Repeat password')}<input class="inp" id="ap2" type="password" autocomplete="new-password" maxlength="200"></label>`}
 <p class="aerr" id="aerr" role="alert"></p><button class="big" type="submit" id="asub">${lg?L('Anmelden','Log in'):L('Konto erstellen','Create account')}</button></form>
 <div class="hint" style="margin-top:16px">${ic('info',16,2.4)}<span>${L('Uni-Demo: Nimm einen Fantasienamen und gib keine echten Gesundheitsdaten ein. Dein Passwort wird nur verschlüsselt gespeichert.','University demo: use a made-up name and do not enter real health data. Your password is only stored in encrypted form.')}</span></div>
 <div style="text-align:center;margin-top:10px"><button class="lnkbtn" data-act="guest" style="margin:auto">${L('Ohne Konto ausprobieren (nur auf diesem Gerät)','Try without an account (this device only)')}</button></div></div>`;
 show('auth');$('af').onsubmit=e=>{e.preventDefault();doAuth()};if(err)$('aerr').textContent=err;setTimeout(()=>{try{$('au').focus()}catch(e){}},60)}

/* Demo-Login für Präsentation und Test: öffnet Lena mit 3 Monaten Beispieldaten, nur auf diesem Gerät, ohne Server */
const DEMO_U='lena.demo',DEMO_H='6ae90b7f1d130e6c11b63eb0adf749ac5392317fa92c2499a9f507ec4d527a59';
async function demoPw(p){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('dexi-demo:'+p));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return''}}
function setDemo(on){API.demo=!!on;try{on?localStorage.setItem('dexi.demo','1'):localStorage.removeItem('dexi.demo')}catch(e){}}
function demoIn(){API.user=API.token=null;setDemo(true);keepSession();clearAll();unsheet();gEnd();seed90();applyUI();buildMap();mapTop();$('mapv').classList.toggle('unl',true);drawSide();show('mapv');scrollMap(focusY(S.days));mapCard();
 toast(L('Demo-Konto: Lena, 3 Monate Beispieldaten','Demo account: Lena, 3 months of example data'))}
async function doAuth(){const u=($('au').value||'').trim().toLowerCase(),p=$('ap').value||'',m=AUTHMODE,er=$('aerr'),b=$('asub');er.textContent='';
 if(!/^[a-z0-9][a-z0-9_.-]{2,23}$/.test(u)){er.textContent=L('Benutzername: 3 bis 24 Zeichen, nur Buchstaben, Zahlen, Punkt, Strich oder Unterstrich.','Username: 3 to 24 characters, only letters, numbers, dot, dash or underscore.');return}
 if(p.length<6){er.textContent=L('Passwort: mindestens 6 Zeichen.','Password: at least 6 characters.');return}
 if(m==='login'&&u===DEMO_U){if(await demoPw(p)===DEMO_H)return demoIn();er.textContent=L('Benutzername oder Passwort stimmt nicht.','Username or password is not correct.');return}
 if(!API.on){er.textContent=L('Diese Version läuft ohne Server. Hier funktioniert nur das Demo-Konto.','This version runs without a server. Only the demo account works here.');return}
 if(m==='signup'&&p!==$('ap2').value){er.textContent=L('Die beiden Passwörter sind nicht gleich.','The two passwords do not match.');return}
 b.disabled=true;b.innerHTML=`<span class="spin"></span>${L('Einen Moment','One moment')}`;
 try{const d=await api(m,'POST',{username:u,password:p});setDemo(false);API.token=d.token;API.user=d.username;keepSession();
  if(m==='signup')adopt(null,u);else adopt(d.state,u);   // neues Konto startet immer bei 0
  afterAuth();pushNow()}
 catch(e){const map={taken:L('Dieser Benutzername ist schon vergeben.','This username is already taken.'),wrong:L('Benutzername oder Passwort stimmt nicht.','Username or password is wrong.'),locked:L('Zu viele Versuche. Bitte in 10 Minuten nochmal.','Too many attempts. Please try again in 10 minutes.')};
  er.textContent=map[e.code]||L('Keine Verbindung zum Server. Bitte nochmal versuchen.','No connection to the server. Please try again.');b.disabled=false;b.textContent=m==='login'?L('Anmelden','Log in'):L('Konto erstellen','Create account')}}
function delSheet(){sheet(`<div class="ibx pu">${ic('triangle-alert',28,2)}</div><h3>${L('Konto und Daten löschen?','Delete account and data?')}</h3><p class="t">${L('Dein Konto und dein gespeicherter Fortschritt werden vom Server gelöscht. Das kann nicht rückgängig gemacht werden.','Your account and saved progress are deleted from the server. This cannot be undone.')}</p><label class="fl">${L('Zur Bestätigung dein Passwort','Your password to confirm')}<input class="inp" id="dp" type="password" autocomplete="current-password"></label><p class="aerr" id="derr" role="alert"></p><button class="big" data-act="delgo" style="background:var(--red)">${L('Endgültig löschen','Delete for good')}</button><button class="big soft" data-act="unsheet" style="margin-top:10px">${L('Abbrechen','Cancel')}</button>`)}
const accCard=()=>API.demo?`<div class="card"><h3>${L('Konto','Account')}</h3><div class="row"><span class="ib or">${ic('user',19)}</span><div><b>lena.demo</b><small>${L('Demo-Konto, nur auf diesem Gerät','Demo account, this device only')}</small></div><button class="sm soft" data-act="demoout">${L('Abmelden','Log out')}</button></div></div>`:!API.on?`<div class="card"><h3>${L('Konto','Account')}</h3><p class="fine" style="margin:0">${L('Diese Version läuft ohne Server. Dein Fortschritt bleibt nur in diesem Browser.','This version runs without a server. Your progress stays in this browser only.')}</p><button class="big soft" data-act="login" style="margin-top:12px">${L('Mit Demo-Konto anmelden','Log in with the demo account')}</button></div>`
 :API.user?`<div class="card"><h3>${L('Konto','Account')}</h3><div class="row"><span class="ib gr">${ic('user',19)}</span><div><b>${esc(API.user)}</b><small class="sync ${API.st}">${syncHTML()}</small></div><button class="sm soft" data-act="logout">${L('Abmelden','Log out')}</button></div><button class="lnkbtn mut" data-act="delacc">${L('Konto und Daten löschen','Delete account and data')}</button></div>`
 :`<div class="card"><h3>${L('Konto','Account')}</h3><p style="margin:0 0 12px;font-size:15px">${L('Du nutzt Dexi gerade ohne Konto. Mit Konto wird dein Fortschritt auf dem Server gespeichert und ist auf jedem Gerät da.','You are using Dexi without an account. With an account your progress is saved on the server and is there on any device.')}</p><button class="big" data-act="login">${L('Anmelden oder Konto erstellen','Log in or create an account')}</button></div>`;
/* Beim Start: Gibt es einen Server? Ist jemand angemeldet? */
async function health(ms){try{const c=new AbortController(),tm=setTimeout(()=>c.abort(),ms);const r=await fetch('api/health',{signal:c.signal,cache:'no-store'});clearTimeout(tm);
 if(r.status===404)return'none';let d={};try{d=await r.json()}catch(e){return r.ok?'none':'down'}return r.ok&&d.dexi?'ok':(r.status>=500?'down':'none')}catch(e){return'down'}}
/* Beim Start: Gibt es einen Server? Ist jemand angemeldet? (Der Server kann beim ersten Aufruf einige Sekunden brauchen.) */
async function boot(tries){tries=tries||0;let h=await health(12000);if(h==='down'&&tries===0)h=await health(12000);
 if(h!=='ok'){API.on=false;drawSide();
  if(h==='down'){if(tries===0)toast(L('Server gerade nicht erreichbar. Dein Fortschritt bleibt auf diesem Gerät, wir versuchen es weiter.','Server not reachable right now. Progress stays on this device; retrying.'));if(tries<5)setTimeout(()=>boot(tries+1),20000)}
  return}
 API.on=true;
 let ses=null;try{ses=JSON.parse(localStorage.getItem('dexi.session')||'null')}catch(e){}
 if(ses&&ses.token){API.token=ses.token;API.user=ses.user;
  try{const d=await api('state');adopt(d.state,ses.user);afterAuth();return}
  catch(e){if(e.status===401){API.user=API.token=null;keepSession()}
   else{const c=load();if(c)S=c;realDay();setSync('offline');applyUI();buildMap();mapTop();if(S.onb){show('mapv');scrollMap(focusY(S.days));mapCard()}return}}}
 if(cur==='splash'||cur==='onb'||(!S.onb&&cur!=='game'))authPage();else{drawSide();if(tries>0)toast(L('Server wieder erreichbar. Im Profil kannst du dich anmelden.','Server is back. You can log in from your profile.'))}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&API.user&&API.st==='saving'){clearTimeout(API.t);try{const body=JSON.stringify({state:S});fetch('api/state',{method:'PUT',keepalive:body.length<60000,headers:{'Content-Type':'application/json',Authorization:'Bearer '+API.token},body})}catch(e){}}});

/* =========================================================
   4. KARTE
   ========================================================= */
const W=390,H=2560,SP=27;
const pts=[];for(let y=H-250;y>=20;y-=5)pts.push([195+108*Math.sin((H-y)/100+.4),y]);
const D=[];{let a=SP;for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i];a+=Math.hypot(x1-x0,y1-y0);if(a>=SP){a=0;D.push([x1,y1])}}}
const FOG=D[37][1]+14;
const near=(x,y,r)=>pts.some(p=>Math.abs(p[1]-y)<r&&Math.hypot(p[0]-x,p[1]-y)<r);
const riv=[];for(let y=H+10;y>FOG+260;y-=10)riv.push([34+20*Math.sin(y/140),y]);
const LAKES=[[340,H-330,32,13],[52,H-610,26,11],[64,H-1120,30,12]];
let MAPSVG='';
function mapArt(){let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;const it=[];
 for(let i=0;i<280;i++){const y=rnd()*(H+40)-10,x=rnd()*440-25,oz=y<FOG,s=oz?20+rnd()*26:15+rnd()*22;
  if(near(x,y,s+24)||LAKES.some(l=>Math.hypot(l[0]-x,l[1]-y)<l[2]+s)||(!oz&&riv.some(p=>Math.hypot(p[0]-x,p[1]-y)<s+8)))continue;it.push({m:1,x,y,s,oz})}
 for(let c=0;c<95;c++){const cy=rnd()*H,cx=rnd()*400-5,oz=cy<FOG;if(oz&&rnd()<.75)continue;const n=3+rnd()*7;
  for(let j=0;j<n;j++){const x=cx+rnd()*56-28,y=cy+rnd()*44-22,s=4+rnd()*4;if(near(x,y,18)||riv.some(p=>Math.hypot(p[0]-x,p[1]-y)<12)||LAKES.some(l=>Math.hypot(l[0]-x,l[1]-y)<l[2]+8))continue;it.push({x,y,s,c:rnd()<.5})}}
 it.sort((a,b)=>a.y-b.y);const P=n=>n.toFixed(1);
 const g=it.map(o=>{if(!o.m)return`<path d="M${P(o.x)} ${P(o.y-o.s*2.3)}L${P(o.x-o.s)} ${P(o.y)}H${P(o.x+o.s)}Z" fill="${o.c?'#3d7352':'#4d8a5e'}"/>`;
  const{x,y,s}=o,h=s*1.15,C=o.oz?['#bdb4ae','#948a84']:['#9da79e','#7c877f'];
  let r=`<path d="M${P(x-s)} ${P(y)}L${P(x)} ${P(y-h)}L${P(x+s*.12)} ${P(y)}Z" fill="${C[0]}"/><path d="M${P(x+s*.12)} ${P(y)}L${P(x)} ${P(y-h)}L${P(x+s)} ${P(y)}Z" fill="${C[1]}"/>`;
  if(o.oz)r+=`<path d="M${P(x)} ${P(y-h)}L${P(x-s*.34)} ${P(y-h*.66)}L${P(x-s*.12)} ${P(y-h*.72)}L${P(x+s*.06)} ${P(y-h*.6)}L${P(x+s*.32)} ${P(y-h*.68)}Z" fill="#fff"/>`;return r}).join('');
 const road='M'+pts.map(p=>P(p[0])+' '+P(p[1])).join('L'),rv='M'+riv.map(p=>P(p[0])+' '+P(p[1])).join('L'),ff=(FOG/H).toFixed(3);
 const clouds=Array.from({length:12},(_,i)=>`<ellipse cx="${-20+i*38}" cy="${FOG-6+(i%3)*12}" rx="${70+(i%4)*14}" ry="${26+(i%2)*10}" fill="#fff"/>`).join('');
 MAPSVG=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2eae3"/><stop offset="${(ff*.55).toFixed(3)}" stop-color="#cbd8c0"/><stop offset="${ff}" stop-color="#b3c99d"/><stop offset="1" stop-color="#a6c98c"/></linearGradient><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f5f8f9" stop-opacity=".9"/><stop offset="1" stop-color="#f5f8f9" stop-opacity="0"/></linearGradient><filter id="bl" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="12"/></filter></defs>
 <rect width="${W}" height="${H}" fill="url(#gr)"/><path d="${rv}" stroke="#86b9e3" stroke-width="8" fill="none" stroke-linecap="round"/><path d="${rv}" stroke="#acd3f0" stroke-width="3" fill="none"/>
 ${LAKES.map(l=>`<ellipse cx="${l[0]}" cy="${l[1]}" rx="${l[2]}" ry="${l[3]}" fill="#8fc3e6"/><ellipse cx="${l[0]-4}" cy="${l[1]-2}" rx="${l[2]*.72}" ry="${l[3]*.55}" fill="#acd6f0"/>`).join('')}${g}
 <path d="${road}" stroke="#dccaa6" stroke-width="25" fill="none" stroke-linecap="round"/><path d="${road}" stroke="#f2e7d0" stroke-width="20" fill="none" stroke-linecap="round"/>
 <g id="dots"></g><g id="fog"><rect width="${W}" height="${FOG-70}" fill="#f5f8f9" opacity=".9"/><rect y="${FOG-71}" width="${W}" height="110" fill="url(#fg)"/><g filter="url(#bl)" opacity=".95">${clouds}</g></g></svg>`}
function buildMap(){const P=n=>n.toFixed(1);
 $('min').style.height=H+'px';
 $('min').innerHTML=MAPSVG+[[3,['Kemptner Hütte','Kemptner Hut']],[14,['Lechtal','Lechtal']],[30,['Zams','Zams']],[52,['Pitztal','Pitztal']],[68,['Vent','Vent']],[86,['Similaunhütte','Similaun Hut']]].map(([i,n])=>{const[x,y]=D[i];return`<span class="hut ${i>37?'oz':''}" style="left:${P(x+(x>195?-62:62))}px;top:${P(y)}px">${ic('house',12,2.5)}${LL(n)}</span>`}).join('')+
 `<span class="lockp" style="top:${FOG-24}px">${ic('lock',15,2.6)}${L('Als Nächstes die Ötztaler Alpen','Next up, the Ötztal Alps')}</span><span id="pausep"></span><div id="hiker" data-act="tab" data-v="today" role="button" aria-label="${L('Heute','Today')}"><b>${ic('person-standing',20,2.4)}</b></div>`;
 $('mapv').classList.toggle('unl',S.unl);drawDots()}
function kind(i){const h=S.hist[i-1];if(i===0||!h)return'f';return h}
function drawDots(pop){
 $('dots').innerHTML=D.map(([x,y],i)=>{const k=kind(i),c=i===pop?' pop':'';
  if(k==='f')return`<circle class="dot" cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="#e5d6b8" stroke-width="1"/>`;
  if(k==='d')return`<circle class="dot${c}" cx="${x}" cy="${y}" r="7.5" fill="#f0954a" stroke="#fff" stroke-width="2"/>`;
  const col=k==='t'?['#1a56c4','#fff',IC.plus,3.6]:['#ede8fb','#8f78d8',IC.moon,2.8];
  return`<g class="dot${c}"><circle cx="${x}" cy="${y}" r="8.5" fill="${col[0]}" stroke="#fff" stroke-width="2"/><g transform="translate(${x-5.5} ${y-5.5}) scale(.46)" fill="none" stroke="${col[1]}" stroke-width="${col[3]}" stroke-linecap="round" stroke-linejoin="round">${col[2]}</g></g>`}).join('');
 const[x,y]=D[Math.min(S.days,D.length-1)],h=$('hiker');h.style.left=x+'px';h.style.top=y+'px';
 const pp=$('pausep');if(S.pause!=null&&D[S.pause+1]){const a=D[S.pause],b=D[S.pause+1];pp.className='pausep';pp.style.left=((a[0]+b[0])/2-50)+'px';pp.style.top=((a[1]+b[1])/2)+'px';pp.textContent='Pause'}else{pp.className='';pp.textContent=''}}
const msc=$('msc');
function scrollMap(y,ms=0){y=Math.max(0,y);cancelAnimationFrame(raf);if(!ms){msc.scrollTop=y;return}const a=msc.scrollTop,t0=performance.now();const st=t=>{const k=Math.min(1,(t-t0)/ms),e=k<.5?2*k*k:1-((-2*k+2)**2)/2;msc.scrollTop=a+(y-a)*e;if(k<1)raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
let MZ=1;   // Zoom der Karte im Web-Layout
const focusY=i=>D[Math.min(i,D.length-1)][1]*MZ-msc.clientHeight*.62;
function stage(){const t=talEff();return L('Etappe ','Stage ')+t+', '+LL(VAL[t-1].n)}
function mapTop(){
 $('pdexi').innerHTML=`<img src="${MARK}" alt="">Dexi`;
 $('pdays').innerHTML=`${ic('person-standing',16,2.4)}<b id="dn">${S.days}</b> ${S.days===1?L('Tag auf deiner Reise','day on your journey'):L('Tage auf deiner Reise','days on your journey')}`;
 const w=S.wx&&WX[S.wx];
 $('r2').innerHTML=`<span class="stg">${stage()}</span>${S.heat?`<span class="wx" style="color:#d0661f">${ic('thermometer-sun',15,2.4)}${L('Hitze','Heat')}</span>`:''}${S.relapse!=null?`<span class="rest">${ic('moon',14,2.4)}${L('Ruhemodus','Rest mode')}</span>`:w?`<button class="wx" data-act="wxask">${ic(w[0],15,2.4)}${LL(w[1])}</button>`:''}`;
 $('unlb').innerHTML=`<div class="bx">${ic('lock-open',22,2.4)}</div><div><small>${L('Neuer Abschnitt freigeschaltet','New section unlocked')}</small><b>${L('Ötztaler Alpen','Ötztal Alps')}</b></div>`}
function bump(){const b=$('dn');if(b){b.classList.add('bump');setTimeout(()=>b.classList.remove('bump'),380)}}

/* Karte: Check-in und Karte unten */
const STR=[['lo',['Wenig','Low'],'😌'],['mid',['Mittel','Medium'],'😐'],['hi',['Viel','High'],'😣']];
const SLP=[['good',['Gut','Good'],'😊'],['ok',['Okay','Okay'],'😐'],['bad',['Schlecht','Poor'],'🥱']];
const WXE={sun:'☀️',cloud:'⛅',fog:'🌫️'},WXH={sun:['viel Energie','lots of energy'],cloud:['etwas Energie','some energy'],fog:['wenig Energie','little energy']};
/* Check-in: eine Hauptfrage (Wetter = Energie), zwei freiwillige Fragen. Emoji immer mit Wort, damit nichts missverständlich ist. */
function ciHTML(){const c=S.ci||{},hr=new Date().getHours(),seg=(k,arr)=>`<div class="cis emo">${arr.map(([v,n,e])=>`<button data-act="ci" data-v="${k}:${v}" class="${c[k]===v?'on':''}" aria-pressed="${c[k]===v}"><span class="em" aria-hidden="true">${e}</span>${LL(n)}</button>`).join('')}</div>`;
 return`<b class="ciq">${hr>=17?L('Wie war dein Tag?','How was your day?'):L('Wie ist dein Tag heute?','How is your day today?')}</b>
 <div class="cimain"><div class="cil">${L('Wenn dein Tag ein Wetter wäre …','If your day were weather …')}</div><div class="wxb">${Object.entries(WX).map(([k,[i,n]])=>`<button data-act="ci" data-v="wx:${k}" class="${c.wx===k?'on':''}" aria-pressed="${c.wx===k}"><span class="em" aria-hidden="true">${WXE[k]}</span><b>${LL(n)}</b><small>${LL(WXH[k])}</small></button>`).join('')}</div></div>
 <div class="ciopt"><div class="cil">${L('Stress heute','Stress today')} <span class="optl">${L('freiwillig','optional')}</span></div>${seg('st',STR)}
 <div class="cil">${L('Schlaf letzte Nacht','Sleep last night')} <span class="optl">${L('freiwillig','optional')}</span></div>${seg('sl',SLP)}</div>
 <button class="big" data-act="cidone" ${c.wx?'':'disabled'} style="margin-top:14px">${L('Challenge für heute anzeigen','Show today’s challenge')}</button>
 <div style="text-align:center;margin-top:6px"><button class="lnkbtn" data-act="ciskip" style="margin:auto">${L('Heute überspringen','Skip for today')}</button></div>
 <p class="fine" style="margin-top:6px">${L('Kommt einmal am Tag. Wenig Energie, viel Stress oder schlechter Schlaf machen die Challenge kürzer. Jeder Tag zählt.','Comes once a day. Low energy, high stress or poor sleep make the challenge shorter. Every day counts.')}</p>`}
function ciMini(){return`<button class="card cimini" data-act="ciopen"><span class="em" aria-hidden="true">⛅</span><span><b>${L('Wie ist dein Tag?','How is your day?')}</b><small>${L('Kurzer Check-in, freiwillig','Quick check-in, optional')}</small></span>${ic('chevron-right',20,2.4)}</button>`}
/* Der Check-in öffnet sich nur beim ersten Öffnen am Tag von selbst. */
function maybeCheckin(){setTimeout(()=>{if(!S.onb||S.relapse!=null||S.wx||S.dayDone||S.ciShown===(S.cal||0))return;if(!(cur==='mapv'||cur==='today'))return;if($('sheet').classList.contains('on'))return;S.ciShown=S.cal||0;save();CIS=1;sheet(ciSheet())},700)}
let CIS=0;
const ciSheet=()=>`<div class="wxq ins">${ciHTML()}</div>`;
function restOffer(){sheet(`<div class="ibx pu">${ic('moon',28,2)}</div><h3>${L('Zwei anstrengende Tage in Folge','Two demanding days in a row')}</h3><p class="t">${L('Viel Stress oder wenig Schlaf, gestern und heute. Du kannst heute einen Ruhetag nehmen, er zählt als Reisetag. Oder du machst eine sehr kurze Übung.','High stress or little sleep, yesterday and today. You can take a rest day, it counts as a journey day. Or do a very short exercise.')}</p><button class="big" data-act="restday">${L('Ruhetag nehmen','Take a rest day')}</button><button class="big soft" data-act="unsheet" style="margin-top:10px">${L('Kurze Übung machen','Do a short exercise')}</button>`)}
function mapCard(){const el=$('mcard');maybeCheckin();
 if(S.fact){el.className='';el.innerHTML=`<div class="fact" data-act="factx" role="button"><small>${ic('sparkles',14,2.4)}${L('Wusstest du schon?','Did you know?')}</small><p>${L('1991 fanden Wandernde am Similaun-Gletscher, genau auf dieser Route, Ötzi, eine 5.300 Jahre alte Gletschermumie.','In 1991, hikers found Ötzi, a 5,300-year-old iceman, near the Similaun glacier on this very route.')}</p></div>`;return}
 el.className='';
 if(S.relapse!=null){el.innerHTML=`<div class="mc"><span class="ib pu">${ic('moon',24)}</span><div><small>${L('Heute ist Ruhetag','Rest day today')}</small><b>${L('Ausruhen zählt','Resting counts')}</b></div><button class="sm soft" data-act="tab" data-v="today">${L('Ansehen','View')}</button></div>`;return}
 if(!S.hand){pickTasks();save()}
 if(S.dayDone){const open=!S.lifeDone&&info(S.life)?'life':!S.handDone&&info(S.hand)?'hand':null;
  if(open){const t=info(S[open]);el.innerHTML=`<div class="mc"><span class="ib gr">${ic('circle-check',24)}</span><div><small>${L('Tag gezählt. Bonus, wenn du magst','Day counted. Bonus if you like')}</small><b>${t.t}</b></div><button class="sm soft" data-act="tab" data-v="today">${L('Ansehen','View')}</button></div>`;return}
  el.innerHTML=`<div class="mc"><span class="ib gr">${ic('circle-check',24)}</span><div><small>${L('Heute erledigt','Done today')}</small><b>${L('Morgen geht es weiter','More tomorrow')}</b></div><button class="sm" data-act="nextday">${L('Nächster Tag (Demo)','Next day (demo)')} ›</button></div>`;return}
 const t=info(S.hand);if(!t){el.className='off';return}
 el.innerHTML=`<div class="mc"><span class="ib" style="background:${t.col}22;color:${t.col}">${ic(t.ic,24)}</span><div><small>${L('Deine Challenge heute','Today’s challenge')}</small><b>${t.t}</b></div><button class="sm" data-act="tab" data-v="today">${L('Los','Go')}</button></div>`}

/* =========================================================
   5. SCREENS
   ========================================================= */
const PAGES=['mapv','today','games','plan','prof','summ','week','onb','game','splash','auth'];
const TABPG=['mapv','today','games','plan','prof','summ','week'];
let cur='splash';
function show(id){cur=id;PAGES.forEach(p=>$(p).classList.toggle('hide',p!==id&&!(p==='mapv'&&TABPG.includes(id))));
 $('tabs').classList.toggle('off',!TABPG.includes(id));if(TABPG.includes(id))drawTabs();
 scr.classList.toggle('nav',TABPG.includes(id)||id==='game');drawSide()}
const NAV=[['mapv','mountain',['Reise','Journey']],['today','calendar-days',['Heute','Today']],['games','gamepad-2',['Spiele','Games']],['plan','clipboard-list',['Plan','Plan']],['prof','user',['Profil','Profile']]];
const navOn=()=>cur==='summ'?'plan':cur==='week'?'week':cur==='game'?(G&&G.from==='games'?'games':'today'):cur;
/* Seitenleiste im Web-Layout (Laptop) */
function drawSide(){const el=$('side');if(!el||!document.documentElement.classList.contains('web')||!S)return;const a=navOn();
 el.innerHTML=`<div class="sbrand"><img src="${MARK}" alt=""><img class="wd" src="${WORD}" alt="Dexi"></div>
 ${API.user?`<div class="suser"><span class="av">${esc(API.user.charAt(0).toUpperCase())}</span><div><b>${esc(API.user)}</b><small class="sync ${API.st}">${syncHTML()}</small></div></div>`:`<button class="snav acc" data-act="login">${ic('user',20)}${API.on?L('Anmelden','Log in'):L('Demo-Login','Demo login')}</button>`}
 ${NAV.map(([k,i,l])=>`<button class="snav ${a===k?'on':''}" data-act="tab" data-v="${k}" aria-current="${a===k}">${ic(i,20,a===k?2.4:2)}${LL(l)}</button>`).join('')}
 <button class="snav ${a==='week'?'on':''}" data-act="week">${ic('trending-up',20)}${L('Mein Fortschritt','My progress')}</button>
 <div class="ssp"></div>
 <div class="sbox"><small>${L('Schnell-Demo','Quick demo')}</small><div class="sdemo"><button data-act="persona" data-v="lena">${L('Als Lena','As Lena')}</button><button data-act="persona" data-v="jacob">${L('Als Jacob','As Jacob')}</button><button data-act="demo" data-v="tour" style="grid-column:1/-1">${L('Geführte Demo','Guided demo')}</button></div></div>
 ${langSeg()}
 <a class="snav" href="about.html">${ic('info',20)}${L('Über Dexi','About Dexi')}</a>
 <p class="sfine">${L('Uni-Prototyp. Kein Medizinprodukt.','University prototype. Not a medical device.')}</p>`}
function drawTabs(){const a=navOn()==='week'?'today':navOn();$('tabs').innerHTML=NAV.map(([k,i,l])=>`<button data-act="tab" data-v="${k}" class="${a===k?'on':''}" aria-current="${a===k}">${ic(i,24,a===k?2.4:2)}${LL(l)}</button>`).join('')}
function rerender(){document.documentElement.lang=S.lang;buildMap();mapTop();mapCard();const f={today:today,games:gamesPage,plan:plan,prof:prof,summ:summary,week:weekPage,onb:onb,splash:splash,auth:()=>authPage()}[cur];if(f)f();else if(cur==='mapv')drawTabs();drawSide()}
const langSeg=()=>`<div class="seg" role="group" aria-label="Sprache / Language"><button data-act="lang" data-v="de" class="${S.lang==='de'?'on':''}">DE</button><button data-act="lang" data-v="en" class="${S.lang==='en'?'on':''}">EN</button></div>`;

function splash(){
 $('splash').innerHTML=`<div class="art"><svg viewBox="0 0 280 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
 <linearGradient id="s1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef3"/><stop offset=".6" stop-color="#f7efe4"/><stop offset="1" stop-color="#fbf3e8"/></linearGradient>
 <linearGradient id="m1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9cfd6"/><stop offset="1" stop-color="#9aa5b1"/></linearGradient>
 <linearGradient id="m2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f9aa7"/><stop offset="1" stop-color="#6c7887"/></linearGradient>
 <linearGradient id="m3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6a5e"/><stop offset="1" stop-color="#4a5648"/></linearGradient>
 <linearGradient id="m4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4636"/><stop offset="1" stop-color="#2d3629"/></linearGradient></defs>
 <rect width="280" height="360" fill="url(#s1)"/><circle cx="122" cy="88" r="16" fill="#f6dcb8" opacity=".9"/>
 <path d="M0 200 L34 160 L52 172 L88 118 L110 140 L132 120 L170 70 L196 104 L214 92 L246 126 L280 110 V360 H0Z" fill="url(#m1)"/>
 <path d="M170 70 L180 84 L174 82 L168 92 L162 82 L156 86Z M88 118 L97 130 L92 129 L86 137 L81 129 L76 132Z" fill="#fbfbfa"/>
 <path d="M170 70 L196 104 L186 102 L176 112 L172 96Z" fill="#7e8a97" opacity=".35"/>
 <path d="M0 246 L40 206 L66 220 L104 178 L140 214 L168 188 L210 222 L246 196 L280 216 V360 H0Z" fill="url(#m2)"/>
 <path d="M104 178 L112 188 L106 187 L100 195 L96 187 L92 189Z" fill="#eef1f3"/>
 <path d="M0 286 C40 262 80 250 120 262 C160 274 200 252 240 248 C260 246 270 250 280 254 V360 H0Z" fill="url(#m3)"/>
 <path d="M0 320 C60 300 140 296 280 306 V360 H0Z" fill="url(#m4)"/>
 <path d="M30 340 C70 320 92 300 116 280 C140 262 150 236 140 214 C132 196 150 176 176 150 C196 130 200 110 196 104" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/>
 <g fill="#fff" stroke="#1a56c4" stroke-width="1.5"><circle cx="84" cy="304" r="3"/><circle cx="128" cy="270" r="3"/><circle cx="142" cy="222" r="3"/><circle cx="160" cy="168" r="3"/><circle cx="184" cy="136" r="3"/></g>
 <g transform="translate(196 104)"><line x1="0" y1="0" x2="0" y2="-18" stroke="#2d3629" stroke-width="1.5"/><path d="M0 -18 L11 -14 L0 -10Z" fill="#f0954a"/></g>
 <g transform="translate(30 340)"><g class="hk"><circle r="5" fill="#f0954a" stroke="#fff" stroke-width="2"/></g></g>
 </svg><div class="brand"><span><img class="mk" src="${MARK}" alt=""><img class="wd" src="${WORD}" alt="Dexi"></span><button class="lg" data-act="lang" data-v="${S.lang==='de'?'en':'de'}">${S.lang==='de'?'English':'Deutsch'}</button></div></div>
 <div class="txt"><h1>${L('Du hast MS.<br>Aber sie definiert<br>dich nicht.','You may have MS<br>but it does not<br>define you.')}</h1><p>${L('Eine Reise über die Alpen. Jeden Tag eine kleine Challenge für deine Hände, in deinem Tempo.','A journey across the Alps. A small challenge for your hands every day, at your own pace.')}</p><div class="sp"></div>
 <button class="big" data-act="begin">${S.onb?L('Weiter zu deiner Reise','Continue your journey'):L('Starten','Get started')}</button><button class="big soft" data-act="playnow" style="margin-top:10px">${ic('gamepad-2',20,2.2)}${L('Gleich die Spiele ausprobieren','Try the games right away')}</button><div class="demo-p"><span>${L('Schnell-Demo:','Quick demo:')}</span><button data-act="persona" data-v="lena">${L('Als Lena','As Lena')}</button><button data-act="persona" data-v="jacob">${L('Als Jacob','As Jacob')}</button><button data-act="login">${L('Anmelden','Log in')}</button></div></div>`;show('splash')}

/* Onboarding: 5 Schritte */
function onb(){const s=S.step,N=6;let h=`<div class="obh">${s>0?`<button class="back" data-act="obback" aria-label="${L('Zurück','Back')}">${ic('chevron-left',22,2.4)}</button>`:'<span></span>'}${langSeg()}</div><div class="prog">${Array.from({length:N},(_,i)=>`<i class="${i<=s?'on':''}"></i>`).join('')}</div>`;
 let ok=true;
 if(s===0){h+=`<div class="rise"><h1 class="h1">${L('Willkommen bei Dexi','Welcome to Dexi')}</h1><p class="lead">${L('Wie dürfen wir dich nennen?','What should we call you?')}</p><input class="inp" id="nm" maxlength="24" autocomplete="given-name" placeholder="${L('Dein Vorname','Your first name')}" value="${esc(S.name)}"><p class="fine">${L('Dein Name bleibt auf deinem Gerät.','Your name stays on your device.')}</p></div>`;ok=S.name.trim().length>0}
 if(s===1){h+=`<div class="rise"><h1 class="h1">${L('Lass uns dich kennenlernen','Let’s get to know you')}</h1><p class="lead">${L('Damit jede Aufgabe zu deinem Tag passt.','So every task fits your day.')}</p><div class="card"><h3>${L('Wann wurdest du diagnostiziert?','When were you diagnosed?')}</h3><div class="chips">${DIAG.map(([k,l])=>`<button class="chip ${S.diag===k?'on':''}" data-act="diag" data-v="${k}" aria-pressed="${S.diag===k}">${LL(l)}</button>`).join('')}</div></div></div>`;ok=!!S.diag}
 if(s===2){h+=`<div class="rise"><h1 class="h1">${L('Wobei wünschst du dir Unterstützung?','Where would you like support?')}</h1><p class="lead">${L('Wähle so viel du magst. Das kannst du später ändern.','Pick as many as you like. You can change this later.')}</p><div class="card"><div class="chips">${SUP.map(([k,l,i])=>`<button class="chip ${S.sup.includes(k)?'on':''}" data-act="sup" data-v="${k}" aria-pressed="${S.sup.includes(k)}">${ic(i,16,2.4)}${LL(l)}</button>`).join('')}</div>${S.sup.includes('alone')?`<div class="note">${ic('users',16,2.4)}${L('Wir zeigen dir auch MS-Communitys zum Austausch.','We will also show you MS communities to talk to.')}</div>`:''}</div></div>`;ok=S.sup.length>0}
 if(s===3){const m=MED(S.med);h+=`<div class="rise"><h1 class="h1">${L('Deine Behandlung','Your treatment')}</h1><p class="lead">${L('Welches Medikament nimmst du? Dexi plant deine Behandlungstage dann mit ein.','Which medication do you take? Dexi then plans around your treatment days.')}</p>
  <div class="selw"><select id="medsel" aria-label="${L('Medikament','Medication')}"><option value="" ${!S.med?'selected':''} disabled>${L('Medikament auswählen','Choose medication')}</option>${MEDS.map(g=>`<optgroup label="${esc(LL(g.g))}">${g.items.map(x=>`<option value="${x.id}" ${S.med===x.id?'selected':''}>${esc(medName(x))}${x.w?' ('+esc(x.w)+')':''}</option>`).join('')}</optgroup>`).join('')}</select>${ic('chevron-down',20,2.6)}</div>
  ${m?`<div class="card medbox"><h3>${L('Das plant Dexi für dich','Dexi plans this for you')}</h3><div class="row"><span class="ib">${ic(m.kind==='oral'?'pill':m.kind==='inj'?'pen-line':m.kind==='inf'?'syringe':'calendar-days',19)}</span><div><b>${esc(medName(m))}</b><small>${LL(m.freq)}</small></div></div>${m.plan.map(([i,t])=>`<div class="row"><span class="ib">${ic(IC[i]?i:'calendar-days',19)}</span><div><b>${LL(t)}</b></div></div>`).join('')}${m.hints.map(t=>`<div class="hint">${ic('info',16,2.4)}<span>${LL(t)}</span></div>`).join('')}</div>`:''}
  <div class="card"><h3>${L('Kontrolltermine','Check-ups')}</h3><div class="row"><span class="ib">${ic('stethoscope',19)}</span><div><b>${L('Neurologin','Neurologist')}</b><small>${L('alle 3 Monate','every 3 months')}</small></div><button class="tog ${S.neu?'on':''}" data-act="tg" data-v="neu" role="switch" aria-checked="${S.neu}" aria-label="${L('Neurologin','Neurologist')}"></button></div><div class="row"><span class="ib">${ic('scan',19)}</span><div><b>${L('MRT','MRI scan')}</b><small>${L('einmal im Jahr','once a year')}</small></div><button class="tog ${S.mri?'on':''}" data-act="tg" data-v="mri" role="switch" aria-checked="${S.mri}" aria-label="MRT"></button></div></div>
  <p class="fine">${L('Typische Angaben laut Fachinformation. Bitte mit deiner Neurologin abgleichen. Dexi gibt keine Therapieempfehlungen.','Typical information from the prescribing information. Please check with your neurologist. Dexi gives no treatment advice.')}</p></div>`;ok=!!S.med}
 if(s===5){h+=`<div class="rise"><h1 class="h1">${L('Letzter Schritt, ','Last step, ')}${esc(S.name)}</h1><p class="lead">${L('So funktioniert deine Reise:','This is how your journey works:')}</p><div class="card">${[['mountain',['Jeder Tag bringt dich weiter','Every day moves you forward'],['Eine echte Alpenüberquerung, Etappe für Etappe.','A real crossing of the Alps, stage by stage.']],['gamepad-2',['Eine kleine Aufgabe pro Tag','One small task a day'],['Ein Mini-Spiel oder eine Übung mit Alltagsgegenständen, nur ein paar Minuten. Erledigt, und der Tag zählt.','A mini-game or an exercise with everyday objects, just a few minutes. Done, and the day counts.']],['cloud-sun',['Dein Wetter, dein Tempo','Your weather, your pace'],['An Nebeltagen wird die Aufgabe kürzer und leichter. Sie zählt trotzdem.','On foggy days the task gets shorter and lighter. It still counts.']],['moon',['Kein Druck','No pressure'],['Ruhetage, Behandlungstage und Pausen setzen nie zurück.','Rest days, treatment days and breaks never reset anything.']]].map(([i,t,d])=>`<div class="row"><span class="ib">${ic(i,19)}</span><div><b>${LL(t)}</b><small>${LL(d)}</small></div></div>`).join('')}</div></div>`}
 if(s===4){const co=S.co||[],xm=S.xmeds||[];const sug=COMOR.filter(c=>co.includes(c[0])&&c[6]&&!xm.some(x=>x.n===LL(c[6])));
  h+=`<div class="rise"><h1 class="h1">${L('Weitere Erkrankungen?','Other conditions?')}</h1><p class="lead">${L('Viele Menschen mit MS haben noch andere Diagnosen. Dexi zeigt dir dann alle Arzttermine und Medikamente an einem Ort.','Many people with MS have other diagnoses too. Dexi then shows all your appointments and medications in one place.')}</p>
  <div class="card"><h3>${L('Begleiterkrankungen','Other conditions')}</h3>
  ${co.map(k=>{const c=COMOR.find(x=>x[0]===k);return`<div class="row"><span class="ib">${ic(c[2],19)}</span><div><b>${LL(c[1])}</b><small><span class="ok">${ic('check',13,3)}${L('Erkannt','Recognised')}</span> ${LL(c[3])}, ${LL(c[4])}</small></div><button class="xdel" data-act="codel" data-v="${k}" aria-label="${L('Entfernen','Remove')}">${ic('x',18,2.4)}</button></div>`}).join('')}
  ${(S.cox||[]).map((n,j)=>`<div class="row"><span class="ib">${ic('stethoscope',19)}</span><div><b>${esc(n)}</b><small>${L('Gespeichert, Termine trägst du selbst ein','Saved, you add appointments yourself')}</small></div><button class="xdel" data-act="coxdel" data-v="${j}" aria-label="${L('Entfernen','Remove')}">${ic('x',18,2.4)}</button></div>`).join('')}
  <div class="coin"><input class="inp" id="con" maxlength="40" autocomplete="off" placeholder="${L('z. B. Hashimoto, Asthma …','e.g. asthma, migraine …')}"><button class="sm soft" data-act="coadd" aria-label="${L('Hinzufügen','Add')}">${ic('plus',18,2.6)}</button></div>
  <div id="consug"></div></div>
  <div class="card"><h3>${L('Weitere Medikamente','Other medications')}</h3>${xm.map((x,j)=>`<div class="row"><span class="ib">${ic('pill',19)}</span><div><b>${esc(x.n)}</b><small>${L('täglich ','daily ')}${LL(XT[x.t])} ${L('um','at')} ${XT[x.t][2]}</small></div><button class="xdel" data-act="xdel" data-v="${j}" aria-label="${L('Entfernen','Remove')}">${ic('x',18,2.4)}</button></div>`).join('')}
  ${sug.length?`<div class="chips" style="margin:6px 0 10px">${sug.map(c=>`<button class="chip" data-act="xsug" data-v="${c[0]}">${ic('plus',16,2.6)}${LL(c[6])}</button>`).join('')}</div>`:''}
  <div class="xadd"><input class="inp" id="xmn" maxlength="32" placeholder="${L('Name, z. B. Vitamin D','Name, e.g. vitamin D')}"><div class="selw"><select id="xmt" aria-label="${L('Uhrzeit','Time')}">${Object.entries(XT).map(([k,v])=>`<option value="${k}">${LL(v)}</option>`).join('')}</select>${ic('chevron-down',18,2.6)}</div><button class="sm soft" data-act="xadd">${ic('plus',16,2.6)}${L('Hinzufügen','Add')}</button></div></div>
  <p class="fine">${L('Optional. Du kannst das jederzeit im Profil ändern.','Optional. You can change this any time in your profile.')}</p></div>`}
 h+=`<div class="bbar"><button class="big" data-act="obnext" ${ok?'':'disabled'} ${!S.ed&&s>=5?`data-load="1100" data-busy="${L('Deine Reise wird geplant','Planning your journey')}"`:''}>${S.ed?L('Speichern','Save'):s<5?L('Weiter','Continue'):L('Meine Reise starten','Build my journey')} ${ic('chevron-right',20,2.6)}</button></div>`;
 $('onb').innerHTML=h;$('onb').scrollTop=0;show('onb');
 const nm=$('nm');if(nm){nm.oninput=()=>{S.name=nm.value;const b=$('onb').querySelector('[data-act=obnext]');b.disabled=!S.name.trim()};nm.onkeydown=e=>{if(e.key==='Enter'&&S.name.trim())A.obnext()}}
 const ms=$('medsel');if(ms)ms.onchange=()=>{S.med=ms.value;onb()}
 const xn=$('xmn');if(xn)xn.onkeydown=e=>{if(e.key==='Enter')A.xadd()}
 const cn=$('con');if(cn){cn.oninput=()=>{const m=coMatch(cn.value).filter(c=>!S.co.includes(c[0])),q=cn.value.trim();
  $('consug').innerHTML=q.length<2?'':(m.length?`<small class="cosh">${L('Meinst du vielleicht','Did you mean')}</small>`+m.map(c=>`<button class="cos" data-act="copick" data-v="${c[0]}">${ic(c[2],17,2.4)}<span><b>${LL(c[1])}</b><small>${LL(c[3])}, ${LL(c[4])}</small></span>${ic('plus',18,2.6)}</button>`).join(''):'')+`<button class="cos" data-act="coraw">${ic('pen-line',17,2.4)}<span><b>„${esc(q)}“ ${L('so speichern','save as typed')}</b><small>${L('Termine trägst du dann selbst ein','You then add appointments yourself')}</small></span>${ic('plus',18,2.6)}</button>`};
  cn.onkeydown=e=>{if(e.key==='Enter')A.coadd()}}}

/* Heute: Tages-Challenge = 1 Handübung (Spiel oder Übung mit Alltagsgegenstand) + 1 kleine Alltagsaufgabe (60/40) */
const MIN={piano:5,marmot:4,bells:4,skater:5,pack:6,cable:4,tilt:3,yodel:3,bloom:3,twohand:3};
/* Aufgaben-Datenbank: kommt aus tasks.js (erzeugt von tools/taskdb.py) */
const TDB=window.DEXI_TASKS||[];
const TASK=id=>TDB.find(x=>x.id===id);
const IMMUN=['tysabri','ocrevus','briumvi','lemtrada','kesimpta','gilenya','zeposia','ponvory','mayzent','mavenclad'];
function tdbOk(x){if(x.proto.startsWith('geplant')||x.kat==='Behandlungstag'||x.kat==='Ruhemodus')return false;
 if(x.kat==='Spiel'&&(!GAMES[x.game]||!gOpen(x.game)))return false;
 if(x.hitze==='nein'&&S.heat)return false;if(x.hitze==='nur bei Hitze'&&!S.heat)return false;
 if(x.diag!=='alle'&&!x.diag.includes(S.diag))return false;if(x.med==='immun'&&!IMMUN.includes(S.med))return false;return true}
function tdbScore(x){const sup=x.sup==='alle'?[]:x.sup;return 2*sup.filter(k=>S.sup.includes(k)).length+(x.co||[]).filter(k=>(S.co||[]).includes(k)).length+(x.diag!=='alle'?1:0)+(x.med?1:0)}
function tdbPick(kats,not){S.used=S.used||{};const c=TDB.filter(x=>kats.includes(x.kat)&&tdbOk(x)&&x.id!==not);if(!c.length)return null;
 const v=x=>tdbScore(x)-2.5*(S.used[x.id]||0)+Math.random()*.5;c.sort((a,b)=>v(b)-v(a));const x=c[0];S.used[x.id]=(S.used[x.id]||0)+1;return x.id}
const tired=()=>S.st==='hi'||S.sl==='bad';
const lightNow=()=>S.wx==='fog'||tired()||S.gentle>0||S.level<1||!!S.light;
/* Handaufgabe: abwechselnd Mini-Spiel und Übung mit Alltagsgegenständen */
const handKats=()=>(S.cal||0)%3===1?['Handübung']:['Spiel'];
function lifeKats(){const c=(S.cal||0)%4,low=S.wx==='fog'||tired();
 if(c===3)return S.sup.includes('alone')||Math.floor((S.cal||0)/4)%2?['Austausch']:['Wissen','Organisation'];
 if(c===2)return low?['Entspannung']:['Bewegung','Entspannung'];
 if(c===1)return['Organisation','Wissen'];
 return['Entspannung']}
function pickTasks(){if(S.relapse!=null){S.hand=S.life=null;return}
 S.hand=tdbPick(handKats())||tdbPick(['Spiel','Handübung']);S.life=null;S.handDone=false;S.lifeDone=true}   // eine Aufgabe pro Tag
function repick(slot){const k=slot==='hand'?['Spiel','Handübung']:['Entspannung','Organisation','Wissen','Austausch','Bewegung'];S[slot]=tdbPick(k,S[slot])||S[slot]}
const lvlOf=k=>S.lvl&&S.lvl[k]!=null?S.lvl[k]:1;   // 0 leicht, 1 normal, 2 schwer
function stars(n,s=16){return`<span class="stars">${[1,2,3].map(i=>`<span class="${i<=n?'on':''}">${ic('star',s,2.2).replace('fill="none"',i<=n?'fill="currentColor"':'fill="none"')}</span>`).join('')}</span>`}
const KC={Handübung:'#d9792b',Bewegung:'#2f9e6e',Entspannung:'#7b6ad8',Organisation:'#b0712c',Wissen:'#4c7ff0',Austausch:'#c2549a'};
const KN={Spiel:'Game',Handübung:'Hand exercise',Bewegung:'Movement',Entspannung:'Relaxing',Organisation:'Organising',Wissen:'Good to know',Austausch:'Community'};
function info(id){const x=TASK(id);if(!x)return null;const lt=lightNow();
 if(x.game){const g=GAMES[x.game];if(!g)return null;return{x,ic:g.ic,gk:x.game,col:g.col,lab:L('Spiel, etwa ','Game, about ')+(lt?x.minL:x.min)+L(' Minuten',' minutes'),t:LL(g.n),d:LL(g.how),tr:LL(g.tr),act:'game',v:x.game,btn:L('Spielen','Play')}}
 const n=x.reps?x.reps[lt?0:lvlOf(x.id)]:null,fill=s=>n!=null?s.split('{n}').join(n):s;
 const kat=x.kat==='Handübung'?L('Handübung mit Alltagsgegenstand','Hand exercise with an everyday object'):LL([x.kat,KN[x.kat]||x.kat]);
 return{x,ic:x.ic,col:KC[x.kat]||'#2f9e6e',lab:kat+', '+(lt?x.minL:x.min)+L(' Minuten',' minutes'),t:LL(x.t),
  d:x.steps?fill(LL(x.steps).slice(0,2).join(' ')):LL(x.d),steps:x.steps?LL(x.steps).map(fill):null,tr:x.tr?LL(x.tr):null,url:x.url,
  act:x.kat==='Handübung'?'ex':x.ak==='breathe'?'lake':'done',
  btn:x.kat==='Handübung'?L('Anleitung öffnen','Open the guide'):x.ak==='breathe'?L('Starten','Start'):x.kat==='Wissen'?L('Gelesen','Got it'):L('Erledigt','Done')}}
const IG=[['#multiplesklerose','https://www.instagram.com/explore/tags/multiplesklerose/',['Beiträge von Menschen mit MS im deutschsprachigen Raum','Posts by people with MS in German-speaking countries']],['#mswarrior','https://www.instagram.com/explore/tags/mswarrior/',['Internationale MS-Community','International MS community']],['#lebenmitms','https://www.instagram.com/explore/tags/lebenmitms/',['Alltag mit MS','Everyday life with MS']]];
function tcard(slot){const id=S[slot],t=info(id);if(!t)return'';const x=t.x,done=S[slot+'Done'],hand=slot==='hand';
 let h=`<div class="tcard ${done?'done':''} ${hand?'hnd':''}"><div class="th"><span class="gico" style="background:${t.col}">${t.gk?gIcon(t.gk,hand?38:30):ic(t.ic,hand?28:22)}</span><div><small>${hand?L('1 · Hand','1 · Hand'):L('2 · Alltag','2 · Everyday')} · ${t.lab}</small><b>${t.t}</b></div>${done?`<span class="done-ck">${ic('check',22,3)}</span>`:`<button class="spk" data-act="speak" data-v="${slot}" aria-label="${L('Vorlesen','Read aloud')}">${ic('volume-2',20)}</button>`}</div>`;
 if(done)return h+'</div>';
 h+=`<p class="td">${t.d}</p>`;
 if(t.tr)h+=`<p class="trn">${ic('activity',14,2.4)}${L('Trainiert: ','Trains: ')}${t.tr}</p>`;
 if(x.track)h+=`<span class="tag bl" style="margin-bottom:10px">${x.track==='new'?L('Für den Start nach der Diagnose','For the start after diagnosis'):L('Routine für Langzeit-MS','Routine for long-term MS')}</span>`;
 if(x.safe&&x.kat!=='Handübung')h+=`<div class="hint" style="margin:0 0 10px">${ic('triangle-alert',16,2.4)}<span>${SAFE()}</span></div>`;
 if(t.url)h+=`<a class="lnk" href="${t.url}" target="_blank" rel="noopener"><span class="ib">${ic('external-link',19)}</span><div><b>${t.url.replace('https://www.','')}</b><small>${L('Öffnet im Browser','Opens in your browser')}</small></div></a>`;
 if(x.ak==='comm')h+=IG.map(([n,u,d])=>`<a class="lnk" href="${u}" target="_blank" rel="noopener"><span class="ib" style="background:#fbe7f2;color:#c2549a">${ic('camera',19)}</span><div><b>${n}</b><small>${LL(d)}</small></div>${ic('external-link',18)}</a>`).join('');
 h+=t.act==='done'?`<button class="big" data-act="done" data-v="${slot}" style="margin-top:8px"><span>${t.btn}</span></button>`
  :`<button class="big" data-act="${t.act}" data-v="${t.act==='game'?t.v:slot}" style="margin-top:8px">${t.btn}</button>`;
 h+=`<div class="trow"><button class="lnkbtn" data-act="toomuch" data-v="${slot}">${ic('moon',16,2.2)}${L('Heute zu viel?','Too much today?')}</button><button class="lnkbtn mut" data-act="skip" data-v="${slot}">${L('Überspringen (Demo)','Skip (demo)')}</button></div></div>`;
 return h}
function trialLeft(){if(!S.trialAt)return 30;return Math.max(0,30-Math.floor((Date.now()-S.trialAt)/864e5)-(S.trialShift||0))}
function trialBar(){if(S.sub||!S.onb)return'';const n=trialLeft();return`<button class="trial ${n===0?'end':''}" data-act="subsheet">${ic('sparkles',16,2.4)}<span>${n>0?L(`Testmonat: noch ${n} ${n===1?'Tag':'Tage'} kostenlos`,`Free month: ${n} ${n===1?'day':'days'} left`):L('Dein Testmonat ist vorbei. Weiter für 4,99 € im Monat','Your free month has ended. Continue for €4.99 a month')}</span>${ic('chevron-right',16,2.4)}</button>`}
function medRows(){const m=MED(S.med);return[...(m&&m.kind==='oral'?(m.times||[]).map(t=>[t,medName(m)]):[]),...(S.xmeds||[]).map(x=>[XT[x.t][2],x.n])].sort((a,b)=>a[0].localeCompare(b[0]))}
function medCard(){const m=MED(S.med),rows=medRows(),c=S.cal||0;let nx='';
 if(m&&(m.kind==='inf'||m.kind==='inj')){const a=appts().find(x=>x[0]==='syringe'||x[0]==='pen-line');if(a)nx=`<div class="row"><span class="ib">${ic(a[0],19)}</span><div><b>${a[1]}</b><small>${L('Nächster Termin: ','Next: ')}${a[2]}</small></div>${ic('bell',18)}</div>`}
 if(!rows.length&&!nx)return'';
 return`<div class="card"><h3>${L('Medikamente heute','Medication today')}</h3>${rows.map(([t,n])=>{const k=c+'|'+t+'|'+n,on=!!(S.medLog&&S.medLog[k]);return`<div class="row"><span class="ib ${on?'gr':''}">${ic(on?'check':'pill',19,on?3:2)}</span><div><b>${esc(n)}</b><small>${t}${L(' Uhr','')}</small></div><button class="sm ${on?'soft':''}" data-act="medtake" data-v="${esc(k)}" aria-pressed="${on}">${on?L('Genommen','Taken'):L('Abhaken','Mark taken')}</button></div>`}).join('')}${nx}<p class="fine">${L('Dexi erinnert dich, du entscheidest. Keine Dosierungsempfehlungen.','Dexi reminds you, you decide. No dosing advice.')}</p></div>`}
function today(){maybeCheckin();const nm=esc(S.name||'');const hr=new Date().getHours();
 const gr=hr<11?L('Guten Morgen','Good morning'):hr<18?L('Guten Tag','Good afternoon'):L('Guten Abend','Good evening');const w=S.wx&&WX[S.wx];
 let h=`<div class="greet"><div><h1 class="h1">${gr}, ${nm}</h1><p class="lead" style="margin:0">${fmtDate(0)}</p></div>${w&&S.relapse==null?`<button class="wx" data-act="wxask" style="margin-top:6px">${ic(w[0],15,2.4)}${LL(w[1])}</button>`:''}</div>`;
 h+=trialBar();
 if(S.heat)h+=`<div class="banner heat">${ic('thermometer-sun',20)}<span>${L('Heute halten wir alles kurz und kühl. Trink genug und meide die Mittagssonne.','Today we keep everything short and cool. Drink enough and avoid the midday sun.')}</span></div>`;
 if(S.relapse!=null){h+=`<div class="banner rest">${ic('moon',20)}<span>${L('Deine Aufgaben pausieren gerade. Jeder Tag zählt trotzdem auf deiner Reise.','Your tasks are paused. Every day still counts on your journey.')}</span></div>
  <div class="card"><h3>${L('Heute nur für dich','Today, just for you')}</h3><div class="gcard"><span class="gico" style="background:#7fb8ef">${ic('waves',26)}</span><div><b>${L('Ruhiger Moment am Bergsee','Calm moment at the mountain lake')}</b><small>${L('1 Minute atmen, ganz ohne Punkte','1 minute of breathing, no scores')}</small></div><button class="sm" data-act="lake">${L('Start','Start')}</button></div></div>
  ${medCard()}<button class="big soft" data-act="relend" data-load="900" data-busy="${L('Neustart wird vorbereitet','Preparing your restart')}">${L('Ich fühle mich bereit für einen sanften Neustart','I feel ready for a gentle restart')}</button>`;$('today').innerHTML=h;show('today');return}
 if(!S.wx&&!S.dayDone)h+=ciMini();
 {if(!S.hand){pickTasks();save()}
  h+=`<h2 class="sec" style="margin-top:2px">${L('Deine Challenge heute','Today’s challenge')}</h2>`;
  if(lightNow()&&!S.dayDone)h+=`<p class="fine" style="margin:-4px 2px 10px">${S.light?L('Heute in der leichteren Version. Zählt genauso.','Lighter version today. Counts just the same.'):tired()&&!S.gentle?L('Wegen Stress oder wenig Schlaf heute kürzer.','Shorter today because of stress or little sleep.'):S.gentle>0?L('Zum sanften Start ist heute alles etwas leichter.','For a gentle start, everything is a bit lighter today.'):L('Heute kürzer und leichter. Zählt genauso.','Shorter and lighter today. Counts just the same.')}</p>`;
  h+=tcard('hand')+tcard('life');
  if(S.dayDone)h+=`<div class="card daydone"><span class="tag gr">${ic('circle-check',15,2.4)}${L('Tag gezählt, dein Weg geht weiter','Day counted, your path moves on')}</span><button class="big" data-act="nextday" style="margin-top:12px">${L('Zum nächsten Tag springen (Demo)','Skip to the next day (demo)')} ${ic('chevron-right',20,2.6)}</button><p class="fine" style="margin:8px 2px 0;text-align:center">${L('Morgen beginnt automatisch ein neuer Tag mit neuen Aufgaben.','Tomorrow a new day with new tasks starts automatically.')}</p></div>`}
 h+=medCard();
 h+=`<button class="card wkln" data-act="week"><span class="ib or">${ic('trending-up',20)}</span><span><b>${L('Mein Fortschritt','My progress')}</b><small>${L('Höhenmeter, gespielte Tage, Rekorde','Metres climbed, days played, records')}</small></span>${ic('chevron-right',20,2.4)}</button>`;
 h+=`<h2 class="sec">${L('Alle Spiele zum Üben','All games for practice')}</h2><div class="ggrid">${GKEYS.map(k=>{const g=GAMES[k];return gOpen(k)?`<button class="gtile" data-act="game" data-v="${k}"><span class="gico" style="background:${g.col};width:44px;height:44px">${gIcon(k,34)}</span><b>${LL(g.n)}</b><small>${S.best[k]!=null?L('Rekord ','Best ')+S.best[k]+' ':''}${stars(S.stars[k]||0,12)}</small></button>`:`<div class="gtile lk"><span class="gico" style="background:#b9c4d0;width:44px;height:44px">${ic('lock',20)}</span><b>${LL(g.n)}</b><small>${L('Frei im ','Opens in ')}${LL(VAL[g.tal-1].n)}</small></div>`}).join('')}</div><p class="fine">${L('Neue Täler bringen neue Spiele. Bonus-Spiele zählen nicht als Tagesaufgabe. Spiele zeigen nur Punkte und persönliche Rekorde, Dexi misst keine Symptome.','New valleys bring new games. Bonus games do not count as the daily task. Games show scores and personal records only, Dexi measures no symptoms.')}</p>`;
 $('today').innerHTML=h;show('today')}
/* Spiele: alle Spiele und alle Übungen direkt zum Ausprobieren (auch die, die auf der Reise noch gesperrt sind) */
function gamesPage(){let h=`<h1 class="h1">${L('Spiele und Übungen','Games and exercises')}</h1><p class="lead">${L('Alle Mini-Spiele zum Ausprobieren. Auf der Reise werden sie Tal für Tal frei, hier kannst du jedes sofort spielen.','Every mini-game to try. On the journey they unlock valley by valley, here you can play each one straight away.')}</p>
 <div class="glist">${GKEYS.map(k=>{const g=GAMES[k];return`<button class="gbig" data-act="game" data-v="${k}"><span class="gico" style="background:${g.col}">${gIcon(k,40)}</span><span class="gt"><b>${LL(g.n)}</b><small>${LL(g.tr)}</small>${S.best[k]!=null?`<em>${L('Rekord','Best')} ${S.best[k]} ${stars(S.stars[k]||0,12)}</em>`:gOpen(k)?'':`<em class="lk">${ic('lock',12,2.6)}${L('Reise: frei im ','Journey: opens in ')}${LL(VAL[g.tal-1].n)}</em>`}</span><span class="pl">${ic('play',18,2.4)}</span></button>`}).join('')}</div>
 <h2 class="sec">${L('Übungen mit Alltagsgegenständen','Exercises with everyday objects')}</h2><p class="fine" style="margin:-4px 2px 10px">${L('Du brauchst nur Dinge, die zu Hause herumliegen.','All you need is things you have at home.')}</p>
 <div class="glist">${TDB.filter(x=>x.kat==='Handübung').map(x=>`<button class="gbig" data-act="exv" data-v="${x.id}"><span class="gico" style="background:${KC['Handübung']}">${ic(x.ic,26)}</span><span class="gt"><b>${LL(x.t)}</b><small>${LL(x.tr)}</small></span><span class="pl">${ic('chevron-right',18,2.4)}</span></button>`).join('')}</div>
 <p class="fine">${L('Spiele zeigen nur Punkte und persönliche Rekorde. Dexi misst keine Symptome.','Games show scores and personal records only. Dexi measures no symptoms.')}</p>`;
 $('games').innerHTML=h;$('games').scrollTop=0;show('games')}
/* Übung mit Alltagsgegenstand: Anleitung, Sicherheitshinweis, Platz für ein späteres Video */
let CURSLOT=null;
function exPage(slot,id){const t=info(id||S[slot]);if(!t)return;const x=t.x;const from=cur==='game'&&G?G.from:cur;gEnd();G={k:'ex',t:[],cls:[],from};CURSLOT=slot;
 const n=lightNow()?0:lvlOf(x.id);
 $('game').innerHTML=gameFrame(t.t);
 $('gb').innerHTML=`<div class="ex rise"><div class="gart sm" style="background:linear-gradient(135deg,${t.col},${shade(t.col)})">${ic(t.ic,70,1.6)}</div>
 <div class="exm"><span class="tag bl">${ic('activity',14,2.4)}${t.tr}</span><span class="tag">${[L('Leicht','Light'),L('Normal','Normal'),L('Schwer','Hard')][n]}</span><button class="spk" data-act="speak" data-v="${slot}" aria-label="${L('Vorlesen','Read aloud')}">${ic('volume-2',20)}</button></div>
 <ol class="steps">${t.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
 <div class="hint">${ic('triangle-alert',16,2.4)}<span>${SAFE()}</span></div>
 ${x.sensor?`<div class="hint pu">${ic('info',16,2.4)}<span>${L('Neue Übungsidee für den Tastsinn. Wird noch mit Ergotherapeut:innen geprüft.','New idea for the sense of touch. Still being checked with occupational therapists.')}</span></div>`:''}
 <div class="vid">${ic('play',22,2.2)}<span>${L('Hier kommt später ein kurzes Übungsvideo.','A short exercise video will go here later.')}</span></div>
 ${!slot?`<button class="big" data-act="exclose">${L('Fertig geübt','Done practising')}</button>`:S[slot+'Done']?`<span class="tag gr">${ic('circle-check',15,2.4)}${L('Heute erledigt','Done today')}</span>`:`<button class="big" data-act="exdone" data-v="${slot}"><span>${L('Geschafft','Done')}</span></button><div style="text-align:center;margin-top:6px"><button class="lnkbtn" data-act="toomuch" data-v="${slot}" style="margin:auto">${ic('moon',16,2.2)}${L('Heute zu viel?','Too much today?')}</button></div>`}</div>`;
 show('game')}
/* Rückmeldung nach jeder Übung: zu leicht / genau richtig / zu schwer */
let FBNEXT=null;
const FB=[['easy',['Zu leicht','Too easy'],['Nächstes Mal wird es etwas schwerer.','Next time it gets a bit harder.']],['ok',['Genau richtig','Just right'],['Dann bleibt es so.','Then it stays like this.']],['hard',['Zu schwer','Too hard'],['Nächstes Mal wird es leichter. Gut, dass du es sagst.','Next time it gets lighter. Good that you said so.']]];
function setLvl(k,v){S.lvl=S.lvl||{};S.lvl[k]=Math.max(0,Math.min(2,lvlOf(k)+(v==='easy'?1:v==='hard'?-1:0)));save();const o=FB.find(f=>f[0]===v);if(o)toast(LL(o[2]))}
function fbSheet(k,next){FBNEXT=next;sheet(`<h3>${L('Wie war das?','How was that?')}</h3><p class="t">${L('Danach richtet sich die Schwierigkeit beim nächsten Mal.','This sets the difficulty for next time.')}</p><div class="feel">${FB.map(([v,l])=>`<button data-act="fb" data-v="${k}:${v}">${LL(l)}</button>`).join('')}</div>`)}
function tooMuch(slot){sheet(`<div class="ibx pu">${ic('moon',28,2)}</div><h3>${L('Heute ist es zu viel?','Too much today?')}</h3><p class="t">${L('Völlig in Ordnung. Dein Fortschritt bleibt, egal was du wählst.','Completely fine. Your progress stays, whatever you choose.')}</p>
 <button class="opt" data-act="tmlight" data-v="${slot}">${L('Leichtere Version','Lighter version')}${ic('chevron-right',18,2.4)}</button>
 <button class="opt" data-act="tmswap" data-v="${slot}">${L('Andere Aufgabe','A different task')}${ic('chevron-right',18,2.4)}</button>
 <button class="opt" data-act="restday">${L('Heute Ruhetag, zählt trotzdem','Rest day today, still counts')}${ic('chevron-right',18,2.4)}</button>
 <button class="big soft" data-act="unsheet" style="margin-top:6px">${L('Doch weitermachen','Carry on')}</button>`)}
function logPrac(){S.prac=S.prac||{};const c=S.cal||0;S.prac[c]=(S.prac[c]||0)+1}
function afterDay(){if(S.days%7===0)weekly();else if(S.days%3===1)later(remind,800)}
function complete(slot){S[slot+'Done']=true;logPrac();const x=TASK(S[slot]);if(x&&x.kat==='Handübung')S.objDone=(S.objDone||0)+1;
 if(!S.dayDone){S.dayDone=true;save();toast(L('Erledigt. Deine Route geht einen Tag weiter.','Done. Your route moves on by one day.'));walkTo('d',afterDay)}
 else{save();unsheet();gEnd();today();toast(L('Bonus erledigt. Stark!','Bonus done. Nice one!'))}}
function speak(txt){try{const ss=window.speechSynthesis;if(!ss||!window.SpeechSynthesisUtterance){toast(L('Vorlesen geht in diesem Browser nicht','Read aloud is not available in this browser'));return}
 if(ss.speaking){ss.cancel();return}const u=new SpeechSynthesisUtterance(txt);u.lang=S.lang==='en'?'en-GB':'de-DE';u.rate=.95;ss.speak(u)}catch(e){toast(L('Vorlesen geht hier nicht','Read aloud is not available here'))}}
function subSheet(){sheet(`<div class="ibx">${ic('sparkles',28,2)}</div><h3>${L('Dexi weiter nutzen','Keep using Dexi')}</h3><p class="t">${L('Der erste Monat ist kostenlos. Danach kostet Dexi 4,99 € im Monat, monatlich kündbar.','The first month is free. After that Dexi costs €4.99 a month, cancel any month.')}</p>
 <div class="plan"><div><b>4,99 €</b><small>${L('pro Monat','per month')}</small></div><ul><li>${L('Tägliche Challenge und alle Spiele','Daily challenge and all games')}</li><li>${L('Alpenreise, Wochenrückblick, Zusammenfassung für Termine','Alps journey, weekly review, appointment summary')}</li><li>${L('Erinnerungen für Medikamente und Termine','Medication and appointment reminders')}</li></ul></div>
 <div class="hint" style="margin:0 0 14px">${ic('info',16,2.4)}<span>${L('Geplant: später auf Rezept als DiGA, dann zahlt die Krankenkasse.','Planned: later on prescription as a DiGA, paid by health insurance.')}</span></div>
 ${S.sub?`<span class="tag gr">${ic('circle-check',15,2.4)}${L('Abo aktiv (Demo)','Subscription active (demo)')}</span><button class="big ghost" data-act="unsub" style="margin-top:12px">${L('Abo beenden (Demo)','Cancel subscription (demo)')}</button>`:`<button class="big" data-act="subscribe" data-load="900" data-busy="${L('Wird abgeschlossen','Processing')}">${L('Abo abschließen, 4,99 € im Monat','Subscribe, €4.99 a month')}</button><button class="big soft" data-act="unsheet" style="margin-top:10px">${L('Später','Later')}</button>`}<p class="fine" style="text-align:center">${L('Demo: Es wird nichts bezahlt.','Demo: no payment is taken.')}</p>`)}

/* Plan */
function weekRow(){const last=S.hist.slice(-7);const pad=Array(7-last.length).fill(null).concat(last);const names=S.lang==='en'?['Mo','Tu','We','Th','Fr','Sa','Su']:['Mo','Di','Mi','Do','Fr','Sa','So'];
 const day=(new Date().getDay()+6)%7;return`<div class="week">${pad.map((k,i)=>`<div><span class="${k||''}">${k?ic(k==='d'?'check':k==='t'?'syringe':'moon',17,2.6):''}</span>${names[(day-6+i+7)%7]}</div>`).join('')}</div>`}
function appts(){const m=MED(S.med),r=[];
 if(m&&m.kind==='inf'&&m.every)r.push(['syringe',L('Infusion ','Infusion ')+esc(medName(m)),(m.every===28?9:41),'t']);
 if(m&&m.id==='lemtrada')r.push(['droplet',L('Blut- und Urinkontrolle','Blood and urine check'),(12)]);
 if(m&&m.kind==='inj'&&m.every)r.push(['pen-line',L('Injektion ','Injection ')+esc(medName(m)),(m.every>7?11:m.every)]);
 if(m&&m.id==='tysabri')r.push(['droplet',L('JCV-Antikörpertest','JCV antibody test'),(64)]);
 if(m&&['tecfidera','vumerity','gilenya','mavenclad','ifn'].includes(m.id))r.push(['droplet',L('Blutbild','Blood count'),(23)]);
 if(m&&m.id==='aubagio')r.push(['droplet',L('Leberwerte','Liver tests'),(23)]);
 if(S.neu)r.push(['stethoscope',L('Neurologin','Neurologist'),(34)]);
 if(S.mri)r.push(['scan',L('MRT','MRI scan'),(118)]);
 for(const c of COMOR)if((S.co||[]).includes(c[0]))r.push([c[2],LL(c[3]),c[5]]);
 (S.cox||[]).forEach((n,j)=>r.push(['stethoscope',esc(n),null]));
 r.sort((x,y)=>(x[2]??999)-(y[2]??999));
 return r.map(x=>[x[0],x[1],x[2]==null?L('Noch kein Datum','No date yet'):fmtDate(x[2])])}
function plan(){const m=MED(S.med);
 let h=`<h1 class="h1" style="margin-bottom:14px">${L('Plan','Plan')}</h1><div class="card"><h3>${L('Deine Woche','Your week')}</h3>${weekRow()}</div>`;
 {const rows=[...(m&&m.kind==='oral'?(m.times||[]).map(t=>[t,medName(m),L('MS-Therapie','MS therapy')]):[]),...(S.xmeds||[]).map(x=>[XT[x.t][2],x.n,LL(XT[x.t])])].sort((a,b)=>a[0].localeCompare(b[0]));
 if(rows.length)h+=`<div class="card"><h3>${L('Einnahme','Medication')}</h3>${rows.map(([t,n,k])=>`<div class="row"><span class="ib">${ic('pill',19)}</span><div><b>${esc(n)}</b><small>${L('täglich um','daily at')} ${t}, ${k}</small></div>${ic('bell',18)}</div>`).join('')}</div>`}
 const ap=appts();h+=`<div class="card"><h3>${L('Nächste Termine','Upcoming')}</h3>${ap.length?ap.map(([i,t,d])=>`<div class="row"><span class="ib">${ic(i,19)}</span><div><b>${t}</b><small>${d}</small></div>${ic('bell',18)}</div>`).join(''):`<p class="lead" style="margin:0">${L('Noch keine Termine.','No appointments yet.')}</p>`}</div>`;
 h+=`<button class="card" data-act="week" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left"><span class="ib or">${ic('trending-up',20)}</span><span style="flex:1"><b style="display:block;font-weight:700">${L('Mein Fortschritt','My progress')}</b><small style="color:var(--muted)">${L('Höhenmeter, gespielte Tage, Rekorde','Metres climbed, days played, records')}</small></span>${ic('chevron-right',20,2.4)}</button>`;
 h+=`<button class="card" data-act="summ" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left"><span class="ib">${ic('file-text',20)}</span><span style="flex:1"><b style="display:block;font-weight:700">${L('Zusammenfassung für deinen Termin','Summary for your appointment')}</b><small style="color:var(--muted)">${L('Die letzten 4 Wochen auf einen Blick','The last 4 weeks at a glance')}</small></span>${ic('chevron-right',20,2.4)}</button>`;
 h+=`<p class="fine">${L('Termine sind Beispiele aus deinem Medikament und deinen weiteren Erkrankungen. Du kannst sie später anpassen.','Dates are examples based on your medication and other conditions. You can adjust them later.')}</p>`;
 $('plan').innerHTML=h;show('plan')}
function summary(){const N=S.sumN===90?90:28,last=S.hist.slice(-N),cnt=k=>last.filter(x=>x===k).length,m=MED(S.med),wl=S.wxlog.slice(-N),wc=k=>wl.filter(x=>x===k).length,mx=Math.max(1,wl.length);
 const fl=S.feel.slice(-4).map(f=>({much:L('Zu viel','Too much'),ok:L('Genau richtig','Just right'),more:L('Mehr möglich','Could do more')}[f])).join(', ');
 let h=`<div class="obh"><button class="back" data-act="tab" data-v="plan" aria-label="${L('Zurück','Back')}">${ic('chevron-left',22,2.4)}</button><span></span></div><h1 class="h1">${L('Für deinen Termin','For your appointment')}</h1><p class="lead">${N===90?L('Die letzten 3 Monate.','The last 3 months.'):L('Die letzten 4 Wochen.','The last 4 weeks.')} ${L('Du entscheidest, ob du sie teilst.','You decide whether to share it.')}</p><div class="seg wide" role="group" aria-label="${L('Zeitraum','Period')}" style="margin-bottom:14px">${[[28,['4 Wochen','4 weeks']],[90,['3 Monate','3 months']]].map(([v,t])=>`<button data-act="sumn" data-v="${v}" class="${N===v?'on':''}" aria-pressed="${N===v}">${LL(t)}</button>`).join('')}</div>
 <div class="card sum"><h3>${L('Überblick','Overview')}</h3>
 <div class="kv"><span>${L('Medikament','Medication')}</span><b>${esc(medName(m))}</b></div>
 ${[...COMOR.filter(c=>(S.co||[]).includes(c[0])).map(c=>LL(c[1])),...(S.cox||[])].length?`<div class="kv"><span>${L('Weitere Erkrankungen','Other conditions')}</span><b>${esc([...COMOR.filter(c=>(S.co||[]).includes(c[0])).map(c=>LL(c[1])),...(S.cox||[])].join(', '))}</b></div>`:''}
 ${(S.xmeds||[]).length?`<div class="kv"><span>${L('Weitere Medikamente','Other medications')}</span><b>${S.xmeds.map(x=>esc(x.n)).join(', ')}</b></div>`:''}
 <div class="kv"><span>${L('Aktive Tage','Active days')}</span><b>${cnt('d')} / ${last.length||0}</b></div>
 <div class="kv"><span>${L('Ruhe- und Pausentage','Rest and break days')}</span><b>${cnt('r')+cnt('p')}</b></div>
 <div class="kv"><span>${L('Behandlungstage','Treatment days')}</span><b>${cnt('t')}</b></div>
 <div class="kv"><span>${L('Spiele gespielt (gesamt)','Games played (total)')}</span><b>${S.played||0}</b></div>
 <div class="kv"><span>${L('Wochen-Check-ins','Weekly check-ins')}</span><b>${fl||'–'}</b></div>
 <div class="kv"><span>${L('Abende mit viel Stress','Evenings with high stress')}</span><b>${ciCnt('st','hi',N)}</b></div>
 <div class="kv"><span>${L('Nächte mit schlechtem Schlaf','Nights with poor sleep')}</span><b>${ciCnt('sl','bad',N)}</b></div>
 <div class="kv"><span>${L('Ruhemodus wegen Symptomen','Rest mode due to symptoms')}</span><b>${S.relapse!=null?L('aktiv seit Tag ','active since day ')+S.relapse:S.hadRelapse?L('ja, beendet','yes, ended'):L('nein','no')}</b></div></div>
 ${wkBars(last)}${N===90?monthsHTML():''}<div class="card bars2"><h3>${L('Dein Wetter (Energie)','Your weather (energy)')}</h3>${Object.entries(WX).map(([k,[i,n]])=>`<div><span>${LL(n)}</span><i style="width:${Math.max(4,wc(k)/mx*190)}px"></i><b>${wc(k)}</b></div>`).join('')}</div>
 <button class="big" data-act="copysum" data-load="600" data-busy="${L('Wird vorbereitet','Preparing')}">${ic('copy',20,2.2)}${L('Als Text kopieren','Copy as text')}</button><div class="trow2"><button class="big soft" data-act="printsum">${ic('printer',20,2.2)}${L('Drucken / PDF','Print / PDF')}</button><button class="big soft" data-act="sharesum">${ic('share-2',20,2.2)}${L('Teilen','Share')}</button></div><p class="fine">${L('Die Zusammenfassung enthält keine Diagnose und keine Bewertung.','The summary contains no diagnosis and no rating.')}</p>`;
 $('summ').innerHTML=h;show('summ')}
function ciCnt(k,v,n){const c=S.cal||0;n=n||28;return Object.entries(S.cilog||{}).filter(([d,x])=>+d>c-n&&x[k]===v).length}
function sumText(){const N=S.sumN===90?90:28,last=S.hist.slice(-N),c=k=>last.filter(x=>x===k).length,m=MED(S.med),coT=[...COMOR.filter(c=>(S.co||[]).includes(c[0])).map(c=>LL(c[1])),...(S.cox||[])].join(', ')||'–',xmT=(S.xmeds||[]).map(x=>x.n).join(', ')||'–';
 return L(`Dexi Zusammenfassung der letzten ${N===90?'3 Monate':'4 Wochen'}\nName: ${S.name}\nMedikament: ${medName(m)}\nWeitere Erkrankungen: ${coT}\nWeitere Medikamente: ${xmT}\nAktive Tage: ${c('d')} von ${last.length}\nRuhe-/Pausentage: ${c('r')+c('p')}\nBehandlungstage: ${c('t')}\nWochen-Check-ins: ${S.feel.slice(-4).join(', ')||'–'}\nAbende mit viel Stress: ${ciCnt('st','hi',N)}\nNächte mit schlechtem Schlaf: ${ciCnt('sl','bad',N)}`,
  `Dexi summary of the last ${N===90?'3 months':'4 weeks'}\nName: ${S.name}\nMedication: ${medName(m)}\nOther conditions: ${coT}\nOther medications: ${xmT}\nActive days: ${c('d')} of ${last.length}\nRest/break days: ${c('r')+c('p')}\nTreatment days: ${c('t')}\nWeekly check-ins: ${S.feel.slice(-4).join(', ')||'–'}\nEvenings with high stress: ${ciCnt('st','hi',N)}\nNights with poor sleep: ${ciCnt('sl','bad',N)}`)}

/* Profil */
function applyUI(){scr.classList.toggle('fs1',S.fs===1);scr.classList.toggle('fs2',S.fs===2);scr.classList.toggle('hc',!!S.hc);scr.classList.toggle('ez',!!S.ez)}
const REMT=['07:00','08:00','09:00','12:00','18:00','19:00','20:00','21:00'];
function prof(){const m=MED(S.med),d=DIAG.find(x=>x[0]===S.diag);
 const PINS=[['kemptner',['Kemptner Hütte','Kemptner Hut']],['zams',['Zams','Zams']],['similaun',['Similaun','Similaun']],['vent',['Wildspitze','Wildspitze']]];
 const coT=[...COMOR.filter(c=>(S.co||[]).includes(c[0])).map(c=>LL(c[1])),...(S.cox||[])];
 let h=`<div class="prof-h"><span class="av">${esc((S.name||'?').trim().charAt(0).toUpperCase())}</span><div><b>${esc(S.name)}</b><small>${L('Seit','For')} ${S.days} ${S.days===1?L('Tag','day'):L('Tagen','days')} ${L('unterwegs','on the way')}</small></div></div>
 ${accCard()}
 <div class="card"><h3>${L('Gipfel-Pins','Summit pins')}</h3><div class="pins">${PINS.map(([k,n])=>`<div class="pin ${S.pins.includes(k)?'':'off'}"><span>${ic('flag',24,2.2)}</span>${LL(n)}</div>`).join('')}</div>
  <button class="lnk" data-act="week" style="width:100%;text-align:left;margin-top:10px"><span class="ib or">${ic('trending-up',19)}</span><div><b>${L('Mein Fortschritt','My progress')}</b><small>${L('Woche, Monat, 3 Monate','Week, month, 3 months')}</small></div>${ic('chevron-right',18,2.4)}</button></div>
 <div class="card"><h3>${L('Deine Schwerpunkte','Your focus')}</h3><div class="chips">${SUP.map(([k,l,i])=>`<button class="chip ${S.sup.includes(k)?'on':''}" data-act="psup" data-v="${k}" aria-pressed="${S.sup.includes(k)}">${ic(i,16,2.4)}${LL(l)}</button>`).join('')}</div><p class="fine">${L('Deine Schwerpunkte bestimmen, welche Aufgaben Dexi dir vorschlägt.','Your focus decides which tasks Dexi suggests.')}</p></div>
 <div class="card"><h3>${L('Gesundheit','Health')}</h3>
  <div class="row"><span class="ib">${ic('pill',19)}</span><div><b>${esc(medName(m))||'–'}</b><small>${m?LL(m.freq):''}</small></div><button class="sm soft" data-act="chmed">${L('Ändern','Change')}</button></div>
  <div class="row"><span class="ib">${ic('bell',19)}</span><div><b>${L('Tägliche Erinnerung','Daily reminder')}</b><small>${L('Morgens oder abends, wie es dir passt','Morning or evening, whatever suits you')}</small></div><span class="selw remw"><select aria-label="${L('Uhrzeit der Erinnerung','Reminder time')}" data-remt="1">${REMT.map(t=>`<option ${t===(S.remT||'20:00')?'selected':''}>${t}</option>`).join('')}</select></span></div>
  <div class="row"><span class="ib or">${ic('thermometer-sun',19)}</span><div><b>${L('Hitze-Modus','Heat mode')}</b><small>${L('Kürzere Aufgaben an heißen Tagen und nichts in der Mittagssonne','Shorter tasks on hot days and nothing in the midday sun')}</small></div><button class="tog ${S.heat?'on':''}" data-act="heat" role="switch" aria-checked="${S.heat}" aria-label="${L('Hitze-Modus','Heat mode')}"></button></div>
  <div class="row"><span class="ib pu">${ic('moon',19)}</span><div><b>${L('Neue oder stärkere Symptome?','New or worse symptoms?')}</b><small>${S.relapse!=null?L('Ruhemodus ist aktiv','Rest mode is on'):L('Startet den Ruhemodus mit sanftem Wiedereinstieg','Starts rest mode with a gentle restart')}</small></div><button class="sm soft" data-act="${S.relapse!=null?'relend':'relapse'}">${S.relapse!=null?L('Beenden','End'):L('Öffnen','Open')}</button></div>
  <div class="row"><span class="ib">${ic('stethoscope',19)}</span><div><b>${L('Weitere Erkrankungen','Other conditions')}</b><small>${coT.length?esc(coT.join(', ')):L('Keine eingetragen','None added')}${(S.xmeds||[]).length?', '+S.xmeds.length+' '+L(S.xmeds.length===1?'weiteres Medikament':'weitere Medikamente',S.xmeds.length===1?'other medication':'other medications'):''}</small></div><button class="sm soft" data-act="chco">${L('Ändern','Change')}</button></div>
  <div class="row"><span class="ib">${ic('calendar-days',19)}</span><div><b>${L('Diagnose','Diagnosis')}</b><small>${d?LL(d[1]):'–'}</small></div></div></div>
 <div class="card"><h3>${L('Abo','Subscription')}</h3><div class="row"><span class="ib">${ic('credit-card',19)}</span><div><b>${S.sub?L('Dexi-Abo aktiv','Dexi subscription active'):trialLeft()>0?L('Testmonat','Free month'):L('Testmonat beendet','Free month ended')}</b><small>${S.sub?L('4,99 € im Monat, monatlich kündbar (Demo)','€4.99 a month, cancel monthly (demo)'):L(`Noch ${trialLeft()} Tage kostenlos, danach 4,99 € im Monat`,`${trialLeft()} days left free, then €4.99 a month`)}</small></div><button class="sm soft" data-act="subsheet">${L('Ansehen','View')}</button></div></div>
 <div class="card"><h3>${L('Bedienung und Lesbarkeit','Controls and readability')}</h3>
  <div class="row st"><span class="ib">${ic('type',19)}</span><div><b>${L('Textgröße','Text size')}</b></div><div class="seg" role="group" aria-label="${L('Textgröße','Text size')}">${[0,1,2].map(i=>`<button data-act="fs" data-v="${i}" class="${(S.fs||0)===i?'on':''}" style="font-size:${13+i*3}px" aria-pressed="${(S.fs||0)===i}">A</button>`).join('')}</div></div>
  <div class="row"><span class="ib">${ic('sun',19)}</span><div><b>${L('Hoher Kontrast','High contrast')}</b></div><button class="tog ${S.hc?'on':''}" data-act="pset" data-v="hc" role="switch" aria-checked="${!!S.hc}" aria-label="${L('Hoher Kontrast','High contrast')}"></button></div>
  <div class="row"><span class="ib">${ic('hand',19)}</span><div><b>${L('Einfache Bedienung','Easy controls')}</b><small>${L('Größere Knöpfe und mehr Zeit in den Spielen','Bigger buttons and more time in games')}</small></div><button class="tog ${S.ez?'on':''}" data-act="pset" data-v="ez" role="switch" aria-checked="${!!S.ez}" aria-label="${L('Einfache Bedienung','Easy controls')}"></button></div>
  <div class="row st"><span class="ib">${ic('timer',19)}</span><div><b>${L('Spieltempo','Game speed')}</b></div><div class="seg" role="group"><button data-act="speed" data-v="normal" class="${S.speed!=='slow'?'on':''}">${L('Normal','Normal')}</button><button data-act="speed" data-v="slow" class="${S.speed==='slow'?'on':''}">${L('Langsam','Slow')}</button></div></div>
  <div class="row"><span class="ib">${ic('volume-2',19)}</span><div><b>${L('Vorlesen','Read aloud')}</b><small>${L('Tippe bei jeder Aufgabe auf den Lautsprecher','Tap the speaker on any task')}</small></div></div></div>
 <div class="card"><h3>${L('Austausch','Community')}</h3>${COMM.map(([n,de,en,u])=>`<a class="lnk" href="${u}" target="_blank" rel="noopener"><span class="ib">${ic('users',19)}</span><div><b>${n}</b><small>${L(de,en)}, ${u.replace('https://','')}</small></div>${ic('external-link',18)}</a>`).join('')}<p class="fine">${L('Dexi verlinkt nur bestehende Angebote und hat aus Datenschutzgründen keine eigene Chat-Funktion.','Dexi only links to existing services and has no chat of its own, for data protection reasons.')}</p></div>
 <div class="card"><h3>${L('Bald in Dexi','Coming soon to Dexi')}</h3>${SOON.map(([i,t])=>`<div class="row soonr"><span class="ib">${ic(i,19)}</span><div><b>${LL(t)}</b></div><span class="tag">${L('bald','soon')}</span></div>`).join('')}</div>
 <div class="card"><h3>${L('Sprache','Language')}</h3>${langSeg()}</div>
 <div class="card"><h3>${L('Über Dexi','About Dexi')}</h3><p style="margin:0 0 8px;font-size:15px">${L('Dexi ist ein Prototyp aus einem Uni-Projekt an der Universität Münster. Kein Medizinprodukt, keine medizinischen Versprechen, ersetzt keine ärztliche Beratung. Im Notfall 112.','Dexi is a prototype from a university project at the University of Münster. Not a medical device, no medical claims, does not replace medical advice. In an emergency call 112.')}</p><p class="fine">${API.user?L('Dein Fortschritt ist unter deinem Benutzernamen auf dem Dexi-Server gespeichert. Das Passwort nur verschlüsselt. Du kannst Konto und Daten jederzeit löschen.','Your progress is saved on the Dexi server under your username, the password only in encrypted form. You can delete your account and data at any time.'):L('Ohne Konto bleiben deine Daten in diesem Browser.','Without an account, your data stays in this browser.')}</p><button class="lnk" data-act="site" style="width:100%;text-align:left"><span class="ib">${ic('globe',19)}</span><div><b>${L('Zur Website','To the website')}</b><small>${L('Idee, Team und Hintergrund','Idea, team and background')}</small></div>${ic('chevron-right',18,2.4)}</button></div>
 <div class="card demo"><h3>${L('Für die Präsentation','For the presentation')}</h3>
  ${[['tour',['Geführte Demo: Lenas Geschichte','Guided demo: Lena\'s story'],'play'],['taps',[TAPS?'Tipp-Markierungen aus':'Tipp-Markierungen zeigen (für Bildschirm teilen)',TAPS?'Hide tap markers':'Show tap markers (for screen sharing)'],'circle-dot'],['p:lena',['Demo als Lena (26, neu diagnostiziert)','Demo as Lena (26, newly diagnosed)'],'user'],['p:jacob',['Demo als Jacob (38, Therapie beendet)','Demo as Jacob (38, therapy ended)'],'user'],['fwd',['Beispiel-Fortschritt laden (23 Tage)','Load example progress (23 days)'],'trending-up'],['next',['Nächster Tag','Next day'],'chevrons-right'],['treat',['Behandlungstag zeigen','Show treatment day'],'syringe'],['pause',['Nach 3 Tagen Pause zurückkommen','Return after a 3-day break'],'moon'],['week',['Wochen-Check-in','Weekly check-in'],'calendar-days'],['unlock',['Neuen Abschnitt freischalten','Unlock new section'],'lock-open'],['remind',['Erinnerung zeigen','Show reminder'],'bell'],['trial',['Testmonat fast vorbei / vorbei','Free month nearly over / over'],'credit-card'],['reset',['Alles zurücksetzen','Reset everything'],'rotate-ccw']].map(([k,l,i])=>`<button data-act="demo" data-v="${k}">${ic(IC[i]?i:'play',20)}${LL(l)}</button>`).join('')}</div>`;
 $('prof').innerHTML=h;show('prof')}
/* Meine Woche: Spielstand statt Testwerte (Mockup aus dem Business Report) */
const mOf=k=>k==='d'?180:k?60:0;
function skillLv(s){let v=0;GKEYS.forEach(k=>{if(GAMES[k].sk.includes(s))v+=((S.plays||{})[k]||0)+2*(S.stars[k]||0)});return Math.min(10,1+Math.floor(v/4))}

/* Zeitraum-Auswertung: Wochenbalken und Monat für Monat */
function wkBars(h){const wk=[];for(let i=h.length;i>0;i-=7){const w=h.slice(Math.max(0,i-7),i);if(w.length>=4)wk.unshift(w.filter(x=>x==='d').length)}
 return wk.length>1?`<div class="card wkb"><h3>${L('Aktive Tage pro Woche','Active days per week')}</h3><div class="wkrow">${wk.map((v,i)=>`<div><b>${v}</b><i style="height:${Math.max(3,v/7*70)}px"></i><span>${L('W','W')}${i+1}</span></div>`).join('')}</div></div>`:''}
function monthsHTML(){const H=S.hist.slice(-90),c=S.cal||0,n=H.length;if(n<31)return'';const off=c-n;const rows=[];
 for(let m=0;m*30<n;m++){const a=m*30,b=Math.min(n,a+30),h=H.slice(a,b),cnt=k=>h.filter(x=>x===k).length;let pr=0,fog=0,hs=0;
  for(let d=a+1;d<=b;d++){const day=off+d;pr+=(S.prac||{})[day]||0;const x=(S.cilog||{})[day];if(x&&x.wx==='fog')fog++;if(x&&x.st==='hi')hs++}
  rows.push({lab:L(`Monat ${m+1}`,`Month ${m+1}`),sub:L(`Tag ${a+1}–${b}`,`Days ${a+1}–${b}`),act:cnt('d'),len:h.length,rest:cnt('r')+cnt('p'),tr:cnt('t'),pr,fog,hs})}
 return`<div class="card mon"><h3>${L('Monat für Monat','Month by month')}</h3><div class="scroll"><table><thead><tr><th></th><th>${L('Aktiv','Active')}</th><th>${L('Ruhe','Rest')}</th><th>${L('Behandl.','Treatm.')}</th><th>${L('Geübt','Practised')}</th><th>${L('Nebel','Foggy')}</th><th>${L('Viel Stress','High stress')}</th></tr></thead><tbody>${rows.map(r=>`<tr><td class="name"><b>${r.lab}</b><small>${r.sub}</small></td><td><b>${r.act}</b>/${r.len}</td><td>${r.rest}</td><td>${r.tr}</td><td>${r.pr}</td><td>${r.fog}</td><td>${r.hs}</td></tr>`).join('')}</tbody></table></div><p class="fine">${L('Nebel und Stress aus den Check-ins. Geübt = gespielte Spiele und Übungen.','Foggy and stress come from the check-ins. Practised = games and exercises done.')}</p></div>`}
function weekPage(){const N=[7,30,90].includes(S.prN)?S.prN:7,last=S.hist.slice(-N),c=S.cal||0,loc=S.lang==='en'?'en-GB':'de-DE';
 const wk=last.reduce((a,k)=>a+mOf(k),0),tot=S.hist.reduce((a,k)=>a+mOf(k),0),nxt=1000-tot%1000,played=last.filter(k=>k==='d').length;
 const pv=Object.entries(S.prac||{}),prac=pv.filter(([d])=>+d>c-N).reduce((a,[,v])=>a+v,0),pracAll=Math.max(pv.reduce((a,[,v])=>a+v,0),S.played||0);
 const pb=(S.pb||[]).filter(p=>p.c>c-N&&GAMES[p.k]).slice(-1)[0],PL=N===7?L('diese Woche','this week'):N===30?L('in 30 Tagen','in 30 days'):L('in 3 Monaten','in 3 months');
 let h=`<div class="obh"><button class="back" data-act="tab" data-v="today" aria-label="${L('Zurück','Back')}">${ic('chevron-left',22,2.4)}</button><span></span></div><h1 class="h1">${N===7?L('Meine Woche','My week'):L('Mein Fortschritt','My progress')}</h1><p class="lead">${L('Spielstand, keine Testwerte.','Game stats, not test scores.')}</p><div class="seg wide" role="group" aria-label="${L('Zeitraum','Period')}" style="margin-bottom:14px">${[[7,['7 Tage','7 days']],[30,['30 Tage','30 days']],[90,['3 Monate','3 months']]].map(([v,t])=>`<button data-act="prn" data-v="${v}" class="${N===v?'on':''}" aria-pressed="${N===v}">${LL(t)}</button>`).join('')}</div>
 <div class="card climb"><small>${L('Geklettert ','Climbed ')}${PL}</small><b>+${wk.toLocaleString(loc)} m</b><span class="tag gr">${LL(VAL[talEff()-1].n)} ${ic('check',14,3)}</span><p>${L(`Nächster Gipfel in ${nxt.toLocaleString(loc)} m`,`Next summit in ${nxt.toLocaleString(loc)} m`)}</p>
  <svg viewBox="0 0 160 110" aria-hidden="true"><path d="M20 110 L70 30 L95 62 L118 22 L160 90 V110Z" fill="#b8cbe2"/><path d="M70 30 L80 46 L62 46Z M118 22 L127 37 L110 37Z" fill="#fff"/><path d="M0 110 C40 88 80 82 160 74 V110Z" fill="#9cc78a"/><path d="M30 104 C60 92 88 70 104 52" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/><circle cx="104" cy="50" r="7" fill="#f0954a" stroke="#fff" stroke-width="2.5"/></svg></div>
 <div class="card"><div class="kvh"><h3>${L('Tage gespielt','Days played')}</h3><b>${played} ${L('von','of')} ${N===7?7:last.length}</b></div>${N===7?weekRow():''}<p class="fine">${L('Ruhe- und Behandlungstage zählen mit und setzen nichts zurück.','Rest and treatment days count and reset nothing.')}</p></div>
 ${N>7?wkBars(last):''}${N===90?monthsHTML():''}
 ${pb?`<div class="card pbc"><span>${ic('star',28,2)}</span><div><b>${L('Neuer persönlicher Rekord!','New personal best!')}</b><small>${LL(GAMES[pb.k].n)} · ${pb.s} ${L('Punkte','points')}</small></div></div>`:''}
 <div class="card"><h3>${L('Dein Einsatz','Your effort')}</h3><div class="hl"><div><b>${prac}</b><small>${L('geübt ','practised ')}${PL}</small></div><div><b>${pracAll}</b><small>${L('insgesamt geübt','practised in total')}</small></div><div><b>${S.records}</b><small>${L('Rekorde','Records')}</small></div></div><p class="fine" style="margin-top:0">${L(`Du hast ${pracAll}-mal geübt. Das zählt mehr als jede Punktzahl.`,`You practised ${pracAll} times. That counts more than any score.`)}</p></div>
 <div class="card"><div class="row" style="padding-top:0"><div><b>${L('Meine Fähigkeiten zeigen','Show my skills')}</b><small>${L('Freiwillig. Spielstufen, keine Messwerte.','Optional. Game levels, not measurements.')}</small></div><button class="tog ${S.showSkills?'on':''}" data-act="skills" role="switch" aria-checked="${!!S.showSkills}" aria-label="${L('Fähigkeiten zeigen','Show skills')}"></button></div>${S.showSkills?Object.entries(SK).map(([k,[de,en,col]])=>{const lv=skillLv(k);return`<div class="sk"><span style="background:${col}"></span><b>${L(de,en)}</b><em>Lv ${lv}</em><i><u style="width:${lv*10}%;background:${col}"></u></i></div>`}).join(''):''}</div>
 <button class="big" data-act="tab" data-v="mapv">${L('Weiter klettern','Keep climbing')} ${ic('play',18,2.4)}</button>`;
 $('week').innerHTML=h;show('week')}

/* =========================================================
   6. MINI-GAMES
   ========================================================= */
let G=null; // laufendes Spiel {k,light,hard,inCh,t:[Timer],cls:[Aufräumen]}
function gTimer(f,ms){const id=setTimeout(f,ms);G&&G.t.push(id);return id}
function gEnd(){if(G){G.t.forEach(clearTimeout);G.t=[];if(G.cl)G.cl();(G.cls||[]).forEach(f=>{try{f()}catch(e){}});G.cls=[];cancelAnimationFrame(G.raf||0)}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}}
function gameFrame(title,score){return`<div class="gh"><button class="x" data-act="gclose" aria-label="${L('Schließen','Close')}">${ic('x',20,2.4)}</button><b>${title}</b><span class="sc" id="gsc">${score??''}</span>${G&&G.k&&GAMES[G.k]?`<button class="x hw" data-act="howto" aria-label="${L('So geht’s','How to play')}">?</button>`:''}</div><div class="gbody" id="gb"></div>`}
/* Anleitung: beim ersten Mal und etwa einmal pro Woche von selbst, sonst nur auf Knopfdruck */
const LEVELS=[[0,['Leicht','Easy']],[1,['Normal','Normal']],[2,['Schwer','Hard']]];
function howSheet(k){const g=GAMES[k];if(!g)return;sheet(`<div class="ibx" style="background:${g.col}22;color:${g.col}">${gIcon(k,30)}</div><h3>${L('So geht’s','How to play')}: ${LL(g.n)}</h3><p class="t">${LL(g.how)}</p><p class="fine">${L('Trainiert','Trains')}: ${LL(g.tr)}</p><button class="big" data-act="unsheet">${L('Verstanden','Got it')}</button>`)}
function openGame(k,light){const from=cur==='game'&&G?G.from:cur;gEnd();const g=GAMES[k],lv=lvlOf(k),lt=light??(lightNow()||lv===0);
 G={from,k,light:lt,hard:!lt&&lv===2,t:[],cls:[],inCh:!!S.hand&&!!TASK(S.hand)&&TASK(S.hand).game===k&&!S.handDone};
 $('game').innerHTML=gameFrame(LL(g.n));
 S.howSeen=S.howSeen||{};const seen=S.howSeen[k],full=seen==null||(S.cal||0)-seen>=7,lvNow=G.light?0:G.hard?2:1;
 $('gb').innerHTML=`<div class="gintro rise"><div class="gart" style="background:linear-gradient(135deg,${g.col},${shade(g.col)})">${gIcon(k,92)}</div><div class="exm"><span class="tag bl">${ic('activity',14,2.4)}${LL(g.tr)}</span><button class="spk" data-act="speak" data-v="${k}" aria-label="${L('Vorlesen','Read aloud')}">${ic('volume-2',20)}</button></div><h2>${LL(g.n)}</h2>
 ${full?`<p>${LL(g.how)}</p>`:`<button class="lnkbtn howbtn" data-act="howto">${ic('info',17,2.4)}${L('So geht’s','How to play')}</button>`}
 <div class="lvl"><span>${L('Stufe','Level')}</span><div class="seg" role="group" aria-label="${L('Stufe','Level')}">${LEVELS.map(([v,n])=>`<button data-act="glvl" data-v="${v}" class="${lvNow===v?'on':''}" aria-pressed="${lvNow===v}">${LL(n)}</button>`).join('')}</div></div>
 ${g.motion?`<div class="hint" style="margin:0 0 6px">${ic('info',16,2.4)}<span>${L('Am besten im Sitzen spielen. Im Tischmodus liegt das Handy flach und du steuerst mit dem Finger.','Best played seated. In table mode the phone lies flat and you steer with your finger.')}</span></div><div class="row" style="border:0;padding:4px 0"><div><b>${L('Tischmodus','Table mode')}</b></div><button class="tog ${S.table?'on':''}" data-act="table" role="switch" aria-checked="${!!S.table}" aria-label="${L('Tischmodus','Table mode')}"></button></div>`:''}
 ${S.best[k]!=null?`<p style="font-weight:600;color:var(--pri)">${L('Dein Rekord liegt bei','Your best is')} ${S.best[k]} ${stars(S.stars[k]||0,14)}</p>`:''}<div class="sp"></div><button class="big" data-act="gplay">${ic('play',20,2.4)}${L('Spielen','Play')}</button>${lightNow()&&lvNow===0?`<p class="fine" style="text-align:center;margin-top:10px">${L('Heute leichter, weil dein Check-in das sagt. Du kannst die Stufe ändern.','Lighter today because of your check-in. You can change the level.')}</p>`:''}</div>`;
 if(full){S.howSeen[k]=S.cal||0;save()}
 show('game')}
function shade(c){const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.round(v*.72));return'#'+[(n>>16)&255,(n>>8)&255,n&255].map(f).map(v=>v.toString(16).padStart(2,'0')).join('')}
function setScore(t){const e=$('gsc');if(e)e.textContent=t}
function finish(score,max){gEnd();const k=G.k,r=max?score/max:0,st=r>=.9?3:r>=.7?2:r>=.4?1:(score>0?1:0);
 const rec=S.best[k]==null||score>S.best[k];if(rec&&score>0){if(S.best[k]!=null){S.records++;S.pb=(S.pb||[]).concat({k,s:score,c:S.cal||0}).slice(-20)}S.best[k]=score}
 S.stars[k]=Math.max(S.stars[k]||0,st);S.played++;S.plays=S.plays||{};S.plays[k]=(S.plays[k]||0)+1;logPrac();
 const step=G.inCh;if(step)S.handDone=true;save();
 $('gb').innerHTML=`<div class="res"><div class="bigstars">${[1,2,3].map(i=>`<span style="animation-delay:${i*.15}s">${ic('star',56,1.8).replace('fill="none"',i<=st?'fill="#f3b42f"':'fill="#e8edf2"').replace('stroke="currentColor"',i<=st?'stroke="#e09a12"':'stroke="#d5dde6"')}</span>`).join('')}</div><h2>${L('Runde beendet','Round finished')}</h2><p>${score} ${L('von','of')} ${max} ${L('Punkten','points')}</p>
 ${rec&&score>0&&S.plays[k]>1?`<span class="tag" style="margin-bottom:10px">${ic('trophy',15,2.4)}${L('Neuer persönlicher Rekord','New personal best')}</span>`:''}${step?`<span class="tag bl">${ic('person-standing',15,2.4)}${S.dayDone?L('Handaufgabe geschafft','Hand task done'):L('Tagesaufgabe erledigt, ein Tag weiter','Daily task done, one day further')}</span>`:''}
 <div class="fbq"><b>${L('Wie war das?','How was that?')}</b><div class="feel" id="gfb">${FB.map(([v,l])=>`<button data-act="gfb" data-v="${v}">${LL(l)}</button>`).join('')}</div></div>
 <div class="sp"></div><div class="btns"><button class="big" data-act="${step?'daydone':'gnext'}">${step?(S.dayDone?L('Zurück zu Heute','Back to today'):L('Zur Karte','To the map')):L('Weiter','Continue')}</button><button class="big ghost" data-act="gagain">${ic('rotate-ccw',18,2.4)}${L('Nochmal','Play again')}</button></div></div>`;
 if(st>=2)[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,220,'triangle',.12),i*120))}
const GPLAY={};



/* 6.1 Fingerklavier */
GPLAY.piano=()=>{const lt=G.light,rounds=lt?[2,3,4,3]:G.hard?[4,5,6,7,6]:[3,4,5,6,5],cols=['#4c7ff0','#2fb3a0','#f0a03c','#e86a6a'],notes=[262,330,392,523];let ri=0,score=0,seq=[],inp=[],lock=true;
 $('gb').innerHTML=`<div class="rdots" id="rd"></div><div class="gst" id="gst"></div><div class="gsub" id="gsub"></div><div class="keys">${cols.map((c,i)=>`<button style="background:${c};color:${c}" data-k="${i}" aria-label="${i+1}"><span style="color:#fff">${i+1}</span></button>`).join('')}</div>`;
 const keys=[...$('gb').querySelectorAll('[data-k]')],back=()=>ri===rounds.length-1;
 const dots=()=>{$('rd').innerHTML=rounds.map((_,i)=>`<i class="${i<ri?(G.res[i]?'ok':'no'):i===ri?'cur':''}"></i>`).join('')};G.res=[];
 const lit=(i,ms)=>{keys[i].classList.add('lit');tone(notes[i],ms);gTimer(()=>keys[i].classList.remove('lit'),ms-80)};
 const round=()=>{if(ri>=rounds.length)return finish(score,rounds.length);dots();lock=true;inp=[];seq=Array.from({length:rounds[ri]},()=>Math.floor(Math.random()*4));
  $('gst').textContent=L('Hör gut zu …','Listen closely …');$('gsub').textContent=back()?L('Letzte Runde, jetzt spielst du sie rückwärts','Last round, now play it backwards'):'';
  const sp=Math.round((lt?850:G.hard?560:650)*SPD());seq.forEach((k,i)=>gTimer(()=>lit(k,sp-120),600+i*sp));
  gTimer(()=>{lock=false;$('gst').textContent=back()?L('Jetzt rückwärts','Now backwards'):L('Du bist dran','Your turn')},600+seq.length*sp)};
 keys.forEach(b=>b.addEventListener('pointerdown',e=>{if(lock)return;const k=+b.dataset.k;lit(k,300);inp.push(k);const tgt=back()?[...seq].reverse():seq,i=inp.length-1;
  if(inp[i]!==tgt[i]){lock=true;G.res[ri]=false;$('gst').textContent=L('Knapp daneben, weiter geht’s','Close, moving on');tone(180,250,'sawtooth',.08);ri++;gTimer(round,1100);return}
  if(inp.length===tgt.length){lock=true;G.res[ri]=true;score++;setScore(score);$('gst').textContent=L('Richtig','Correct');ri++;gTimer(round,900)}}));
 setScore(0);round()};

/* 6.2 Murmeltier-Alarm */
const MARMOT=(c,e)=>`<svg viewBox="0 0 60 60"><ellipse cx="30" cy="40" rx="20" ry="22" fill="${c}"/><circle cx="16" cy="18" r="6" fill="${c}"/><circle cx="44" cy="18" r="6" fill="${c}"/><ellipse cx="30" cy="27" rx="17" ry="15" fill="${c}"/><ellipse cx="30" cy="34" rx="9" ry="7" fill="${e}"/><circle cx="23" cy="24" r="2.6" fill="#1b1b1b"/><circle cx="37" cy="24" r="2.6" fill="#1b1b1b"/><ellipse cx="30" cy="30" rx="3" ry="2" fill="#5a3b2a"/><rect x="27" y="34" width="6" height="4" rx="1" fill="#fff"/></svg>`;
GPLAY.marmot=()=>{const lt=G.light,dur=lt?40000:60000,every=(lt?1150:G.hard?680:820)*SPD(),stay=(lt?1600:G.hard?950:1150)*SPD();let score=0,max=0,t0=performance.now(),run=true;
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Nur die orangen','Only the orange ones')}</div><div class="holes">${Array.from({length:9},(_,i)=>`<div class="hole" data-h="${i}"></div>`).join('')}</div>`;
 const holes=[...$('gb').querySelectorAll('.hole')],busy=new Set();
 const spawn=()=>{if(!run)return;const free=holes.map((_,i)=>i).filter(i=>!busy.has(i));if(free.length){const i=free[Math.floor(Math.random()*free.length)],good=Math.random()<.7;if(good)max++;busy.add(i);
   const m=document.createElement('button');m.className='mm';m.setAttribute('aria-label',good?'orange':'grau');m.innerHTML=good?MARMOT('#f0954a','#ffd8b5'):MARMOT('#9aa3ab','#d5dade');holes[i].appendChild(m);requestAnimationFrame(()=>m.classList.add('up'));
   let hit=false;m.addEventListener('pointerdown',()=>{if(hit)return;hit=true;m.classList.add('hit');const p=document.createElement('span');p.className='pts';
    if(good){score++;p.textContent='+1';p.style.color='#2f9e6e';tone(660,120,'triangle',.12)}else{score=Math.max(0,score-1);p.textContent=L('Ups','Oops');p.style.color='#d9534f';tone(200,160,'sawtooth',.06)}
    holes[i].appendChild(p);setScore(score);gTimer(()=>{m.classList.remove('up');p.remove()},160)});
   gTimer(()=>{m.classList.remove('up');gTimer(()=>{m.remove();busy.delete(i)},220)},stay)}
  gTimer(spawn,every*(.7+Math.random()*.6))};
 const tick=t=>{const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';if(k<1)G.raf=requestAnimationFrame(tick);else{run=false;gTimer(()=>finish(score,Math.max(1,max)),500)}};
 G.raf=requestAnimationFrame(tick);setScore(0);gTimer(spawn,500)};

/* 6.3 Kuhglocken */
const BELL=c=>`<svg viewBox="0 0 60 70"><rect x="24" y="2" width="12" height="8" rx="3" fill="#8a6a3a"/><path d="M12 54 C12 30 16 12 30 12 C44 12 48 30 48 54Z" fill="${c}"/><rect x="8" y="52" width="44" height="7" rx="3.5" fill="${shade(c)}"/><circle cx="30" cy="63" r="5" fill="#8a6a3a"/><path d="M20 24 C22 18 26 16 30 16" stroke="#fff" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/></svg>`;
GPLAY.bells=()=>{const lt=G.light,N=lt?12:20,win=(lt?2600:G.hard?1200:1600)*SPD(),cols=['#e8b13c','#d9873b','#c9a24a','#e0a35e'],notes=[392,440,494,587];let n=0,score=0,cur=-1,tm=null;
 $('gb').innerHTML=`<div class="rdots" id="rd"></div><div class="gst" id="gst">${L('Tippe die Glocke, die läutet','Tap the bell that rings')}</div><div class="bells">${cols.map((c,i)=>`<button class="bell" data-b="${i}" aria-label="${L('Glocke','Bell')} ${i+1}">${BELL(c)}</button>`).join('')}</div><p class="fine" style="text-align:center">${L('Leg am besten vier Finger nebeneinander auf die Glocken.','Rest four fingers next to each other on the bells.')}</p>`;
 const bs=[...$('gb').querySelectorAll('.bell')];G.res=[];
 const dots=()=>{$('rd').innerHTML=Array.from({length:N},(_,i)=>`<i class="${i<n?(G.res[i]?'ok':'no'):i===n?'cur':''}"></i>`).join('')};
 const next=()=>{bs.forEach(b=>b.classList.remove('lit','good','bad'));if(n>=N)return finish(score,N);dots();let k;do k=Math.floor(Math.random()*4);while(k===cur&&Math.random()<.8);cur=k;
  gTimer(()=>{bs[k].classList.add('lit');tone(notes[k],400,'triangle',.12);tm=gTimer(()=>{G.res[n]=false;n++;cur=-1;next()},win)},450)};
 bs.forEach(b=>b.addEventListener('pointerdown',()=>{const k=+b.dataset.b;if(!b.classList.contains('lit')){b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),300);return}
  clearTimeout(tm);b.classList.remove('lit');b.classList.add('good');tone(notes[k]*2,180,'sine',.1);score++;setScore(score);G.res[n]=true;n++;gTimer(next,250)}));
 setScore(0);next()};

/* 6.4 Eiskunstlauf */
GPLAY.skater=()=>{const lt=G.light,tol=lt?30:G.hard?15:20,NP=72,dur=(lt?70000:100000)*SPD(),laps=lt?1:2;let lap=0,tot=0;
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Starte am Punkt und fahr die Acht nach','Start at the dot and trace the 8')}</div><div class="ice" id="ice"><svg id="isv" viewBox="0 0 340 400" preserveAspectRatio="xMidYMid meet"></svg></div><div style="text-align:center;margin-top:10px"><button data-act="skdone" style="color:var(--pri);font-weight:600;min-height:40px">${L('Fertig','Done')}</button></div>`;
 const sv=$('isv'),cx=170,cy=200,P=Array.from({length:NP},(_,i)=>{const t=i/NP*Math.PI*2;return[cx+150*Math.sin(t)*Math.cos(t),cy+165*Math.sin(t)]});
 const d='M'+P.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join('L')+'Z';
 sv.innerHTML=`<path d="${d}" fill="none" stroke="#bfdcf6" stroke-width="${tol*2}" stroke-linejoin="round" opacity=".7"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/><g id="cps">${P.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="#9cc6ee" data-i="${i}"/>`).join('')}</g><polyline id="trail" fill="none" stroke="#1a56c4" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" points=""/><circle cx="${P[0][0]}" cy="${P[0][1]}" r="14" fill="#f0954a" opacity=".85"><animate attributeName="r" values="12;17;12" dur="1.4s" repeatCount="indefinite"/></circle>`;
 const cps=[...sv.querySelectorAll('#cps circle')],vis=new Set(),trail=[];let down=false,off=0,t0=performance.now(),ended=false;
 const loc=e=>{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(sv.getScreenCTM().inverse())};
 const mv=e=>{if(!down)return;const q=loc(e);let best=1e9;P.forEach((p,i)=>{const dd=Math.hypot(p[0]-q.x,p[1]-q.y);if(dd<best)best=dd;if(dd<tol+8&&!vis.has(i)){vis.add(i);cps[i].setAttribute('fill','#1a56c4');cps[i].setAttribute('r','4.5')}});
  if(best>tol){off++;$('gst').textContent=L('Zurück in die Spur','Back on track')}else $('gst').textContent=L('Gleichmäßig','Steady');
  trail.push(q.x.toFixed(0)+','+q.y.toFixed(0));if(trail.length>90)trail.shift();$('trail').setAttribute('points',trail.join(' '));
  const sc=Math.round((tot+vis.size)/(NP*laps)*10);setScore(sc);if(vis.size>=NP*.96){if(lap<laps-1){lap++;tot+=vis.size;vis.clear();cps.forEach(c=>{c.setAttribute('fill','#9cc6ee');c.setAttribute('r','3.2')});$('gst').textContent=L('Zweite Runde, noch einmal die Acht','Second lap, the 8 once more');tone(784,200,'triangle',.1)}else end()}};
 const end=()=>{if(ended)return;ended=true;const sc=Math.max(0,Math.round((tot+vis.size)/(NP*laps)*10)-Math.floor(off/80));finish(sc,10)};G.skend=end;
 sv.addEventListener('pointerdown',e=>{down=true;sv.setPointerCapture(e.pointerId);trail.length=0;mv(e)});sv.addEventListener('pointermove',mv);sv.addEventListener('pointerup',()=>down=false);sv.addEventListener('pointercancel',()=>down=false);
 const tick=t=>{const k=Math.min(1,(t-t0)/dur);const tb=$('tb');if(tb)tb.style.width=(100-k*100)+'%';if(k<1&&!ended)G.raf=requestAnimationFrame(tick);else end()};G.raf=requestAnimationFrame(tick);setScore(0)};

/* 6.5 Rucksack packen */
const ITEMS=[['droplet',['Trinkflasche','Water bottle']],['map',['Karte','Map']],['shirt',['Jacke','Jacket']],['apple',['Apfel','Apple']],['glasses',['Sonnenbrille','Sunglasses']],['compass',['Kompass','Compass']],['umbrella',['Schirm','Umbrella']],['camera',['Kamera','Camera']]];
GPLAY.pack=()=>{const lt=G.light,lens=lt?[2,3,4]:G.hard?[4,5,6,7]:[3,4,5,6];let r=0,score=0,max=lens.reduce((a,b)=>a+b,0);
 const round=()=>{if(r>=lens.length)return finish(score,max);const pool=[...ITEMS].sort(()=>Math.random()-.5),seq=pool.slice(0,lens[r]),grid=pool.slice(0,6).sort(()=>Math.random()-.5);let pos=0,miss=false;
  $('gb').innerHTML=`<div class="gst" id="gst">${L('Merk dir die Reihenfolge','Remember the order')}</div><div class="gsub">${L('Runde','Round')} ${r+1} / ${lens.length}</div><div class="show" id="shw"></div><div class="pack" id="pk">${seq.map(()=>'<span class="slot"></span>').join('')}</div><div class="igrid" id="ig" style="visibility:hidden">${grid.map(([i,n])=>`<button data-it="${i}">${ic(i,30,2)}${LL(n)}</button>`).join('')}</div>`;
  const sp=Math.round((lt?1300:1000)*SPD());seq.forEach(([i,n],j)=>gTimer(()=>{$('shw').innerHTML=`<div><div class="it">${ic(i,56,1.8)}</div><div class="lbl">${j+1}. ${LL(n)}</div></div>`;tone(440+j*60,150,'triangle',.08)},300+j*sp));
  gTimer(()=>{$('shw').innerHTML=`<div class="lbl" style="font-size:18px">${L('Jetzt packen','Now pack')}</div>`;$('gst').textContent=L('Tippe in der richtigen Reihenfolge','Tap in the right order');$('ig').style.visibility='visible'},300+seq.length*sp);
  $('ig').querySelectorAll('button').forEach(b=>b.addEventListener('pointerdown',()=>{if(b.classList.contains('used'))return;const want=seq[pos][0];
   if(b.dataset.it===want){b.classList.add('used');const sl=$('pk').children[pos];sl.className='';sl.innerHTML=ic(want,24,2.2);pos++;if(!miss)score++;miss=false;setScore(score);tone(620,120,'triangle',.1);
    if(pos>=seq.length){$('gst').textContent=L('Rucksack gepackt','Backpack packed');r++;gTimer(round,1000)}}
   else{miss=true;b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),320);tone(200,150,'sawtooth',.05)}}))};
 setScore(0);round()};

/* 6.6 Seilbahn */
GPLAY.cable=()=>{const lt=G.light,lo=lt?30:G.hard?44:40,hi=lt?72:G.hard?60:64,dur=lt?30000:45000;let v=0,hold=false,inb=0,dist=0,last=performance.now(),t0=last;
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Halten = fahren, Loslassen = bremsen','Hold = go, release = brake')}</div><div class="cc" id="cc" role="button" aria-label="${L('Halten zum Fahren','Hold to move')}"><svg viewBox="0 0 340 400" preserveAspectRatio="xMidYMid slice"><path d="M0 330 L70 230 L120 280 L200 150 L270 240 L340 190 V400 H0Z" fill="#b8d4ea"/><path d="M0 370 L90 300 L170 350 L260 280 L340 330 V400 H0Z" fill="#9cc29a"/><line x1="20" y1="360" x2="320" y2="60" stroke="#4a5a6a" stroke-width="2.5"/><rect x="12" y="350" width="22" height="40" fill="#6a7a8a"/><rect x="306" y="50" width="22" height="40" fill="#6a7a8a"/><g id="cab"><line x1="0" y1="0" x2="0" y2="16" stroke="#4a5a6a" stroke-width="2.5"/><rect x="-22" y="16" width="44" height="34" rx="8" fill="#e8553f"/><rect x="-16" y="22" width="13" height="12" rx="2" fill="#dff1ff"/><rect x="3" y="22" width="13" height="12" rx="2" fill="#dff1ff"/></g></svg><div class="gauge"><div class="band" style="bottom:${lo}%;height:${hi-lo}%"></div><div class="nd" id="nd" style="bottom:0"></div></div><div class="cch" id="cch">${L('Bleib im grünen Bereich','Stay in the green zone')}</div></div>`;
 const cc=$('cc');cc.addEventListener('pointerdown',e=>{hold=true;cc.setPointerCapture(e.pointerId)});['pointerup','pointercancel','pointerleave'].forEach(t=>cc.addEventListener(t,()=>hold=false));
 const tick=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;v+=hold?55*dt:-42*dt;v=Math.max(0,Math.min(100,v));const ok=v>=lo&&v<=hi;if(ok)inb+=dt;dist+=v*dt*.012;const f=dist%1.1/1.1;
  const x=20+300*f,y=360-300*f;const cab=$('cab');if(!cab)return;cab.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);$('nd').style.bottom=`calc(${v}% - 3px)`;
  $('cch').textContent=ok?L('Gleichmäßig','Steady'):v<lo?L('Etwas mehr halten','Hold a bit more'):L('Kurz loslassen','Let go briefly');$('cch').style.color=ok?'#2f9e6e':'#0b2559';
  const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';setScore(Math.round(inb/(dur/1000)*10));if(k<1)G.raf=requestAnimationFrame(tick);else finish(Math.round(inb/(dur/1000)*10),10)};
 G.raf=requestAnimationFrame(tick);setScore(0)};

/* 6.7 Kugelpfad (Tilt Trail): Neigungssensor, sonst Finger oder Pfeiltasten */
GPLAY.tilt=()=>{const lt=G.light,hd=G.hard,N=lt?5:hd?9:7,tol=lt?28:hd?16:21,dur=(lt?80:hd?55:65)*1000*SPD();
 const P=Array.from({length:140},(_,i)=>{const u=i/139;return[170+118*Math.sin(u*Math.PI*3.2),392-362*u]});
 const F=Array.from({length:N},(_,j)=>P[Math.round((j+1)*139/N)]);
 const d='M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L');
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Roll zu den Fähnchen','Roll to the flags')}</div><div class="gsub" id="gsub"></div><div class="ice tilt"><svg id="tsv" viewBox="0 0 340 420" preserveAspectRatio="xMidYMid meet"><rect width="340" height="420" fill="#d2e7c4"/><path d="${d}" fill="none" stroke="#e8d6b0" stroke-width="${tol*2}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 9"/>${F.map((f,j)=>`<g class="flg" id="fl${j}" transform="translate(${f[0].toFixed(1)} ${f[1].toFixed(1)})"><circle r="15" fill="#fff" opacity=".5"/><line y1="2" y2="-20" stroke="#5a4a3a" stroke-width="2"/><path d="M0 -20 L13 -15 L0 -10Z" fill="#f0954a"/></g>`).join('')}<circle id="ball" r="11" fill="#1a56c4" stroke="#fff" stroke-width="3"/></svg></div>`;
 const sv=$('tsv'),ball=$('ball');let x=P[0][0],y=P[0][1],vx=0,vy=0,got=0,last=performance.now(),t0=last,ended=false,mode='',b0=null,tg=null,tx=null,ty=null,down=false;const keys={};
 const setMode=m=>{if(mode===m)return;mode=m;$('gsub').textContent=m==='tilt'?L('Neig das Handy sanft','Tilt the phone gently'):L('Zieh die Kugel mit dem Finger oder nutz die Pfeiltasten','Drag the ball with your finger or use the arrow keys')};
 setMode('touch');
 const onOri=e=>{if(e.gamma==null||e.beta==null)return;if(b0==null){b0=e.beta;document.querySelector('.tilton')?.remove()}setMode('tilt');tg=[e.gamma,e.beta-b0]};
 const useTilt=()=>{window.addEventListener('deviceorientation',onOri);G.cls.push(()=>window.removeEventListener('deviceorientation',onOri))};
 let tOn=false;const startT=()=>{if(!tOn&&!ended){tOn=true;useTilt()}};
 if(!S.table&&typeof DeviceOrientationEvent!=='undefined'){askMotion().catch(()=>{}).then(()=>startT());tiltHelp(()=>mode==='tilt',startT)}
 const loc=e=>{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(sv.getScreenCTM().inverse())};
 sv.addEventListener('pointerdown',e=>{down=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}const q=loc(e);tx=q.x;ty=q.y;setMode('touch')});
 sv.addEventListener('pointermove',e=>{if(!down)return;const q=loc(e);tx=q.x;ty=q.y});
 ['pointerup','pointercancel'].forEach(t=>sv.addEventListener(t,()=>{down=false;tx=ty=null}));
 const kd=e=>{if(e.key.startsWith('Arrow')){keys[e.key]=e.type==='keydown';e.preventDefault()}};window.addEventListener('keydown',kd);window.addEventListener('keyup',kd);
 G.cls.push(()=>{window.removeEventListener('keydown',kd);window.removeEventListener('keyup',kd)});
 const near=()=>{let b=1e9;for(let i=0;i<P.length;i+=2){const dd=Math.hypot(P[i][0]-x,P[i][1]-y);if(dd<b)b=dd}return b};
 const end=()=>{if(ended)return;ended=true;finish(got,N)};
 const tick=t=>{if(ended)return;const dt=Math.min(.05,(t-last)/1000);last=t;const sp=1/SPD();let ax=0,ay=0;
  if(mode==='tilt'&&tg){ax=Math.max(-30,Math.min(30,tg[0]))*14;ay=Math.max(-30,Math.min(30,tg[1]))*14}
  if(keys.ArrowLeft)ax=-320;if(keys.ArrowRight)ax=320;if(keys.ArrowUp)ay=-320;if(keys.ArrowDown)ay=320;
  if(tx!=null){vx=(tx-x)*4;vy=(ty-y)*4;const m=Math.hypot(vx,vy),mx=170*sp;if(m>mx){vx*=mx/m;vy*=mx/m}}
  else{vx+=ax*dt*sp;vy+=ay*dt*sp;vx*=.96;vy*=.96;const m=Math.hypot(vx,vy),mx=200*sp;if(m>mx){vx*=mx/m;vy*=mx/m}}
  const dn=near();if(dn>tol){vx*=.85;vy*=.85;$('gst').textContent=L('Zurück auf den Pfad','Back onto the path')}else $('gst').textContent=L('Weiter zum nächsten Fähnchen','On to the next flag');
  x=Math.max(10,Math.min(330,x+vx*dt));y=Math.max(10,Math.min(410,y+vy*dt));ball.setAttribute('cx',x.toFixed(1));ball.setAttribute('cy',y.toFixed(1));
  if(Math.hypot(F[got][0]-x,F[got][1]-y)<18){$('fl'+got).classList.add('got');got++;setScore(got);tone(620+got*40,140,'triangle',.1);if(got>=N)return end()}
  const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';if(k>=1)return end();G.raf=requestAnimationFrame(tick)};
 ball.setAttribute('cx',x);ball.setAttribute('cy',y);setScore(0);G.raf=requestAnimationFrame(tick)};

/* Neigen: Hilfe, wenn nach kurzer Zeit keine Sensordaten kommen (iPhone-Erlaubnis, gesperrter Browser) */
function askMotion(){const P=[];try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function')P.push(DeviceOrientationEvent.requestPermission());if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function')P.push(DeviceMotionEvent.requestPermission())}catch(e){}
 return P.length?Promise.all(P).then(r=>r.every(v=>v==='granted')):Promise.resolve(true)}
function tiltHelp(got,start){if(S.table)return;const k=G.k,t=setTimeout(()=>{if(G.k!==k||got()||!$('gb'))return;
 const b=document.createElement('button');b.className='sm tilton';b.innerHTML=`${ic('compass',16,2.4)} ${L('Neigen einschalten','Turn on tilt')}`;$('gb').appendChild(b);
 b.addEventListener('click',()=>{askMotion().catch(()=>false).then(ok=>{start();setTimeout(()=>{if(got()){b.remove();return}
  b.disabled=true;b.innerHTML=ok?L('Dieser Browser liefert keine Neigung. Öffne die Dexi-Website direkt am Handy (nicht in der Vorschau).','This browser sends no tilt data. Open the Dexi website directly on your phone (not in a preview).'):L('Neigen ist blockiert. iPhone: Einstellungen › Apps › Safari › „Bewegung & Ausrichtung“ an. Android: in Chrome bei den Website-Einstellungen „Bewegungssensoren“ erlauben. Dann neu laden.','Tilt is blocked. iPhone: Settings › Apps › Safari › turn on Motion & Orientation Access. Android: allow Motion sensors in Chrome site settings. Then reload.')},1500)}).catch(()=>{})})},1800);G.cls.push(()=>clearTimeout(t))}

/* 6.7b Alpen-Flipper: Tippen (Flipper), Neigen (lenken), Schütteln (Schubs) */
GPLAY.pinball=()=>{const lt=G.light,hd=G.hard,N=lt?8:hd?16:12,dur=(lt?90:hd?70:80)*1000*SPD(),lives0=lt?5:hd?3:4,grav=(lt?190:hd?300:240)/SPD();
 const BMP=[[105,140,22],[235,140,22],[170,225,20],[80,265,14],[260,265,14]];
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Triff die Glocken','Hit the bells')}</div><div class="gsub" id="gsub">${L('Links oder rechts tippen zum Flippern','Tap left or right to flip')}</div>
 <div class="ice pin"><svg id="psv" viewBox="0 0 340 470" preserveAspectRatio="xMidYMid meet" style="touch-action:none">
 <rect width="340" height="470" rx="18" fill="#1f3a5f"/><path d="M0 0h340v470H0z" fill="url(#pg)" opacity=".35"/><defs><radialGradient id="pg" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#7fb2ff"/><stop offset="1" stop-color="#1f3a5f" stop-opacity="0"/></radialGradient></defs>
 <path d="M20 330L98 398M320 330L242 398" stroke="#9fb9da" stroke-width="6" stroke-linecap="round"/>
 ${BMP.map(([x,y,r],i)=>`<g id="bm${i}" class="bmp"><circle cx="${x}" cy="${y}" r="${r}" fill="${i%2?'#06d6a0':'#ffd166'}" stroke="#fff" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*.42}" fill="#fff" opacity=".55"/></g>`).join('')}
 <line id="fL" x1="98" y1="398" x2="160" y2="420" stroke="#ff8fa3" stroke-width="13" stroke-linecap="round"/><line id="fR" x1="242" y1="398" x2="180" y2="420" stroke="#ff8fa3" stroke-width="13" stroke-linecap="round"/>
 <circle id="pb" r="10" fill="#fff" stroke="#24304a" stroke-width="2"/><text id="plv" x="320" y="34" text-anchor="end" fill="#fff" font-size="15" font-weight="700"></text></svg></div>
 <div class="pinbtns"><button class="sm soft" data-pin="L" aria-label="${L('Linker Flipper','Left flipper')}">◀ ${L('Links','Left')}</button><button class="sm" data-pin="N">${L('Schubs','Nudge')}</button><button class="sm soft" data-pin="R" aria-label="${L('Rechter Flipper','Right flipper')}">${L('Rechts','Right')} ▶</button></div>`;
 const sv=$('psv'),ball=$('pb');const cool=[];let x=170,y=60,vx=(Math.random()-.5)*120,vy=0,hits=0,lives=lives0,last=performance.now(),t0=last,ended=false,tgx=0,nudgeAt=0;
 const fl={L:{up:false,t:0,px:98,py:398,dir:1},R:{up:false,t:0,px:242,py:398,dir:-1}};
 const tip=f=>{const a=(f.up?-28:22)*Math.PI/180,len=68;return[f.px+f.dir*len*Math.cos(a),f.py+len*Math.sin(a)]};
 const drawF=()=>{['L','R'].forEach(k=>{const f=fl[k],[tx,ty]=tip(f),el=$('f'+k);el.setAttribute('x2',tx.toFixed(1));el.setAttribute('y2',ty.toFixed(1))})};
 const flip=(k,on)=>{const f=fl[k];if(on&&!f.up){f.t=performance.now();tone(300,60,'square',.05)}f.up=on;drawF()};
 const nudge=()=>{const t=performance.now();if(t-nudgeAt<900)return;nudgeAt=t;vy-=260;vx+=(Math.random()-.5)*160;$('gsub').textContent=L('Schubs!','Nudge!');tone(180,120,'sawtooth',.05)};
 const lv=()=>{$('plv').textContent='●'.repeat(Math.max(0,lives))};lv();drawF();
 // Tippen: linke oder rechte Hälfte
 const side=e=>{const r=sv.getBoundingClientRect();return e.clientX<r.left+r.width/2?'L':'R'},ptr={};
 sv.addEventListener('pointerdown',e=>{const k=side(e);ptr[e.pointerId]=k;flip(k,true);e.preventDefault()});
 ['pointerup','pointercancel','pointerleave'].forEach(t=>sv.addEventListener(t,e=>{const k=ptr[e.pointerId];if(k){delete ptr[e.pointerId];if(!Object.values(ptr).includes(k))flip(k,false)}}));
 document.querySelectorAll('[data-pin]').forEach(b=>{const k=b.dataset.pin;if(k==='N'){b.addEventListener('click',nudge);return}
  b.addEventListener('pointerdown',e=>{e.preventDefault();flip(k,true)});['pointerup','pointercancel','pointerleave'].forEach(t=>b.addEventListener(t,()=>flip(k,false)))});
 const kd=e=>{const on=e.type==='keydown';if(['ArrowLeft','a','A'].includes(e.key)){flip('L',on);e.preventDefault()}else if(['ArrowRight','l','L'].includes(e.key)){flip('R',on);e.preventDefault()}else if(e.key===' '&&on){nudge();e.preventDefault()}};
 window.addEventListener('keydown',kd);window.addEventListener('keyup',kd);G.cls.push(()=>{window.removeEventListener('keydown',kd);window.removeEventListener('keyup',kd)});
 // Neigen und Schütteln
 let gotO=false,sOn=false;const onOri=e=>{if(e.gamma!=null){if(!gotO)document.querySelector('.tilton')?.remove();gotO=true;tgx=Math.max(-25,Math.min(25,e.gamma))}};
 const onMot=e=>{const a=e.acceleration;if(!a||a.x==null)return;if(Math.hypot(a.x,a.y,a.z)>13)nudge()};
 const useSensors=()=>{if(sOn||ended)return;sOn=true;window.addEventListener('deviceorientation',onOri);window.addEventListener('devicemotion',onMot);G.cls.push(()=>{window.removeEventListener('deviceorientation',onOri);window.removeEventListener('devicemotion',onMot)})};
 if(!S.table){askMotion().catch(()=>{}).then(()=>useSensors());tiltHelp(()=>gotO,useSensors)}
 const seg=(ax,ay,bx,by,kick)=>{const dx=bx-ax,dy=by-ay,L2=dx*dx+dy*dy;let u=((x-ax)*dx+(y-ay)*dy)/L2;u=Math.max(0,Math.min(1,u));const cx=ax+u*dx,cy=ay+u*dy,ddx=x-cx,ddy=y-cy,d=Math.hypot(ddx,ddy);
  if(d<16&&d>0){const nx=ddx/d,ny=ddy/d,vn=vx*nx+vy*ny;x=cx+nx*16;y=cy+ny*16;if(vn<0){vx-=1.7*vn*nx;vy-=1.7*vn*ny}if(kick){vy-=kick*(.6+u*.6);vx+=nx*kick*.35}return true}return false};
 const end=()=>{if(ended)return;ended=true;finish(hits,N)};
 const tick=t=>{if(ended)return;const dt=Math.min(.033,(t-last)/1000);last=t;
  vy+=grav*dt;vx+=tgx*9*dt;vx*=.995;const m=Math.hypot(vx,vy),mx=620/SPD();if(m>mx){vx*=mx/m;vy*=mx/m}
  x+=vx*dt;y+=vy*dt;
  if(x<20){x=20;vx=Math.abs(vx)*.8}if(x>320){x=320;vx=-Math.abs(vx)*.8}if(y<20){y=20;vy=Math.abs(vy)*.8}
  seg(20,330,98,398,0);seg(320,330,242,398,0);
  ['L','R'].forEach(k=>{const f=fl[k],[tx,ty]=tip(f),fresh=f.up&&t-f.t<160;seg(f.px,f.py,tx,ty,fresh?(lt?430:520):0)});
  BMP.forEach(([bx,by,r],i)=>{const dx=x-bx,dy=y-by,d=Math.hypot(dx,dy);if(d<r+10){const nx=dx/d,ny=dy/d,vn=vx*nx+vy*ny;x=bx+nx*(r+10);y=by+ny*(r+10);if(vn<0){vx-=2*vn*nx;vy-=2*vn*ny}vx*=1.04;vy*=1.04;
   if(t-(cool[i]||0)<350)return;cool[i]=t;hits++;setScore(hits);tone(520+i*70,110,'triangle',.09);const g=$('bm'+i);g.classList.remove('hit');void g.getBBox();g.classList.add('hit');$('gst').textContent=hits>=N?L('Geschafft!','Done!'):L('Treffer! Noch ','Hit! ')+(N-hits)+L('',' to go');if(hits>=N)return end()}});
  if(ended)return;
  if(y>480){lives--;lv();if(lives<=0)return end();x=170;y=60;vx=(Math.random()-.5)*120;vy=0;$('gsub').textContent=L('Neue Kugel','New ball')}
  ball.setAttribute('cx',x.toFixed(1));ball.setAttribute('cy',y.toFixed(1));
  const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';if(k>=1)return end();G.raf=requestAnimationFrame(tick)};
 ball.setAttribute('cx',x);ball.setAttribute('cy',y);setScore(0);G.raf=requestAnimationFrame(tick)};

/* Gemeinsame Neige-Steuerung für die Bewegungsspiele: Sensor, Finger (Ziehen) oder Pfeiltasten.
   ax()/ay() liefern -1..1. Ohne Sensor: Fingerposition relativ zur Mitte des Feldes. */
function tiltIn(sv,txtT,txtF){const o={mode:'',tg:null,b0:null,fx:null,fy:null,keys:{},raw:null};
 const setMode=m=>{if(o.mode===m)return;o.mode=m;const e=$('gsub');if(e)e.textContent=m==='tilt'?LL(txtT):LL(txtF)};setMode('touch');
 const onOri=e=>{if(e.gamma==null||e.beta==null)return;if(o.b0==null){o.b0=e.beta;document.querySelector('.tilton')?.remove()}setMode('tilt');o.tg=[e.gamma,e.beta-o.b0];o.raw=[e.gamma,e.beta]};
 let on=false;const start=()=>{if(on)return;on=true;window.addEventListener('deviceorientation',onOri);G.cls.push(()=>window.removeEventListener('deviceorientation',onOri))};
 if(!S.table&&typeof DeviceOrientationEvent!=='undefined'){askMotion().catch(()=>{}).then(start);tiltHelp(()=>o.mode==='tilt',start)}
 const loc=e=>{const r=sv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1]};let down=false;
 sv.addEventListener('pointerdown',e=>{down=true;try{sv.setPointerCapture(e.pointerId)}catch(_){}[o.fx,o.fy]=loc(e);if(o.mode!=='tilt')setMode('touch');e.preventDefault()});
 sv.addEventListener('pointermove',e=>{if(down)[o.fx,o.fy]=loc(e)});
 ['pointerup','pointercancel'].forEach(t=>sv.addEventListener(t,()=>{down=false;o.fx=o.fy=null}));
 const kd=e=>{if(e.key.startsWith('Arrow')){o.keys[e.key]=e.type==='keydown';e.preventDefault()}};window.addEventListener('keydown',kd);window.addEventListener('keyup',kd);
 G.cls.push(()=>{window.removeEventListener('keydown',kd);window.removeEventListener('keyup',kd)});
 const cl=v=>Math.max(-1,Math.min(1,v));
 o.ax=(sens=25)=>{if(o.keys.ArrowLeft)return-1;if(o.keys.ArrowRight)return 1;if(o.fx!=null)return cl(o.fx*1.3);return o.mode==='tilt'&&o.tg?cl(o.tg[0]/sens):0};
 o.ay=(sens=25)=>{if(o.keys.ArrowUp)return-1;if(o.keys.ArrowDown)return 1;if(o.fy!=null)return cl(o.fy*1.3);return o.mode==='tilt'&&o.tg?cl(o.tg[1]/sens):0};
 o.active=()=>o.mode==='tilt'||o.fx!=null||Object.values(o.keys).some(Boolean);
 return o}

/* 6.7c Lawine ausweichen: nach links und rechts neigen, Schneebällen ausweichen */
GPLAY.avalanche=()=>{const lt=G.light,hd=G.hard,N=lt?18:hd?32:25,dur=(lt?70:hd?55:60)*1000*SPD(),lives0=lt?5:hd?3:4,fall=(lt?120:hd?190:150)/SPD();
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Weich den Schneebällen aus','Dodge the snowballs')}</div><div class="gsub" id="gsub"></div>
 <div class="ice ava"><svg id="asv" viewBox="0 0 340 420" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="asky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6fb"/><stop offset="1" stop-color="#f4f9ff"/></linearGradient></defs>
 <rect x="-400" y="-400" width="1140" height="1300" fill="#f4f9ff"/><rect x="-400" y="-400" width="1140" height="520" fill="#cfe6fb"/><path d="M-400 120 L-150 30 L0 120 L70 40 L130 100 L190 20 L260 90 L340 30 L480 110 L740 40 V140 H-400Z" fill="#fff" stroke="#c9dcef" stroke-width="2"/><rect x="-400" y="400" width="1140" height="500" fill="#e4eef8"/>
 <g id="balls"></g><g id="skier"><ellipse cx="0" cy="12" rx="22" ry="5" fill="#000" opacity=".12"/><path d="M-20 10 L20 10" stroke="#24304a" stroke-width="3" stroke-linecap="round"/><rect x="-8" y="-18" width="16" height="22" rx="7" fill="#d9485f"/><circle cy="-25" r="8" fill="#f3c9a8"/><path d="M-9 -27 a9 9 0 0 1 18 0z" fill="#1a56c4"/></g>
 <text id="alv" x="320" y="30" text-anchor="end" fill="#24304a" font-size="15" font-weight="700"></text></svg></div>`;
 const sv=$('asv'),sk=$('skier'),gB=$('balls'),inp=tiltIn(sv,['Neig das Handy nach links und rechts','Tilt the phone left and right'],['Halte den Finger links oder rechts, oder nutz die Pfeiltasten','Hold your finger left or right, or use the arrow keys']);
 let x=170,vx=0,dodged=0,lives=lives0,last=performance.now(),t0=last,nextAt=t0+600,ended=false,hitT=0;const B=[];
 const lv=()=>{$('alv').textContent='♥'.repeat(Math.max(0,lives))};lv();
 const end=()=>{if(ended)return;ended=true;finish(dodged,N)};
 const tick=t=>{if(ended)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  const a=inp.ax(22);vx+=(a*520-vx)*Math.min(1,dt*6);x=Math.max(22,Math.min(318,x+vx*dt));sk.setAttribute('transform',`translate(${x.toFixed(1)} 372) rotate(${(vx/30).toFixed(1)})`);
  if(t>=nextAt){const r=lt?14:hd?20:17,bx=20+Math.random()*300;const el=document.createElementNS('http://www.w3.org/2000/svg','circle');el.setAttribute('r',r);el.setAttribute('fill','#fff');el.setAttribute('stroke','#9fb9da');el.setAttribute('stroke-width','3');gB.appendChild(el);
   B.push({x:bx,y:-120,r,v:fall*(.8+Math.random()*.5),el});nextAt=t+(lt?1100:hd?650:850)*SPD()*(0.7+Math.random()*.6)}
  for(let i=B.length-1;i>=0;i--){const b=B[i];b.y+=b.v*dt;b.el.setAttribute('cx',b.x.toFixed(1));b.el.setAttribute('cy',b.y.toFixed(1));
   if(Math.abs(b.y-360)<b.r+14&&Math.abs(b.x-x)<b.r+14&&t-hitT>500){hitT=t;lives--;lv();b.el.remove();B.splice(i,1);tone(160,160,'sawtooth',.06);$('gst').textContent=L('Getroffen! Weiter so','Hit! Keep going');sk.classList.remove('hurt');void sk.getBBox();sk.classList.add('hurt');if(lives<=0)return end();continue}
   if(b.y>440){b.el.remove();B.splice(i,1);dodged++;setScore(dodged);if(dodged%5===0)tone(560+dodged*8,90,'triangle',.07);$('gst').textContent=dodged>=N?L('Geschafft!','Done!'):L('Ausgewichen: ','Dodged: ')+dodged+' / '+N;if(dodged>=N)return end()}}
  const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';if(k>=1)return end();G.raf=requestAnimationFrame(tick)};
 setScore(0);G.raf=requestAnimationFrame(tick)};

/* 6.7d Ruhige Hand: eine Tasse Kakao auf dem Tablett in der Mitte halten, gegen sanften Wind */
GPLAY.cocoa=()=>{const lt=G.light,hd=G.hard,N=lt?15:hd?30:20,dur=(lt?60:hd?55:55)*1000*SPD(),wind=(lt?40:hd?95:65)/SPD(),zone=lt?62:hd?40:50;
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Halt die Tasse in der Mitte','Keep the cup in the middle')}</div><div class="gsub" id="gsub"></div>
 <div class="ice cocoa"><svg id="csv" viewBox="0 0 340 420" preserveAspectRatio="xMidYMid meet"><rect width="340" height="420" fill="#f3e6d6"/>
 <ellipse cx="170" cy="210" rx="150" ry="150" fill="#c98b5a"/><ellipse cx="170" cy="210" rx="138" ry="138" fill="#e2b48a"/>
 <circle id="cz" cx="170" cy="210" r="${zone}" fill="#fff" opacity=".45" stroke="#fff" stroke-width="3" stroke-dasharray="6 6"/>
 <g id="cup"><ellipse cx="0" cy="8" rx="30" ry="9" fill="#000" opacity=".15"/><circle r="26" fill="#fff" stroke="#b77b4d" stroke-width="3"/><circle r="19" fill="#7a4a2b"/><circle r="6" cx="-6" cy="-5" fill="#f5e6d8" opacity=".8"/><path d="M24 -6 a10 10 0 0 1 0 14" fill="none" stroke="#fff" stroke-width="6"/></g>
 <path id="wnd" d="M0 0" stroke="#9c6b47" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/></svg></div>
 <div class="cobar"><i id="cob"></i></div>`;
 const sv=$('csv'),cup=$('cup'),inp=tiltIn(sv,['Neig das Handy sanft gegen den Wind','Tilt the phone gently against the wind'],['Zieh mit dem Finger gegen die Richtung, in die die Tasse rutscht','Drag your finger against the way the cup slides']);
 let x=0,y=0,vx=0,vy=0,held=0,last=performance.now(),t0=last,ended=false,wa=Math.random()*6.28,spill=0;
 const end=()=>{if(ended)return;ended=true;finish(Math.floor(held),N)};
 const tick=t=>{if(ended)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  wa+=(Math.random()-.5)*dt*1.6;const wx=Math.cos(wa)*wind,wy=Math.sin(wa)*wind;
  const ax=inp.ax(18)*170,ay=inp.ay(18)*170;vx+=(wx+ax)*dt;vy+=(wy+ay)*dt;vx*=.97;vy*=.97;x+=vx*dt;y+=vy*dt;
  const d=Math.hypot(x,y);if(d>112){x*=112/d;y*=112/d;vx*=-.3;vy*=-.3;if(t-spill>900){spill=t;tone(200,140,'sine',.05);$('gst').textContent=L('Vorsicht, nicht verschütten','Careful, don’t spill')}}
  cup.setAttribute('transform',`translate(${(170+x).toFixed(1)} ${(210+y).toFixed(1)})`);
  $('wnd').setAttribute('d',`M${170-Math.cos(wa)*130} ${210-Math.sin(wa)*130} l${Math.cos(wa)*36} ${Math.sin(wa)*36}`);
  const ok=d<zone;$('cz').setAttribute('opacity',ok?'.75':'.35');
  if(ok){const before=Math.floor(held);held+=dt;if(Math.floor(held)>before){setScore(Math.floor(held));if(Math.floor(held)%5===0)tone(600,90,'triangle',.06);$('gst').textContent=L('Ruhig! ','Steady! ')+Math.floor(held)+' / '+N+L(' Sekunden',' seconds')}}
  $('cob').style.width=Math.min(100,held/N*100)+'%';if(held>=N)return end();
  const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';if(k>=1)return end();G.raf=requestAnimationFrame(tick)};
 setScore(0);G.raf=requestAnimationFrame(tick)};

/* 6.7e Stiller Bergsee: Handy flach und ruhig halten, bis der See glatt ist (ohne Sensor: Finger ruhig auf den See legen) */
GPLAY.lakeflat=()=>{const lt=G.light,hd=G.hard,N=lt?3:hd?5:4,need=(lt?5:hd?12:8),dur=(lt?75:hd?90:80)*1000*SPD();
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Mach den See ganz still','Make the lake completely still')}</div><div class="gsub" id="gsub"></div>
 <div class="ice lake"><svg id="lsv" viewBox="0 0 340 420" preserveAspectRatio="xMidYMid meet"><rect width="340" height="420" fill="#dcecf7"/><path d="M0 170 L80 70 L140 130 L200 50 L270 120 L340 80 V200 H0Z" fill="#8fb3cf"/><path d="M200 50 l-18 22 h36z M80 70 l-14 17 h28z" fill="#fff"/>
 <ellipse cx="170" cy="290" rx="160" ry="105" fill="#4f9bd0"/><g id="rip" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7">${[30,55,80,105].map(r=>`<ellipse cx="170" cy="290" rx="${r*1.4}" ry="${r*.55}"/>`).join('')}</g>
 <clipPath id="lclip"><ellipse cx="170" cy="290" rx="160" ry="105"/></clipPath><g id="refl" opacity=".35" clip-path="url(#lclip)"><path d="M10 300 L80 390 L140 330 L200 405 L270 335 L330 375 V300Z" fill="#8fb3cf"/></g><circle id="lring" cx="170" cy="290" r="34" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="214" stroke-dashoffset="214" transform="rotate(-90 170 290)"/></svg></div>`;
 const sv=$('lsv'),rip=$('rip'),ring=$('lring'),inp=tiltIn(sv,['Leg das Handy flach hin oder halt es ganz ruhig','Lay the phone flat or hold it very still'],['Leg einen Finger auf den See und halt ihn ganz ruhig','Rest one finger on the lake and keep it very still']);
 let calm=0,got=0,last=performance.now(),t0=last,ended=false,prev=null,shake=1,fprev=null,pause=0;
 const end=()=>{if(ended)return;ended=true;finish(got,N)};
 const tick=t=>{if(ended)return;const dt=Math.min(.05,(t-last)/1000);last=t;let still=false;
  if(inp.mode==='tilt'&&inp.raw){const[g,b]=inp.raw;const mv=prev?Math.hypot(g-prev[0],b-prev[1]):0;prev=[g,b];shake=shake*.9+mv*.1;const flat=Math.abs(g)<(lt?14:hd?7:10)&&(Math.abs(b)<(lt?14:hd?7:10)||Math.abs(b-(inp.b0||0))<(lt?10:hd?5:7));still=shake<(lt?.6:hd?.25:.4)&&flat}
  else if(inp.fx!=null){const mv=fprev?Math.hypot(inp.fx-fprev[0],inp.fy-fprev[1]):0;fprev=[inp.fx,inp.fy];shake=shake*.85+mv*100*.15;still=shake<(lt?1.2:hd?.5:.8)}
  else{fprev=null;shake=Math.min(3,shake+dt)}
  if(t<pause){still=false}
  calm=still?calm+dt:Math.max(0,calm-dt*2);const k1=Math.min(1,calm/need);
  rip.setAttribute('opacity',(0.75*(1-k1)).toFixed(2));rip.setAttribute('transform',`translate(170 290) scale(${(1+(1-k1)*.08*Math.sin(t/180)).toFixed(3)}) translate(-170 -290)`);
  $('refl').setAttribute('opacity',(0.25+k1*.6).toFixed(2));ring.setAttribute('stroke-dashoffset',(214*(1-k1)).toFixed(1));
  $('gst').textContent=still?L('Gut so, ganz ruhig …','Good, very still …'):L('Mach den See ganz still','Make the lake completely still');
  if(calm>=need){got++;setScore(got);calm=0;pause=t+1500;tone(523,180,'sine',.07);later(()=>tone(784,260,'sine',.06),160);$('gst').textContent=got>=N?L('Wunderbar ruhig!','Beautifully calm!'):L('Der See ist still. Noch ','The lake is still. ')+(N-got)+L(' Mal',' more');if(got>=N)return end()}
  const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';if(k>=1)return end();G.raf=requestAnimationFrame(tick)};
 setScore(0);G.raf=requestAnimationFrame(tick)};

/* 6.8 Jodel-Echo: Rhythmus nachtippen */
GPLAY.yodel=()=>{const lt=G.light,hd=G.hard,R=lt?3:hd?5:4,n=lt?3:hd?5:4,base=Math.round(380*SPD());let r=0,score=0,pat=[],taps=[],lock=true,tm=null;
 $('gb').innerHTML=`<div class="rdots" id="rd"></div><div class="gst" id="gst"></div><div class="beats" id="bt"></div><button class="yod" id="yb" aria-label="${L('Tippen','Tap')}">${ic('music',58,1.8)}</button><p class="fine" style="text-align:center">${L('Achte auf die Pausen zwischen den Tönen.','Listen for the pauses between the notes.')}</p>`;
 const yb=$('yb');G.res=[];
 const dots=()=>{$('rd').innerHTML=Array.from({length:R},(_,i)=>`<i class="${i<r?(G.res[i]?'ok':'no'):i===r?'cur':''}"></i>`).join('')};
 const flash=()=>{yb.classList.add('lit');tone(523,120,'triangle',.14);gTimer(()=>yb.classList.remove('lit'),110)};
 const beats=on=>{$('bt').innerHTML=Array.from({length:n},(_,i)=>`<span class="${i<on?'on':''}"></span>`).join('')};
 const round=()=>{if(r>=R)return finish(score,R);dots();lock=true;taps=[];pat=Array.from({length:n-1},()=>Math.random()<.5?base:base*2);
  $('gst').textContent=L('Hör zu …','Listen …');beats(0);let at=500;[0,...pat].forEach((g,i)=>{at+=g;gTimer(()=>{flash();beats(i+1)},at)});
  gTimer(()=>{lock=false;beats(0);$('gst').textContent=L('Jetzt du','Your turn')},at+700)};
 const check=()=>{if(lock)return;lock=true;clearTimeout(tm);const iv=taps.slice(1).map((t,i)=>t-taps[i]);const ok=iv.length===pat.length&&iv.every((v,i)=>Math.abs(v-pat[i])<=Math.max(170,pat[i]*.38));
  G.res[r]=ok;if(ok){score++;setScore(score);$('gst').textContent=L('Genau so!','Exactly!');tone(784,200,'triangle',.1)}else{$('gst').textContent=L('Fast, weiter geht’s','Almost, moving on');tone(220,200,'sawtooth',.06)}r++;gTimer(round,1200)};
 yb.addEventListener('pointerdown',e=>{e.preventDefault();if(lock)return;flash();taps.push(performance.now());beats(taps.length);clearTimeout(tm);if(taps.length>=n)return check();tm=gTimer(check,base*2+1500)});
 setScore(0);round()};

/* 6.9 Edelweiß aufblühen: mit zwei Fingern spreizen (am Laptop mit der Maus nach oben ziehen) */
const EDEL=`${Array.from({length:8},(_,j)=>`<ellipse rx="9" ry="24" cy="-24" fill="#fff" stroke="#c8d3dc" stroke-width="1.5" transform="rotate(${j*45})"/>`).join('')}${Array.from({length:8},(_,j)=>`<ellipse rx="5" ry="13" cy="-15" fill="#f4f7fa" transform="rotate(${j*45+22.5})"/>`).join('')}<circle r="11" fill="#f3c63f"/><circle r="5" fill="#e0a12a"/>`;
GPLAY.bloom=()=>{const lt=G.light,hd=G.hard,N=lt?4:hd?7:5,band=lt?.3:hd?.14:.2,hold=lt?700:1000,lim=15000*SPD();let i=0,score=0,s=1,tgt=2,inT=0,t0=0,last=performance.now(),d0=0,s0=1,y0=0,fin=false,wait=false;const ptr=new Map();
 $('gb').innerHTML=`<div class="rdots" id="rd"></div><div class="gst" id="gst"></div><div class="gsub">${L('Zwei Finger auseinanderziehen. Am Laptop mit der Maus nach oben ziehen.','Spread two fingers. On a laptop, drag upwards with the mouse.')}</div><div class="ice" id="blm"><svg viewBox="0 0 340 400" aria-hidden="true"><circle id="ro" cx="170" cy="200" fill="none" stroke="#e4dcfb"/><g id="fw" transform="translate(170 200)">${EDEL}</g></svg></div>`;
 const ro=$('ro'),fw=$('fw'),bl=$('blm');G.res=[];
 const dots=()=>{$('rd').innerHTML=Array.from({length:N},(_,j)=>`<i class="${j<i?(G.res[j]?'ok':'no'):j===i?'cur':''}"></i>`).join('')};
 const draw=()=>fw.setAttribute('transform',`translate(170 200) scale(${s.toFixed(3)})`);
 const next=()=>{if(i>=N){fin=true;return finish(score,N)}dots();s=1;tgt=1.6+Math.random();inT=0;wait=false;t0=performance.now();ro.setAttribute('r',(50*tgt).toFixed(1));ro.setAttribute('stroke-width',(100*band).toFixed(1));draw()};
 bl.addEventListener('pointerdown',e=>{try{bl.setPointerCapture(e.pointerId)}catch(_){}ptr.set(e.pointerId,[e.clientX,e.clientY]);const a=[...ptr.values()];if(ptr.size===2){d0=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);s0=s}else if(ptr.size===1){y0=e.clientY;s0=s}});
 bl.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId)||wait)return;ptr.set(e.pointerId,[e.clientX,e.clientY]);const a=[...ptr.values()];
  if(ptr.size>=2){const dd=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]);if(d0>10)s=Math.max(.6,Math.min(3.2,s0*dd/d0))}else s=Math.max(.6,Math.min(3.2,s0+(y0-e.clientY)/110));draw()});
 const up=e=>{ptr.delete(e.pointerId);const a=[...ptr.values()];if(ptr.size===1){y0=a[0][1];s0=s}};['pointerup','pointercancel'].forEach(t=>bl.addEventListener(t,up));
 const tick=t=>{if(fin)return;const dt=Math.min(.05,(t-last)/1000);last=t;
  if(!wait){const ok=Math.abs(s-tgt)<=band;ro.setAttribute('stroke',ok?'#bfe8cf':'#e4dcfb');
   if(ok){inT+=dt*1000;$('gst').textContent=L('Halten …','Hold …')}else{inT=0;$('gst').textContent=s<tgt?L('Weiter auseinander','Spread wider'):L('Etwas zurück','A little back')}
   if(inT>=hold){wait=true;score++;setScore(score);G.res[i]=true;$('gst').textContent=L('Aufgeblüht!','In bloom!');tone(660+score*30,200,'triangle',.12);i++;gTimer(next,700)}
   else if(t-t0>lim){wait=true;G.res[i]=false;i++;next();if(fin)return}}
  G.raf=requestAnimationFrame(tick)};
 setScore(0);next();G.raf=requestAnimationFrame(tick)};

/* 6.10 Zwei-Hand-Rennen: abwechselnd links und rechts tippen */
GPLAY.twohand=()=>{const lt=G.light,hd=G.hard,dur=(lt?20:30)*1000,goal=Math.round((lt?22:hd?55:40)/SPD());let side=0,score=0,t0=performance.now(),run=true;
 $('gb').innerHTML=`<div class="tbar"><i id="tb" style="width:100%"></i></div><div class="gst" id="gst">${L('Links, rechts, links …','Left, right, left …')}</div><div class="halves"><button id="hv0" class="hv">${ic('hand',44,1.8)}<span>${L('Linke Hand','Left hand')}</span></button><button id="hv1" class="hv">${ic('hand',44,1.8)}<span>${L('Rechte Hand','Right hand')}</span></button></div>`;
 const hs=[$('hv0'),$('hv1')];hs[0].querySelector('svg').style.transform='scaleX(-1)';
 const lit=()=>hs.forEach((b,j)=>b.classList.toggle('on',j===side));lit();
 hs.forEach((b,j)=>b.addEventListener('pointerdown',e=>{e.preventDefault();if(!run)return;if(j===side){score++;setScore(score);side=1-side;lit();tone(j?587:494,70,'triangle',.08)}else{b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),250)}}));
 const tick=t=>{const k=Math.min(1,(t-t0)/dur);$('tb').style.width=(100-k*100)+'%';if(k<1)G.raf=requestAnimationFrame(tick);else{run=false;finish(Math.min(score,goal),goal)}};
 setScore(0);G.raf=requestAnimationFrame(tick)};

/* Ruhiger Moment am Bergsee (ohne Punkte). Als Tagesaufgabe schließt "Fertig" den Tag ab. */
function lake(slot){gEnd();G={k:'lake',t:[],cls:[]};$('game').innerHTML=gameFrame(L('Bergsee','Mountain lake'));let n=0;const task=slot&&!S[slot+'Done'];
 $('gb').innerHTML=`<div class="gst">${L('Atme mit dem See','Breathe with the lake')}</div><div class="lake"><div class="c" id="lc"></div></div><p class="fine" style="text-align:center">${L('Kein Ziel, keine Punkte. Nur ein paar Minuten für dich.','No goal, no points. Just a few minutes for you.')}</p><button class="big ${task?'':'ghost'}" data-act="${task?'done':'gclose'}" ${task?`data-v="${slot}"`:''}>${task?L('Fertig, Aufgabe abschließen','Done, complete the task'):L('Beenden','Finish')}</button>`;
 const cyc=()=>{const c=$('lc');if(!c)return;if(n>=6){c.classList.remove('in');c.textContent=L('Fertig','Done');return}c.classList.add('in');c.textContent=L('Ein','In');gTimer(()=>{c.classList.remove('in');c.textContent=L('Aus','Out');n++;gTimer(cyc,5000*SPD())},4000*SPD())};
 show('game');gTimer(cyc,400)}

/* =========================================================
   7. ABLÄUFE
   ========================================================= */
function sheet(h){$('sheet').innerHTML='<div class="grab"></div>'+h;$('sheet').scrollTop=0;$('sheet').classList.add('on');$('dim').classList.add('on');$('mapv').classList.add('dim')}
function unsheet(){$('sheet').classList.remove('on');$('dim').classList.remove('on');$('mapv').classList.remove('dim')}
function notif(title,txt,icon){const n=$('notif');n.innerHTML=`<span class="ib">${ic(icon||'pill',20,2.2)}</span><div><b>${title}</b><p>${txt}</p></div><em>${L('jetzt','now')}</em>`;n.classList.add('on');later(()=>n.classList.remove('on'),5200)}
function remind(daily){const m=MED(S.med);if(daily){notif('Dexi',L(`${S.remT||'20:00'} Uhr. Deine Übung für heute dauert etwa 3 Minuten.`,`It is ${S.remT||'20:00'}. Today’s exercise takes about 3 minutes.`),'bell');return}
 if(m&&m.kind==='oral')notif(L('Medikament','Medication'),L(`Zeit für ${medName(m)}.`,`Time for ${medName(m)}.`),'pill');
 else if(m&&(m.kind==='inf'||m.kind==='inj'))notif(L('Erinnerung','Reminder'),L(`In 2 Tagen ist ${m.kind==='inf'?'Infusion':'Injektion'} mit ${medName(m)}. Plan den Tag danach ruhig.`,`Your ${m.kind==='inf'?'infusion':'injection'} of ${medName(m)} is in 2 days. Keep the day after calm.`),m.kind==='inf'?'syringe':'pen-line');
 else notif(L('Erinnerung','Reminder'),L('Dein Termin bei der Neurologin ist in einer Woche.','Your neurologist appointment is in one week.'),'stethoscope')}

/* Tag abschließen und auf der Karte weiterlaufen */
function addDay(type){const t0=talNow();S.hist.push(type);S.days=S.hist.length;if(S.wx)S.wxlog.push(S.wx);if(S.gentle>0)S.gentle--;if(S.days===30&&!S.pins.includes('zams'))S.pins.push('zams');save();const t1=talNow();return t1>t0?t1:0}
function walkTo(type,after){show('mapv');unsheet();scrollMap(focusY(S.days),0);later(()=>{const nt=addDay(type);drawDots(S.days);mapTop();bump();scrollMap(focusY(S.days),700);mapCard();
 if(nt===4&&!S.unl)later(unlock,900);else if(nt)later(()=>valleySheet(nt),900);else if(after)later(after,900)},450)}
function valleySheet(t){const v=VAL[t-1],gs=GKEYS.filter(k=>GAMES[k].tal===t);sheet(`<div class="ibx">${ic('mountain',28,2)}</div><h3>${L('Neues Tal erreicht: ','New valley reached: ')}${LL(v.n)}</h3><p class="t">${gs.length?L('Hier warten neue Spiele auf dich:','New games are waiting for you here:'):L('Ein neuer Abschnitt deiner Reise.','A new part of your journey.')}</p><div class="chips" style="margin-bottom:16px">${gs.map(k=>`<span class="chip"><span class="chipg" style="background:${GAMES[k].col}">${gIcon(k,16)}</span>${LL(GAMES[k].n)}</span>`).join('')}</div><button class="big" data-act="unsheet">${L('Weiter','Continue')}</button>`)}
function todayStr(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function dayGap(a,b){const p=x=>{const[y,m,d]=x.split('-').map(Number);return Date.UTC(y,m-1,d)};return Math.round((p(b)-p(a))/864e5)}
/* Echter Kalender: Öffnet man Dexi an einem neuen Tag, beginnt automatisch ein neuer Tag mit neuen Aufgaben. */
function realDay(){if(!S||!S.onb)return false;const t=todayStr();if(!S.lastDate){S.lastDate=t;save();return false}if(S.lastDate===t)return false;
 const n=dayGap(S.lastDate,t);if(!(n>0)){S.lastDate=t;save();return false}S.cal=(S.cal||0)+Math.min(n,60)-1;newDay();return true}
function checkDay(){if(cur==='game'||cur==='auth'||cur==='splash'||cur==='onb')return;if(!realDay())return;unsheet();
 if(cur==='today')today();else if(cur==='mapv'){mapTop();mapCard()}else{show('mapv');mapTop();mapCard()}toast(L('Ein neuer Tag beginnt: neue Aufgaben für heute','A new day begins: new tasks for today'))}
setInterval(checkDay,60000);window.addEventListener('focus',checkDay);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkDay()});
function newDay(){S.lastDate=todayStr();S.cal=(S.cal||0)+1;S.wx=null;S.st=null;S.sl=null;S.ci=null;S.dayDone=false;S.hand=S.life=null;S.handDone=S.lifeDone=false;S.light=false;save()}

function treatDay(){const m=MED(S.med)||MED('ocrevus'),k=m.kind==='oral'?'oral':m.kind==='inj'?'inj':'inf';
 const t={inf:[L('Heute ist Infusionstag','Today is infusion day'),L('Heute ist deine einzige Aufgabe, zu deinem Termin zu gehen. Danach ruh dich aus.','Your only task today is getting to your appointment. Afterwards, rest.'),'syringe'],
  inj:[L('Heute ist Spritzentag','Today is injection day'),L(m.light?'Spritz am besten abends. Morgen plant Dexi leichtere Spiele für dich.':'Deine Aufgabe heute ist die Injektion. Danach darf es ruhig sein.',m.light?'Injecting in the evening can help. Tomorrow Dexi plans lighter games for you.':'Your task today is the injection. Afterwards, keep it calm.'),'pen-line'],
  oral:[L('Heute beginnt eine Behandlungsphase','A treatment phase starts today'),L('Nimm dir heute nichts weiter vor. Dexi hält die nächsten Tage leicht.','Plan nothing else today. Dexi keeps the next days light.'),'pill']}[k];
 sheet(`<div class="ibx">${ic(t[2],28,2)}</div><h3>${t[0]}</h3><p class="t">${t[1]}</p>${m.hints[0]?`<div class="hint" style="margin:-4px 0 14px">${ic('info',16,2.4)}<span>${LL(m.hints[0])}</span></div>`:''}<span class="tag" style="margin-bottom:18px">${ic('person-standing',15,2.4)}${L('Zählt als Reisetag','Counts as a journey day')}</span><button class="big" data-act="treatok">${L('Verstanden','Got it')}</button>`)}
const BACK=[['brk',['Ich brauchte einfach eine Pause','I just needed a break'],['Deine Route ist da, wo du aufgehört hast. Heute gibt es eine kurze Übung zum Wiedereinstieg.','Your route is where you left it. Today there is a short exercise to ease back in.']],
 ['low',['Wenig Energie','Low on energy'],['Danke, dass du es sagst. Heute machen wir es dir besonders leicht.','Thanks for telling us. Today we keep it extra light.']],
 ['sym',['Neue oder stärkere Symptome','New or worse symptoms'],['Danke fürs Teilen. Lass uns das gemeinsam ruhig angehen.','Thanks for sharing. Let’s take it slowly together.']]];
function welcome(sel){const o=BACK.find(x=>x[0]===sel);
 sheet(`<h3>${L('Willkommen zurück','Welcome back')}, ${esc(S.name)}</h3><p class="t">${L('Du hattest ein paar Tage Pause. Wie waren die letzten Tage?','You took a few days off. How have the last days been?')}</p><div class="opts ${sel?'picked':''}">${BACK.map(([k,l])=>`<button class="opt ${sel===k?'on':''}" data-act="back" data-v="${k}">${LL(l)}${ic('chevron-right',18,2.4)}</button>`).join('')}</div>${o?`<div class="resp">${LL(o[2])}</div><span class="tag pu" style="margin-bottom:16px">${ic('heart',14,2.6)}${L(`Deine ${S.days} Tage bleiben erhalten`,`Your ${S.days} days are safe`)}</span><button class="big" data-act="backgo" data-v="${sel}">${sel==='sym'?L('Weiter','Continue'):L('Sanft starten','Start gently')}</button>`:''}`)}
function relapseSheet(){sheet(`<div class="ibx pu">${ic('moon',28,2)}</div><h3>${L('Neue oder stärkere Symptome','New or worse symptoms')}</h3><p class="t">${L('Danke, dass du es sagst. So geht es weiter:','Thanks for telling us. Here is what happens next:')}</p><ol class="steps"><li>${L('Sprich bitte zeitnah mit deiner Neurologin oder Praxis.','Please talk to your neurologist or clinic soon.')}</li><li>${L('Dexi pausiert deine Spiele. Ruhetage zählen weiter.','Dexi pauses your games. Rest days keep counting.')}</li><li>${L('Wenn du bereit bist, startest du sanft mit leichteren Spielen.','When you are ready, you restart gently with lighter games.')}</li></ol><div class="hint" style="margin-bottom:16px">${ic('triangle-alert',16,2.4)}<span>${L('Dexi ersetzt keine ärztliche Beratung. Im Notfall 112 wählen.','Dexi does not replace medical advice. In an emergency call 112.')}</span></div><button class="big" data-act="relon"><span>${L('Ruhemodus starten','Start rest mode')}</span></button><button class="big ghost" style="margin-top:10px" data-act="unsheet">${L('Abbrechen','Cancel')}</button>`)}
const FEEL=[['much',['Zu viel','Too much'],['Verstanden. Nächste Woche wird es etwas leichter.','Got it. Next week will be a little lighter.']],['ok',['Genau richtig','Just right'],['Das Tempo bleibt nächste Woche gleich.','The pace stays the same next week.']],['more',['Ich kann mehr','I could do more'],['Nächste Woche werden die Übungen etwas länger.','Next week the exercises get a little longer.']]];
function weekly(sel){const o=FEEL.find(x=>x[0]===sel),last=S.hist.slice(-7),act=last.filter(x=>x==='d').length;
 sheet(`<h3>${L('Deine Woche','Your week')}</h3><p class="t">${L(`${act} aktive Tage${last.includes('t')?', deine Behandlung':''}${last.some(x=>x==='r'||x==='p')?' und Ruhetage':''}. Alles gehört zur Reise.`,`${act} active days${last.includes('t')?', your treatment':''}${last.some(x=>x==='r'||x==='p')?' and rest days':''}. All part of the journey.`)}</p>${weekRow()}
 <div class="hl"><div><b>${act}</b><small>${L('Etappen','Stages')}</small></div><div><b>${S.records}</b><small>${L('Rekorde','Records')}</small></div><div><b>${S.pins.length}</b><small>${L('Gipfel-Pins','Summit pins')}</small></div></div>
 <button class="big soft" data-act="week" style="margin-bottom:16px">${ic('trending-up',18,2.4)}${L('Meine Woche ansehen','See my week')}</button><h4>${L('Wie hat sich die Woche angefühlt?','How did this week feel?')}</h4><div class="feel">${FEEL.map(([k,l])=>`<button class="${sel===k?'on':''}" data-act="feel" data-v="${k}">${LL(l)}</button>`).join('')}</div>${o?`<div class="resp">${LL(o[2])}</div><button class="big" data-act="unsheet">${L('Fertig','Done')}</button>`:''}`)}
function unlock(){unsheet();show('mapv');S.unl=true;if(!S.pins.includes('similaun'))S.pins.push('similaun');save();S.fact=false;mapCard();$('mcard').className='off';
 scrollMap(focusY(S.days));later(()=>{$('mapv').classList.add('unl');scrollMap((FOG-560)*MZ,2600)},400);
 later(()=>{mapTop();$('unlb').classList.add('on')},2200);later(()=>{S.fact=true;mapCard()},3200);later(()=>$('unlb').classList.remove('on'),9000);later(()=>{if(cur==='mapv'&&!$('sheet').classList.contains('on'))valleySheet(4)},9600)}
function demoFwd(n){const pat=['d','d','d','r','d','d','d','d','r','d','d','d','r','d','d','d','r','d','d','d','r','d','d'];S.hist=pat.slice(0,n);S.days=n;S.wxlog=pat.slice(0,n).map((x,i)=>i%5===3?'fog':i%3===0?'cloud':'sun');
 Object.assign(S.best,{piano:5,marmot:14,bells:16,skater:8,pack:15,cable:7,tilt:6,yodel:3});Object.assign(S.stars,{piano:2,marmot:2,bells:3,skater:2,pack:3,cable:2,tilt:2,yodel:2});
 S.plays=Object.assign(S.plays||{},{piano:6,marmot:5,bells:4,skater:3,pack:3,cable:3,tilt:4,yodel:2});S.records=4;S.played=30;S.objDone=6;S.feel=['ok','ok','more'];
 S.cal=Math.max(S.cal||0,n);const c=S.cal;S.prac={};for(let i=0;i<n;i++)if(pat[i]==='d')S.prac[c-n+i+1]=i%3?1:2;S.pb=[{k:'piano',s:5,c:c-1}];newDay();save()}

/* Demo-Profil: füllt das eigene Konto mit 3 Monaten Beispieldaten (nur über den Link #seed90) */
function seed90(){const n=90;let r=7;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;
 const nm='Lena',lg=S.lang,ui={fs:S.fs,hc:S.hc,ez:S.ez,speed:S.speed};
 S=Object.assign(blank(lg),ui,{name:nm,diag:'lt1',sup:['hand','str','org'],med:'tysabri',onb:true,unl:true,sub:true,trialAt:Date.now()-n*864e5});
 const hist=[],wx=[],cil={},prac={};
 for(let i=0;i<n;i++){const c=i+1,t=i%28===13,rest=!t&&(i%7===6||rnd()<.08);
  const w=t?'fog':rest?(rnd()<.6?'fog':'cloud'):rnd()<.55?'sun':rnd()<.75?'cloud':'fog';
  hist.push(t?'t':rest?'r':'d');wx.push(w);
  const st=w==='fog'?(rnd()<.55?'hi':'mid'):w==='cloud'?(rnd()<.5?'mid':'lo'):(rnd()<.8?'lo':'mid'),sl=w==='fog'?(rnd()<.5?'bad':'ok'):w==='sun'?(rnd()<.75?'good':'ok'):(rnd()<.5?'ok':'good');
  if(rnd()<.85)cil[c]=rnd()<.7?{wx:w,st,sl}:{wx:w};if(!t&&!rest)prac[c]=rnd()<.45?2:1}
 const plays={piano:14,marmot:12,bells:9,tilt:10,pinball:6,avalanche:5,cocoa:4,lakeflat:3,cable:7,skater:6,yodel:5,pack:5,bloom:4,twohand:3};
 Object.assign(S,{hist,days:n,cal:n,wxlog:wx,cilog:cil,prac,plays,played:Object.values(plays).reduce((a,b)=>a+b,0),
  best:{piano:9,marmot:19,bells:20,tilt:10,pinball:11,avalanche:22,cocoa:17,lakeflat:4,cable:9,skater:11,yodel:6,pack:18,bloom:7,twohand:5},
  stars:{piano:3,marmot:3,bells:3,tilt:2,pinball:2,avalanche:2,cocoa:2,lakeflat:3,cable:2,skater:2,yodel:2,pack:3,bloom:2,twohand:1},
  lvl:{piano:1,marmot:2,bells:1},records:11,objDone:21,feel:['ok','more','ok','much','ok','ok','more','ok','ok','much','ok','more'],
  pb:[{k:'marmot',s:19,c:n-3}],howSeen:Object.fromEntries(Object.keys(plays).map(k=>[k,Date.now()])),hadRelapse:false,sumN:90,prN:90,ciShown:n,pins:['kemptner','zams','vent','similaun']});
 newDay();save()}

/* Tipp-Markierungen: zeigen bei Bildschirmfreigabe, wo getippt wird */
let TAPS=false;try{TAPS=localStorage.getItem('dexi.taps')==='1'}catch(e){}
document.addEventListener('pointerdown',e=>{if(!TAPS)return;const r=scr.getBoundingClientRect(),d=document.createElement('i');d.className='tapm';d.style.left=(e.clientX-r.left)+'px';d.style.top=(e.clientY-r.top)+'px';scr.appendChild(d);setTimeout(()=>d.remove(),650)},true);

/* Geführte Demo: Lenas Geschichte in 7 Schritten */
let TOUR=-1;
const TSTEPS=[
 {get t(){return S.days>=30?[`Das ist Lena, 26. Sie hat MS und nutzt Dexi seit ${S.days} Tagen, während sie auf ihren Termin wartet. Jeder Punkt ist ein Tag ihrer Reise über die Alpen, lila Punkte sind Ruhetage.`,`Meet Lena, 26. She has MS and has used Dexi for ${S.days} days while waiting for her appointment. Each dot is one day of her journey across the Alps; purple dots are rest days.`]:['Das ist Lena, 26. Sie hat seit zwei Monaten die Diagnose MS, der nächste Termin ist erst in drei Monaten. Jeder Punkt ist ein Tag ihrer Reise über die Alpen.','Meet Lena, 26. She was diagnosed with MS two months ago and her next appointment is three months away. Each dot is one day of her journey across the Alps.']},
  go(){if(!API.user||!S.onb)A.persona('lena');else{unsheet();show('mapv');mapTop();scrollMap(focusY(S.days),600)}}},
 {t:['Jeden Tag eine Frage: Wie ist dein Wetter heute? Stress und Schlaf sind freiwillig. Bei Nebel werden die Aufgaben leichter.','One question a day: what is your weather today? Stress and sleep are optional. On a foggy day the tasks get lighter.'],
  go(){show('mapv');CIS=1;sheet(ciSheet())}},
 {t:['Danach eine kurze Aufgabe am Tag: abwechselnd ein Spiel oder eine Handübung mit Alltagsgegenständen. Nur ein paar Minuten.','Then one short task a day: a game or a hand exercise with everyday objects, taking turns. Just a few minutes.'],
  go(){unsheet();if(!S.wx){S.wx='cloud';S.wxlog.push('cloud');S.cilog[S.cal]={wx:'cloud'};pickTasks();save()}today()}},
 {t:['Jedes Spiel sagt, was es trainiert. Lena wählt die Stufe, liest bei Bedarf die Anleitung und startet selbst.','Every game says what it trains. Lena picks a level, reads how to play if she needs to, and starts it herself.'],
  go(){openGame('piano')}},
 {t:['Neu: der Alpen-Flipper. Tippen für die Flipper, Handy neigen zum Lenken, schütteln für einen Schubs.','New: Alpine Pinball. Tap to flip, tilt the phone to steer, shake it for a nudge.'],
  go(){gEnd();gamesPage()}},
 {t:['Vor dem Arzttermin: eine Zusammenfassung über 4 Wochen oder 3 Monate, zum Kopieren, Drucken oder Teilen.','Before the appointment: a summary over 4 weeks or 3 months, to copy, print or share.'],
  go(){gEnd();summary()}},
 {t:['So hilft Dexi Lena in der Wartezeit: jeden Tag ein kleiner Schritt, angepasst an ihren Tag. Ende der Demo.','That is how Dexi helps Lena while she waits: one small step every day, fitted to her day. End of the demo.'],
  go(){unsheet();show('mapv');mapTop();scrollMap(focusY(S.days),600)}}];
function tourGo(i){TOUR=i;let el=$('tour');if(!el){el=document.createElement('div');el.id='tour';el.setAttribute('role','dialog');el.setAttribute('aria-live','polite');scr.appendChild(el)}
 if(i<0||i>=TSTEPS.length){TOUR=-1;el.remove();return}
 try{TSTEPS[i].go()}catch(e){}
 const last=i===TSTEPS.length-1;
 el.innerHTML=`<small>${L('Geführte Demo','Guided demo')} · ${i+1}/${TSTEPS.length}</small><p>${LL(TSTEPS[i].t)}</p><div><button class="sm soft" data-tour="end">${last?L('Schließen','Close'):L('Beenden','End')}</button>${last?'':`<button class="sm" data-tour="next">${L('Weiter','Next')}</button>`}</div>`;
 el.querySelectorAll('[data-tour]').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();b.dataset.tour==='next'?tourGo(TOUR+1):tourGo(-1)}))}

/* Aktionen (alle Klicks laufen hierüber) */
const A={
 lang(v){S.lang=v;try{localStorage.setItem('dexi.lang',v)}catch(e){}save();rerender()},
 begin(){if(S.onb){show('mapv');scrollMap(focusY(S.days));mapCard();return}onb()},
 obback(){if(S.ed){S.ed=0;A.tab('prof');return}S.step=Math.max(0,S.step-1);onb()},
 obnext(){if(S.ed){S.ed=0;save();A.tab('prof');return}if(S.step<5){S.step++;save();onb();return}S.onb=true;S.trialAt=S.trialAt||Date.now();newDay();save();startJourney()},
 diag(v){S.diag=v;onb()},
 sup(v){S.sup=S.sup.includes(v)?S.sup.filter(x=>x!==v):[...S.sup,v];onb()},
 tg(v){S[v]=!S[v];onb()},
 tab(v){unsheet();gEnd();if(v==='mapv'){show('mapv');mapCard()}else if(v==='today')today();else if(v==='games')gamesPage();else if(v==='plan')plan();else prof()},
 exv(v){exPage(null,v)},
 amode(v){AUTHMODE=v;authPage()},
 login(){unsheet();gEnd();AUTHMODE='login';authPage()},
 demoout(){setDemo(false);clearAll();gEnd();unsheet();const lg=S.lang;S=blank(lg);if(API.on){AUTHMODE='login';authPage()}else{S=load()||blank(lg);applyUI();buildMap();mapTop();S.onb?(show('mapv'),mapCard()):splash()}toast(L('Demo beendet','Demo ended'))},
 guest(){API.user=API.token=null;setDemo(false);keepSession();const lg=S.lang;S=load()||blank(lg);realDay();applyUI();buildMap();mapTop();$('mapv').classList.toggle('unl',!!S.unl);if(S.onb){show('mapv');scrollMap(focusY(S.days));mapCard()}else splash()},
 async logout(){clearTimeout(API.t);try{await api('state','PUT',{state:S})}catch(e){}try{await api('logout','POST')}catch(e){}API.user=API.token=null;keepSession();const lg=S.lang;S=blank(lg);clearAll();gEnd();AUTHMODE='login';authPage();toast(L('Abgemeldet','Logged out'))},
 delacc(){delSheet()},
 async delgo(){const p=($('dp')||{}).value||'',er=$('derr');try{await api('account','DELETE',{password:p});try{localStorage.removeItem(storeKey())}catch(e){}API.user=API.token=null;keepSession();unsheet();const lg=S.lang;S=blank(lg);AUTHMODE='signup';authPage();toast(L('Konto und Daten gelöscht','Account and data deleted'))}catch(e){if(er)er.textContent=e.code==='wrong'?L('Das Passwort stimmt nicht.','The password is wrong.'):L('Hat nicht geklappt. Bitte nochmal versuchen.','That did not work. Please try again.')}},
 exclose(){logPrac();save();toast(L('Gut geübt','Nicely done'));A.gclose()},
 playnow(){A.persona('lena');gamesPage()},
 ciopen(){CIS=1;sheet(ciSheet())},
 ci(v){const[k,x]=v.split(':');S.ci=S.ci||{};S.ci[k]=x;save();if(CIS&&$('sheet').classList.contains('on')){const sc=$('sheet').scrollTop;$('sheet').innerHTML='<div class="grab"></div>'+ciSheet();$('sheet').scrollTop=sc}else if(cur==='today')today();else mapCard()},
 cidone(){const c=S.ci||{};if(!c.wx)return;if(CIS){CIS=0;unsheet()}S.wx=c.wx;S.st=c.st||null;S.sl=c.sl||null;S.ciShown=S.cal||0;S.cilog=S.cilog||{};S.cilog[S.cal||0]={wx:c.wx,st:c.st||null,sl:c.sl||null};S.ci=null;
  if(!S.hand||(!S.handDone&&!S.lifeDone))pickTasks();save();mapTop();mapCard();if(cur==='today')today();
  const bad=x=>x&&(x.st==='hi'||x.sl==='bad');if(bad(S.cilog[S.cal||0])&&bad(S.cilog[(S.cal||0)-1]))later(restOffer,cur==='today'?200:500);else if(cur!=='today')toast(L('Deine Challenge für heute steht','Today’s challenge is set'))},
 ciskip(){S.ci=null;S.ciShown=S.cal||0;if(!S.hand)pickTasks();save();if(CIS){CIS=0;unsheet()}mapTop();mapCard();if(cur==='today')today()},
 restday(){if(S.dayDone){unsheet();toast(L('Ruh dich aus. Der Tag ist schon gezählt.','Rest well. The day is already counted.'));return}gEnd();S.dayDone=true;save();unsheet();walkTo('r')},
 remt(v){S.remT=v;save();toast(L('Erinnerung um ','Reminder at ')+v)},
 wxask(){if(S.dayDone)return toast(L('Dein Wetter für heute steht schon','Today’s weather is already set'));S.ci={wx:S.wx,st:S.st,sl:S.sl};S.wx=null;mapCard();mapTop();if(cur==='today')today();else A.ciopen()},
 game(v){unsheet();openGame(v)},
 gplay(){$('gb').innerHTML='';GPLAY[G.k]()},
 glight(){openGame(G.k,!G.light)},
 glvl(v){const n=+v;S.lvl=S.lvl||{};S.lvl[G.k]=n;save();openGame(G.k,n===0)},
 howto(){if(G&&GAMES[G.k])howSheet(G.k)},
 gagain(){openGame(G.k,G.light)},
 gnext(){gEnd();G&&G.from==='games'?gamesPage():today()},
 gclose(){gEnd();const f=G&&G.from;G=null;f==='games'?gamesPage():f==='week'?weekPage():today()},
 gfb(v){setLvl(G.k,v);const b=$('gfb');if(b)b.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.v===v))},
 table(){S.table=!S.table;save();openGame(G.k,G.light)},
 skdone(){G&&G.skend&&G.skend()},
 daydone(){gEnd();if(!S.dayDone){S.dayDone=true;save();walkTo('d',afterDay)}else today()},
 done(v){gEnd();if(v!=='hand'&&v!=='life')return;if(S[v+'Done'])return today();complete(v)},
 skip(v){A.done(v)},
 ex(v){exPage(v)},
 exdone(v){const id=S[v];fbSheet(id,()=>complete(v))},
 fb(v){const[k,x]=v.split(':');setLvl(k,x);const f=FBNEXT;FBNEXT=null;unsheet();if(f)f()},
 lake(v){lake(v)},
 toomuch(v){tooMuch(v)},
 tmlight(){S.light=true;save();unsheet();gEnd();today();toast(L('Heute die leichtere Version','Lighter version today'))},
 tmswap(v){repick(v);save();unsheet();gEnd();today();toast(L('Neue Aufgabe für heute','New task for today'))},
 speak(v){if(v==='hand'||v==='life'){const t=info(S[v]);if(t)speak(t.t+'. '+(t.steps?t.steps.join(' '):t.d)+(t.x.safe?' '+SAFE():''))}else if(GAMES[v])speak(LL(GAMES[v].n)+'. '+LL(GAMES[v].how))},
 medtake(v){S.medLog=S.medLog||{};S.medLog[v]=!S.medLog[v];save();today()},
 week(){unsheet();gEnd();weekPage()},
 prn(v){S.prN=+v;save();weekPage();try{$('week').scrollTop=0}catch(e){}},
 skills(){S.showSkills=!S.showSkills;save();weekPage()},
 subsheet(){subSheet()},
 subscribe(){S.sub=true;save();subSheet();toast(L('Abo aktiv (Demo)','Subscription active (demo)'));if(cur==='today')today();else if(cur==='prof')prof()},
 unsub(){S.sub=false;save();subSheet();if(cur==='today')today();else if(cur==='prof')prof()},
 fs(v){S.fs=+v;applyUI();save();prof()},
 pset(v){S[v]=!S[v];applyUI();save();prof()},
 speed(v){S.speed=v;save();prof()},
 site(){location.href='about.html'},
 summ(){summary()},
 copysum(){const t=sumText();try{navigator.clipboard.writeText(t).then(()=>toast(L('Kopiert','Copied')),()=>toast(L('Kopieren nicht möglich','Copy not possible')))}catch(e){toast(L('Kopieren nicht möglich','Copy not possible'))}},
 printsum(){try{window.print()}catch(e){toast(L('Drucken geht hier nicht. Nutze Kopieren.','Printing is not available here. Use copy.'))}},
 sharesum(){try{if(navigator.share){navigator.share({title:'Dexi',text:sumText()}).catch(()=>{});return}}catch(e){}A.copysum()},
 psup(v){S.sup=S.sup.includes(v)?S.sup.filter(x=>x!==v):[...S.sup,v];save();prof()},
 chmed(){S.step=3;S.ed=1;onb()},
 chco(){S.step=4;S.ed=1;onb()},
 copick(v){if(!S.co.includes(v))S.co.push(v);save();onb();toast(LL(COMOR.find(x=>x[0]===v)[1])+L(' erkannt und gespeichert',' recognised and saved'));setTimeout(()=>{const c=$('con');if(c)c.focus()},50)},
 coadd(){const t=(($('con')||{}).value||'').trim();if(t.length<2)return toast(L('Bitte eine Erkrankung eingeben','Please type a condition'));
  const m=coMatch(t);if(m.length&&coNorm(t).length>=3&&!S.co.includes(m[0][0]))return A.copick(m[0][0]);
  S.cox=S.cox||[];if(!S.cox.includes(t))S.cox.push(t);save();onb();toast(t+L(' gespeichert',' saved'))},
 coraw(){const t=(($('con')||{}).value||'').trim();if(t.length<2)return;S.cox=S.cox||[];if(!S.cox.includes(t))S.cox.push(t);save();onb();toast(t+L(' gespeichert',' saved'))},
 codel(v){S.co=S.co.filter(x=>x!==v);save();onb()},
 coxdel(v){S.cox.splice(+v,1);save();onb()},
 xadd(){const n=($('xmn')||{}).value,t=($('xmt')||{}).value||'mo';if(!n||!n.trim())return toast(L('Bitte einen Namen eingeben','Please enter a name'));S.xmeds.push({n:n.trim(),t});save();onb()},
 xsug(v){const c=COMOR.find(x=>x[0]===v);S.xmeds.push({n:LL(c[6]),t:v==='thy'?'mo':v==='bp'||v==='lip'?'ab':'mo'});save();onb()},
 xdel(v){S.xmeds.splice(+v,1);save();onb()},
 heat(){S.heat=!S.heat;if((S.life==='B01'||S.life==='B02')&&!S.lifeDone)S.life=S.heat?'B02':'B01';mapTop();mapCard();save();prof();toast(S.heat?L('Hitze-Modus an','Heat mode on'):L('Hitze-Modus aus','Heat mode off'))},
 relapse(){relapseSheet()},
 relon(){S.relapse=S.days;S.hadRelapse=true;S.hand=S.life=null;save();unsheet();walkTo('r')},
 relend(){S.relapse=null;S.gentle=3;newDay();save();toast(L('Sanfter Neustart mit 3 leichten Tagen','Gentle restart with 3 light days'));show('mapv');mapTop();mapCard()},
 unsheet(){unsheet()},
 treatok(){S.inf.push(S.days+1);newDay();walkTo('t',()=>{const m=MED(S.med);if(m&&m.light)S.gentle=Math.max(S.gentle,1)})},
 back(v){welcome(v)},
 backgo(v){if(v==='sym'){relapseSheet();return}if(v==='low')S.gentle=2;else S.gentle=1;newDay();save();unsheet();show('mapv');mapTop();mapCard()},
 feel(v){S.feel.push(v);S.level=v==='much'?0:v==='more'?2:1;save();weekly(v)},
 nextday(){clearAll();unsheet();gEnd();newDay();show('mapv');mapTop();mapCard();scrollMap(focusY(S.days),600);toast(L('Ein neuer Tag beginnt','A new day begins'))},
 factx(){S.fact=false;mapCard()},
 seedask(){if(!API.user)return toast(L('Bitte zuerst einloggen. Der Link füllt nur dein eigenes Konto.','Please log in first. The link only fills your own account.'));sheet(`<div class="ibx pu">${ic('database',28,2)}</div><h3>${L('Demo-Daten laden?','Load demo data?')}</h3><p class="t">${L('Dein Konto wird mit 3 Monaten Beispieldaten gefüllt (Spiele, Check-ins, Behandlungstage). Dein bisheriger Fortschritt in diesem Konto wird ersetzt. Nur wer dein Passwort kennt, sieht diese Daten.','Your account is filled with 3 months of example data (games, check-ins, treatment days). Any progress already in this account is replaced. Only someone with your password can see this data.')}</p><button class="big" data-act="seedgo">${L('Ja, Demo-Daten laden','Yes, load demo data')}</button><button class="big soft" data-act="unsheet" style="margin-top:10px">${L('Abbrechen','Cancel')}</button>`)},
 seedgo(){unsheet();clearAll();gEnd();seed90();try{history.replaceState(null,'',location.pathname)}catch(e){}buildMap();mapTop();$('mapv').classList.toggle('unl',true);show('mapv');scrollMap(focusY(S.days));mapCard();toast(L('3 Monate Demo-Daten geladen','3 months of demo data loaded'))},
 sumn(v){S.sumN=+v;save();summary()},
 persona(v){if(API.demo)setDemo(false);clearAll();unsheet();gEnd();const lg=S.lang,ui={fs:S.fs,hc:S.hc,ez:S.ez,speed:S.speed};S=Object.assign(blank(lg),ui);
  if(v==='lena'){Object.assign(S,{name:'Lena',diag:'lt1',sup:['hand','str','org'],med:'none',onb:true,trialAt:Date.now()-3*864e5,hist:['d','d','r','d','d'],days:5,cal:4,wxlog:['sun','cloud','fog','sun','cloud'],plays:{piano:2,marmot:1,tilt:1},stars:{piano:2,marmot:2,tilt:1},best:{piano:3,marmot:11,tilt:4},played:4,prac:{0:1,1:2,3:1,4:1}});newDay()}
  else{Object.assign(S,{name:'Jacob',diag:'m15',sup:['hand','fat','org'],med:'tecfidera',onb:true,trialAt:Date.now()-26*864e5});demoFwd(23)}
  save();buildMap();mapTop();$('mapv').classList.toggle('unl',S.unl);show('mapv');scrollMap(focusY(S.days));mapCard();toast(L(`Demo als ${S.name}`,`Demo as ${S.name}`))},
 demo(v){if(v==='taps'){TAPS=!TAPS;try{localStorage.setItem('dexi.taps',TAPS?'1':'')}catch(e){}toast(TAPS?L('Tipp-Markierungen an','Tap markers on'):L('Tipp-Markierungen aus','Tap markers off'));return prof()}
  if(v==='tour')return tourGo(0);
  clearAll();unsheet();
  if(v.startsWith('p:'))return A.persona(v.slice(2));
  if(v==='fwd'){demoFwd(23);buildMap();mapTop();show('mapv');scrollMap(focusY(S.days));mapCard();toast(L('Beispiel-Fortschritt geladen','Example progress loaded'))}
  if(v==='next'){newDay();show('mapv');mapTop();mapCard();scrollMap(focusY(S.days),600);toast(L('Ein neuer Tag beginnt','A new day begins'))}
  if(v==='treat'){show('mapv');scrollMap(focusY(S.days));later(treatDay,500)}
  if(v==='pause'){show('mapv');scrollMap(focusY(S.days));$('dim').classList.add('on');$('mapv').classList.add('dim');$('later').textContent=L('Drei Tage später','Three days later');later(()=>$('later').classList.add('on'),300);later(()=>{S.pause=S.days;save();drawDots()},1200);later(()=>{$('later').classList.remove('on');welcome()},2500)}
  if(v==='week'){show('mapv');later(()=>weekly(),300)}
  if(v==='unlock'){if(S.days<23)demoFwd(23);buildMap();mapTop();later(unlock,200)}
  if(v==='remind'){show('mapv');S.remFlip=!S.remFlip;const d=S.remFlip;later(()=>remind(d),300)}
  if(v==='trial'){if(!S.trialAt)S.trialAt=Date.now();const since=Math.floor((Date.now()-S.trialAt)/864e5);S.sub=false;S.trialShift=trialLeft()>2?30-since-2:30-since;save();today();toast(trialLeft()?L('Noch 2 Tage Testmonat','2 days of the free month left'):L('Testmonat beendet','Free month ended'))}
  if(v==='reset'){const lg=S.lang;try{localStorage.removeItem(storeKey())}catch(e){}S=blank(lg);if(API.user){S.name=API.user.charAt(0).toUpperCase()+API.user.slice(1);save()}applyUI();buildMap();mapTop();$('mapv').classList.remove('unl');splash()}}
};

scr.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(a&&!a.disabled&&A[a.dataset.act]){if(a.tagName==='A'||a.dataset.hold)return;
 if(a.dataset.load){if(a.classList.contains('busy'))return;const keep=a.innerHTML;a.classList.add('busy');a.setAttribute('aria-busy','true');a.innerHTML=`<span class="spin"></span>${a.dataset.busy||''}`;
  setTimeout(()=>{A[a.dataset.act](a.dataset.v);if(a.isConnected){a.classList.remove('busy');a.removeAttribute('aria-busy');a.innerHTML=keep}},+a.dataset.load);return}
 A[a.dataset.act](a.dataset.v)}});
/* Gedrückt halten: füllt sich in 1,2 s, loslassen bricht ab */
let HB=null,HT=0;
function holdStart(b){if(HB||b.disabled||b.classList.contains('held'))return;HB=b;b.classList.add('holding');
 HT=setTimeout(()=>{b.classList.remove('holding');b.classList.add('held');try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}
  const sp=b.querySelector('span');if(sp)sp.innerHTML=ic('circle-check',20,2.4)+L('Erledigt','Done');HB=null;setTimeout(()=>A[b.dataset.act](b.dataset.v),380)},1200)}
function holdEnd(){if(!HB)return;clearTimeout(HT);HB.classList.remove('holding');HB=null}
scr.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-hold]');if(b){e.preventDefault();holdStart(b)}});
['pointerup','pointercancel','pointerleave'].forEach(t=>scr.addEventListener(t,holdEnd));
scr.addEventListener('pointerout',e=>{if(HB&&!HB.contains(e.relatedTarget))holdEnd()});
scr.addEventListener('contextmenu',e=>{if(e.target.closest('[data-hold]'))e.preventDefault()});
scr.addEventListener('keydown',e=>{const b=e.target.closest&&e.target.closest('[data-hold]');if(b&&(e.key===' '||e.key==='Enter')){e.preventDefault();if(!e.repeat)holdStart(b)}});
scr.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.remt)A.remt(e.target.value)});
scr.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')holdEnd()});
$('notif').addEventListener('click',()=>$('notif').classList.remove('on'));
$('dim').addEventListener('click',()=>{if($('sheet').querySelector('[data-act=unsheet]'))unsheet()});

function startJourney(){show('mapv');buildMap();mapTop();$('mcard').className='off';scrollMap(focusY(0));
 later(()=>{mapCard();toast(L('Deine Reise beginnt an der Kemptner Hütte','Your journey starts at the Kemptner Hut'))},700)}

/* Größe: auf dem Handy Vollbild, sonst iPhone-Rahmen */
function fit(){const web=innerWidth>=900&&innerHeight>=560,mob=!web&&innerWidth<=520,de=document.documentElement;de.classList.toggle('web',web);de.classList.toggle('mob',mob);
 /* echtes Handy: keine gemalte Statusleiste, das Handy hat seine eigene */
 const real=mob&&!/[#&]frame\b/.test(location.hash)&&(('ontouchstart' in window)||(window.matchMedia&&matchMedia('(pointer: coarse)').matches));de.classList.toggle('real',real);
 if(web){scr.style.setProperty('--h',innerHeight+'px');scr.style.setProperty('--top','26px');$('phone').style.transform='none';$('pbox').style.width=innerWidth+'px';$('pbox').style.height=innerHeight+'px';
  const nz=Math.max(1,Math.min(1.45,(innerWidth-248)/390));if(Math.abs(nz-MZ)>.01){MZ=nz;scr.style.setProperty('--mz',MZ)}try{drawSide()}catch(e){}return}
 if(MZ!==1){MZ=1;scr.style.setProperty('--mz',1)}
 if(mob){const s=innerWidth/390,h=innerHeight/s;scr.style.setProperty('--h',h+'px');scr.style.setProperty('--top',real?'16px':'62px');$('phone').style.transform=`scale(${s})`;$('pbox').style.width=innerWidth+'px';$('pbox').style.height=innerHeight+'px'}
 else{const s=Math.min(1,(innerHeight-32)/868,(innerWidth-32)/414);scr.style.setProperty('--h','844px');scr.style.setProperty('--top','62px');$('phone').style.transform=`scale(${s})`;$('pbox').style.width=414*s+'px';$('pbox').style.height=868*s+'px'}}
scr.addEventListener('scroll',()=>{scr.scrollTop=0;scr.scrollLeft=0});
const ro=new ResizeObserver(fit);ro.observe(document.body);fit();
window.addEventListener('resize',fit);window.addEventListener('orientationchange',()=>setTimeout(fit,250));
try{window.visualViewport&&visualViewport.addEventListener('resize',fit)}catch(e){}
/* Auf dem Handy darf nur scrollen, was wirklich scrollen kann (Seiten, Karte, Listen). Sonst bleibt der Bildschirm stehen:
   kein Wackeln beim Spielen, keine Browser-Leisten, die auf- und zugehen. */
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)return;let el=e.target;
 while(el&&el.nodeType===1&&el!==document.body){const cs=getComputedStyle(el);
  if(/(auto|scroll)/.test(cs.overflowY+cs.overflowX)&&(el.scrollHeight>el.clientHeight+1||el.scrollWidth>el.clientWidth+1))return;el=el.parentElement}
 if(e.cancelable)e.preventDefault()},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());

/* Start */
try{API.demo=localStorage.getItem('dexi.demo')==='1'}catch(e){}
S=load()||blank('de');realDay();
try{const hl=(location.hash||'').slice(1);if(hl==='en'||hl==='de')S.lang=hl;else if(!S.onb){const sl=localStorage.getItem('dexi.lang');if(sl==='en'||sl==='de')S.lang=sl}}catch(e){}
if(S.wx&&!S.hand&&S.relapse==null)pickTasks();
document.documentElement.lang=S.lang;applyUI();mapArt();buildMap();mapTop();
splash();
/* Links von der Über-Seite: #de / #en (Sprache), #lena / #jacob (Demo), #games (gleich spielen) */
function hashGo(){const h=location.hash.slice(1);if((h==='en'||h==='de')&&h!==S.lang){S.lang=h;save();rerender()}
 if(h==='lena'||h==='jacob')A.persona(h);if(h==='games'){if(!S.onb)A.persona('lena');gamesPage()}if(h==='seed90')A.seedask();if(h==='tour')tourGo(0)}
window.addEventListener('hashchange',hashGo);try{if(location.hash.length>1)hashGo()}catch(e){}
boot();
window.addEventListener('message',e=>{if(e.source!==window.parent)return;const d=e.data;if(d&&d.dexi==='persona'&&(d.v==='lena'||d.v==='jacob'))A.persona(d.v)});
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&window.isSecureContext)navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
}
