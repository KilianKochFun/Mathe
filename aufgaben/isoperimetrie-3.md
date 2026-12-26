---
titel: Krümmung
reihe: Isoperimetrie
nummer: 3
studium: Bachelor
gebiet: Differentialgleichungen
thema: Geometrische Flüsse
umfang: mittel
---
$\gamma:\mathbb R/L\mathbb Z\to\mathbb R^2$ ist eine glatte, einfach geschlossene Kurve mit Länge $L$, nach Bogenlänge parametrisiert und gegen den Uhrzeigersinn durchlaufen. Sie umschließt die Fläche $A$. $T=\gamma'$ ist der Tangentenvektor, $N$ seine Drehung um $90^\circ$ nach links, und die Krümmung $\kappa$ ist definiert durch
$$\gamma''=\kappa N.$$

Benutzen darfst du den Umlaufsatz $\int_0^L\kappa\,ds=2\pi$ und die isoperimetrische Ungleichung $4\pi A\le L^2$ (Gleichheit nur für Kreise).

## (a)
Zeige $N'=-\kappa T$.

### Tipp
$T$ und $N$ sind in jedem Punkt eine Orthonormalbasis.

### Lösung
Aus $N\cdot N=1$ folgt $N'\cdot N=0$. Aus $N\cdot T=0$ folgt
$$N'\cdot T=-N\cdot T'=-N\cdot\kappa N=-\kappa.$$
Weil $T,N$ eine Orthonormalbasis ist, heißt das $N'=-\kappa T$.

## (b)
Zeige $\int_0^L\kappa\,\gamma\cdot N\,ds=-L$.

### Tipp
$\kappa N=\gamma''$.

### Lösung
Partielle Integration auf $\mathbb R/L\mathbb Z$ hat keine Randterme:
$$\begin{aligned}
\int_0^L\gamma\cdot\kappa N\,ds&=\int_0^L\gamma\cdot\gamma''\,ds\\[4pt]
&=-\int_0^L|\gamma'|^2\,ds=-L.
\end{aligned}$$

## (c)
Zeige
$$\int_0^L\kappa^2\,ds\ge\frac{4\pi^2}L.$$
Wann gilt Gleichheit?

### Tipp
Cauchy–Schwarz mit dem Umlaufsatz.

### Ergebnis
Gleichheit gilt genau für Kreise.

### Lösung
Cauchy–Schwarz gibt
$$4\pi^2=\Big(\int_0^L\kappa\,ds\Big)^2\le L\int_0^L\kappa^2\,ds.$$
Gleichheit gilt genau dann, wenn $\kappa$ konstant ist, also $\kappa=\frac{2\pi}L$. Dann ist nach (a)
$$\Big(\gamma+\frac1\kappa N\Big)'=T-T=0.$$
Also ist $\gamma+\frac1\kappa N$ ein fester Punkt, und $\gamma$ hat von ihm den Abstand $\frac1\kappa=\frac L{2\pi}$. Das ist ein Kreis. Umgekehrt ist beim Kreis $\kappa$ konstant.

## (d)
Für konvexe Kurven ($\kappa\ge0$) gilt die Ungleichung von Gage:
$$\int_0^L\kappa^2\,ds\ge\frac{\pi L}A.$$
Ist diese Schranke stärker oder schwächer als $\int_0^L\kappa^2\,ds\ge\frac{4\pi^2}L$?

### Tipp
Isoperimetrische Ungleichung.

### Ergebnis
Die Schranke von Gage ist stärker. Gleich sind beide nur für Kreise.

### Lösung
Es ist
$$\frac{\pi L}A\ge\frac{4\pi^2}L\quad\Longleftrightarrow\quad L^2\ge4\pi A,$$
und das ist die isoperimetrische Ungleichung.

## (e)
Berechne die Schranken $\frac{4\pi^2}L$ und $\frac{\pi L}A$ näherungsweise für ein sehr dünnes Rechteck mit Seiten $1$ und $\varepsilon$ (Ecken abgerundet). Was passiert für $\varepsilon\to0$?

### Tipp
$L\approx2$ und $A\approx\varepsilon$.

### Ergebnis
$\frac{4\pi^2}L\approx2\pi^2$ bleibt beschränkt, $\frac{\pi L}A\approx\frac{2\pi}\varepsilon$ geht gegen $\infty$.

### Lösung
Mit $L\approx2$ und $A\approx\varepsilon$ stehen die beiden Werte sofort da.

Nur die Schranke von Gage sieht, was wirklich passiert: Rundet man die kurzen Seiten zu zwei Halbkreisen mit Radius $\frac\varepsilon2$, dann ist dort $\kappa=\frac2\varepsilon$, und sie haben zusammen die Länge $\pi\varepsilon$. Also ist
$$\int_0^L\kappa^2\,ds=\frac4{\varepsilon^2}\cdot\pi\varepsilon=\frac{4\pi}\varepsilon.$$
Das ist dieselbe Größenordnung wie $\frac{2\pi}\varepsilon$.
