#!/bin/sh
# the stop renders are the same page with body.stop (and body.off for the offline failure state)
cd "$(dirname "$0")"
for p in ios android; do
  sed -e 's|<title>Coulomb · Charging now|<title>Coulomb · Stop charging|' -e 's|^<body>|<body class="stop off">|' $p.html > $p-stop.html
done
