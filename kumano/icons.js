/*
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
const icons = {
  "Map": "<path d=\"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z\"/><path d=\"M15 5.764v15\"/><path d=\"M9 3.236v15\"/>",
  "TrainFront": "<path d=\"M8 3.1V7a4 4 0 0 0 8 0V3.1\"/><path d=\"m9 15-1-1\"/><path d=\"m15 15 1-1\"/><path d=\"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z\"/><path d=\"m8 19-2 3\"/><path d=\"m16 19 2 3\"/>",
  "Backpack": "<path d=\"M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\"/><path d=\"M8 10h8\"/><path d=\"M8 18h8\"/><path d=\"M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6\"/><path d=\"M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2\"/>",
  "ShieldCheck": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>",
  "Printer": "<path d=\"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><path d=\"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\" rx=\"1\"/>",
  "Smartphone": "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"/><path d=\"M12 18h.01\"/>",
  "CalendarDays": "<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M8 14h.01\"/><path d=\"M12 14h.01\"/><path d=\"M16 14h.01\"/><path d=\"M8 18h.01\"/><path d=\"M12 18h.01\"/><path d=\"M16 18h.01\"/>",
  "UserRound": "<circle cx=\"12\" cy=\"8\" r=\"5\"/><path d=\"M20 21a8 8 0 0 0-16 0\"/>",
  "Plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"/>",
  "MountainSnow": "<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/><path d=\"M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19\"/>",
  "MapPin": "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>",
  "SlidersHorizontal": "<path d=\"M10 5H3\"/><path d=\"M12 19H3\"/><path d=\"M14 3v4\"/><path d=\"M16 17v4\"/><path d=\"M21 12h-9\"/><path d=\"M21 19h-5\"/><path d=\"M21 5h-7\"/><path d=\"M8 10v4\"/><path d=\"M8 12H3\"/>",
  "ChevronRight": "<path d=\"m9 18 6-6-6-6\"/>",
  "ChevronDown": "<path d=\"m6 9 6 6 6-6\"/>",
  "CloudSun": "<path d=\"M12 2v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"M20 12h2\"/><path d=\"m19.07 4.93-1.41 1.41\"/><path d=\"M15.947 12.65a4 4 0 0 0-5.925-4.128\"/><path d=\"M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z\"/>",
  "CloudRain": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M16 14v6\"/><path d=\"M8 14v6\"/><path d=\"M12 16v6\"/>",
  "CloudLightning": "<path d=\"M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973\"/><path d=\"m13 12-3 5h4l-3 5\"/>",
  "CloudSnow": "<path d=\"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242\"/><path d=\"M8 15h.01\"/><path d=\"M8 19h.01\"/><path d=\"M12 17h.01\"/><path d=\"M12 21h.01\"/><path d=\"M16 15h.01\"/><path d=\"M16 19h.01\"/>",
  "Sunset": "<path d=\"M12 10V2\"/><path d=\"m4.93 10.93 1.41 1.41\"/><path d=\"M2 18h2\"/><path d=\"M20 18h2\"/><path d=\"m19.07 10.93-1.41 1.41\"/><path d=\"M22 22H2\"/><path d=\"m16 6-4 4-4-4\"/><path d=\"M16 18a4 4 0 0 0-8 0\"/>",
  "Sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2\"/><path d=\"M12 20v2\"/><path d=\"m4.93 4.93 1.41 1.41\"/><path d=\"m17.66 17.66 1.41 1.41\"/><path d=\"M2 12h2\"/><path d=\"M20 12h2\"/><path d=\"m6.34 17.66-1.41 1.41\"/><path d=\"m19.07 4.93-1.41 1.41\"/>",
  "ClipboardCheck": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>",
  "Ticket": "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"/><path d=\"M13 5v2\"/><path d=\"M13 17v2\"/><path d=\"M13 11v2\"/>",
  "Footprints": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>",
  "BedDouble": "<path d=\"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8\"/><path d=\"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4\"/><path d=\"M12 4v6\"/><path d=\"M2 18h20\"/>",
  "Utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/><path d=\"M7 2v20\"/><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"/>",
  "BusFront": "<path d=\"M4 6 2 7\"/><path d=\"M10 6h4\"/><path d=\"m22 7-2-1\"/><rect width=\"16\" height=\"16\" x=\"4\" y=\"3\" rx=\"2\"/><path d=\"M4 11h16\"/><path d=\"M8 15h.01\"/><path d=\"M16 15h.01\"/><path d=\"M6 19v2\"/><path d=\"M18 21v-2\"/>",
  "Ship": "<path d=\"M12 10.189V14\"/><path d=\"M12 2v3\"/><path d=\"M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6\"/><path d=\"M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76\"/><path d=\"M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1\"/>",
  "BookOpen": "<path d=\"M12 7v14\"/><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"/>",
  "Check": "<path d=\"M20 6 9 17l-5-5\"/>",
  "Clock3": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6h4\"/>",
  "X": "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
  "RotateCcw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"/><path d=\"M3 3v5h5\"/>",
  "RefreshCw": "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"/><path d=\"M21 3v5h-5\"/><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"/><path d=\"M8 16H3v5\"/>",
  "NotebookPen": "<path d=\"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4\"/><path d=\"M2 6h4\"/><path d=\"M2 10h4\"/><path d=\"M2 14h4\"/><path d=\"M2 18h4\"/><path d=\"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/>",
  "CloudCheck": "<path d=\"m17 15-5.5 5.5L9 18\"/><path d=\"M5.516 16.07A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 3.501 7.327\"/>",
  "Route": "<circle cx=\"6\" cy=\"19\" r=\"3\"/><path d=\"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15\"/><circle cx=\"18\" cy=\"5\" r=\"3\"/>",
  "CheckCircle2": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
  "Info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4\"/><path d=\"M12 8h.01\"/>",
  "TriangleAlert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
  "Cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"/>",
  "PlaneTakeoff": "<path d=\"M2 22h20\"/><path d=\"M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z\"/>",
  "Phone": "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"/>",
  "Mountain": "<path d=\"m8 3 4 8 5-5 5 15H2L8 3z\"/>",
  "LifeBuoy": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m4.93 4.93 4.24 4.24\"/><path d=\"m14.83 9.17 4.24-4.24\"/><path d=\"m14.83 14.83 4.24 4.24\"/><path d=\"m9.17 14.83-4.24 4.24\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/>",
  "Download": "<path d=\"M12 15V3\"/><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><path d=\"m7 10 5 5 5-5\"/>",
  "WifiOff": "<path d=\"M12 20h.01\"/><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"/><path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\"/><path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\"/><path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\"/><path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\"/><path d=\"m2 2 20 20\"/>",
  "CloudDownload": "<path d=\"M12 13v8l-4-4\"/><path d=\"m12 21 4-4\"/><path d=\"M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284\"/>",
  "CircleCheck": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m9 12 2 2 4-4\"/>",
  "ArrowLeft": "<path d=\"m12 19-7-7 7-7\"/><path d=\"M19 12H5\"/>",
  "FolderOpen": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"/>",
  "HardDrive": "<path d=\"M10 16h.01\"/><path d=\"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><path d=\"M21.946 12.013H2.054\"/><path d=\"M6 16h.01\"/>"
};
const Gate = "<svg viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"><path d=\"M2 5q18 5 36 0l-3 5H5zM5 14h30M12 14L9 35m19-21 3 21M4 21h32M20 14v7M6 35h26\"/></svg>";
const Pagoda = "<svg viewBox=\"0 0 40 40\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M20 2v5M18 5h4m-2 2Q15 12 7 13l5 2h16l5-2q-8-1-13-6zM13 15v4l-8 3 5 1h20l5-1-8-3v-4M13 19h14M12 23v4l-9 3 6 1h22l6-1-9-3v-4M12 27h16M11 31v5m6-5v5m6-5v5m6-5v5M6 36h28\"/></svg>";
const scene = "<svg class=\"scene\" viewBox=\"0 0 370 145\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n<circle cx=\"276\" cy=\"48\" r=\"23\" class=\"sun-disk\"/>\n<path fill=\"white\" opacity=\".9\" d=\"M278 57q0-12 14-10c3-19 34-19 36 1q16-2 17 9zm-77 13q0-8 10-8c3-12 23-13 26 1q11-1 11 7z\"/>\n<path fill=\"#bbd6cf\" d=\"M86 145l85-39 16-2 33-20 15 4 24-15 10 3 15 11 24-11 10 2 31-19 21-6v92\"/>\n<path fill=\"#91b9a9\" d=\"M70 145l65-15 50-15 15 1 41-18 11-1 31-9 22 9 44-15 21-11v74\"/>\n<path fill=\"#6ea08d\" d=\"M122 145l50-11 42-8 32-18 14-1 23-6 24 1 25-12 38-4v59\"/>\n<path fill=\"#508673\" d=\"M190 145l80-26 30 1 70-26v51\"/>\n<path fill=\"#447963\" transform=\"translate(213.00 154.00) scale(0.17)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(217.25 153.37) scale(0.55)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(221.50 152.74) scale(0.53)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(225.75 152.11) scale(0.50)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(230.00 151.48) scale(0.48)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(234.25 150.85) scale(0.46)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(238.50 150.22) scale(0.44)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(242.75 149.59) scale(0.42)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(247.00 148.96) scale(0.40)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(251.25 148.33) scale(0.38)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(255.50 147.70) scale(0.36)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(259.75 147.07) scale(0.34)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(264.00 146.44) scale(0.32)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(268.25 145.81) scale(0.30)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(272.50 145.18) scale(0.29)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(276.75 144.55) scale(0.27)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(281.00 143.92) scale(0.26)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(285.25 143.29) scale(0.64)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(289.50 142.66) scale(0.63)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(293.75 142.03) scale(0.62)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(298.00 141.40) scale(0.60)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(302.25 140.77) scale(0.59)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(306.50 140.14) scale(0.58)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(310.75 139.51) scale(0.57)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(315.00 138.88) scale(0.56)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(319.25 138.25) scale(0.55)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(323.50 137.62) scale(0.54)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(327.75 136.99) scale(0.53)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(332.00 136.36) scale(0.53)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(336.25 135.73) scale(0.52)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(340.50 135.10) scale(0.51)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(344.75 134.47) scale(0.51)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(349.00 133.84) scale(0.50)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(353.25 133.21) scale(0.90)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(357.50 132.58) scale(0.90)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(361.75 131.95) scale(0.89)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#447963\" transform=\"translate(366.00 131.32) scale(0.89)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(370.25 130.69) scale(0.89)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/><path fill=\"#306651\" transform=\"translate(374.50 130.06) scale(0.89)\" d=\"M0-40l-5 12h3l-6 9h4l-7 11h5l-6 8h24L6-8h5L4-19h4L2-28h3Z\"/>\n<path fill=\"#2c5c4e\" d=\"M227 145q98-21 143-33v33\"/>\n</svg>";
