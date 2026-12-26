---
titel: Die isoperimetrische Ungleichung
reihe: Isoperimetrie
nummer: 2
studium: Bachelor
gebiet: Differentialgleichungen
thema: Geometrische Flüsse
umfang: mittel
---
$\gamma:\mathbb R/L\mathbb Z\to\mathbb R^2$ ist eine glatte, einfach geschlossene Kurve mit Länge $L$, nach Bogenlänge parametrisiert ($|\gamma'|=1$) und gegen den Uhrzeigersinn durchlaufen. Sie umschließt die Fläche $A$. $N$ ist die Drehung von $\gamma'$ um $90^\circ$ nach links, also die innere Normale.

Benutzen darfst du die Wirtinger-Ungleichung: Für $u\in H^1(\mathbb R/L\mathbb Z)$ mit $\int_0^Lu\,ds=0$ ist
$$\int_0^Lu^2\,ds\le\frac{L^2}{4\pi^2}\int_0^L(u')^2\,ds.$$

## (a)
Zeige
$$A=-\frac12\int_0^L\gamma\cdot N\,ds.$$

### Tipp
Satz von Gauß für das Vektorfeld $x\mapsto x$.

### Lösung
Das Vektorfeld $x\mapsto x$ hat in $\mathbb R^2$ Divergenz 2, und die äußere Normale ist $-N$. Der Satz von Gauß auf dem umschlossenen Gebiet gibt
$$2A=\int_0^L\gamma\cdot(-N)\,ds.$$

## (b)
Zeige
$$4\pi A\le L^2.$$

### Tipp
Verschiebe die Kurve so, dass $\int_0^L\gamma\,ds=0$ ist, und schätze $A=-\frac12\int_0^L\gamma\cdot N\,ds$ ab.

### Lösung
$L$ und $A$ ändern sich beim Verschieben nicht. Sei also $\int_0^L\gamma\,ds=0$. Mit (a), Cauchy–Schwarz und Wirtinger für beide Komponenten von $\gamma$ folgt
$$\begin{aligned}
2A&=-\int_0^L\gamma\cdot N\,ds\le\int_0^L|\gamma|\,ds\\[4pt]
&\le\sqrt L\,\Big(\int_0^L|\gamma|^2\,ds\Big)^{1/2}\\[4pt]
&\le\sqrt L\cdot\frac L{2\pi}\Big(\int_0^L|\gamma'|^2\,ds\Big)^{1/2}=\frac{L^2}{2\pi}.
\end{aligned}$$
Im letzten Schritt ist $|\gamma'|=1$ eingegangen.

## (c)
Zeige, dass in $4\pi A\le L^2$ nur für Kreise Gleichheit gilt.

### Tipp
Geh die Abschätzungen aus (b) einzeln durch. Was heißt Gleichheit bei Cauchy–Schwarz?

### Lösung
Beim Kreis mit Radius $r$ ist $4\pi\cdot\pi r^2=(2\pi r)^2$.

Umgekehrt gelte Gleichheit, und die Kurve sei wieder so verschoben, dass $\int_0^L\gamma\,ds=0$ ist. Dann sind alle Schritte aus (b) Gleichheiten. Cauchy–Schwarz für $|\gamma|$ und $1$ sagt, dass $|\gamma|$ konstant ist. Aus der Gleichheit bei Wirtinger folgt
$$L\,|\gamma|^2=\int_0^L|\gamma|^2\,ds=\frac{L^2}{4\pi^2}\cdot L,$$
also $|\gamma|=\frac L{2\pi}$. Die Kurve liegt damit auf einem Kreis mit Umfang $L$. Sie ist einfach geschlossen und hat selbst Länge $L$, also ist sie der ganze Kreis.

## (d)
Fasse $\gamma$ als komplexwertige Funktion auf, $\gamma(s)=\sum_{n\in\mathbb Z}\hat\gamma(n)\,e^{2\pi i n s/L}$. Drücke $L^2-4\pi A$ durch die $\hat\gamma(n)$ aus. Lies daran $4\pi A\le L^2$ und den Gleichheitsfall direkt ab.

### Tipp
$|\gamma'|=1$ gibt $L=\int_0^L|\gamma'|^2\,ds$. Für $A$ brauchst du den Imaginärteil von $\overline\gamma\,\gamma'$.

### Ergebnis
$$L^2-4\pi A=4\pi^2\sum_{n\in\mathbb Z}(n^2-n)\,|\hat\gamma(n)|^2.$$

### Lösung
**Länge.** Parseval für $\gamma'$ gibt
$$L=\int_0^L|\gamma'|^2\,ds=L\sum_{n\in\mathbb Z}\frac{4\pi^2n^2}{L^2}\,|\hat\gamma(n)|^2,$$
also $L^2=4\pi^2\sum_nn^2|\hat\gamma(n)|^2$.

**Fläche.** Drehen um $90^\circ$ nach links ist Multiplikation mit $i$, also $N=i\gamma'$ und
$$\gamma\cdot N=\operatorname{Re}(\overline\gamma\,i\gamma')=-\operatorname{Im}(\overline\gamma\,\gamma').$$
Mit (a) und Parseval folgt
$$\begin{aligned}
A&=\frac12\operatorname{Im}\int_0^L\overline\gamma\,\gamma'\,ds\\[4pt]
&=\frac12\operatorname{Im}\Big(L\sum_{n\in\mathbb Z}\frac{2\pi i n}L\,|\hat\gamma(n)|^2\Big)\\[4pt]
&=\pi\sum_{n\in\mathbb Z}n\,|\hat\gamma(n)|^2.
\end{aligned}$$

**Ablesen.** Zusammen ist das die Formel. Für ganze $n$ ist $n^2-n=n(n-1)\ge0$, also $L^2\ge4\pi A$. Null ist der Faktor nur für $n=0$ und $n=1$. Bei Gleichheit ist also
$$\gamma(s)=\hat\gamma(0)+\hat\gamma(1)\,e^{2\pi i s/L},$$
und das ist ein Kreis.
