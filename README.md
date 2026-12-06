# Oklahoma Live Weather

Live rainfall, radar and storm desk for the Bradley, OK 20-mile zone, plus rainfall for any US place.

- `index.html` runs in live mode: NEXRAD storm attributes (hail, POSH, meso, TVS), MRMS radar rainfall 1-72 h, KTLX reflectivity and velocity, TDWR OKC, HRRR future radar and 15-minute rain, SPC outlooks, local storm reports, NWS alerts and Open-Meteo forecasts. Refreshes every 2 minutes.
- `snapshot.html` is the Dec 5 2026 snapshot copy.

Data: NOAA/NWS, NOAA MRMS, Iowa Environmental Mesonet, SPC, Open-Meteo, Esri World Imagery. HD radar: NWS opengeo KTLX super-resolution reflectivity. An optional Grid layer (off by default) shows HIFLD/EIA power infrastructure; endpoints withheld in public HIFLD data are marked "Public Vertex" (Requires HIFLD/EIA GIS Layer). Risk percentages are a screening index, not an official forecast.
