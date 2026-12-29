---
titel: Die Hopf-Abbildung
reihe: Hopf-Invariante
nummer: 1
studium: Master
gebiet: Geometrie und Topologie
thema: Topologie
umfang: kurz
---
Diese Reihe führt die Hopf-Invariante ein: eine ganze Zahl $Q$, die Abbildungen $\mathbb S^3\to\mathbb S^2$ bis auf Homotopie unterscheidet. Heinz Hopf hat sie 1931 gefunden. Das war eine Überraschung, denn $\mathbb S^3$ hat eine höhere Dimension als $\mathbb S^2$, und trotzdem sind nicht alle Abbildungen zusammenziehbar. Mit $Q$ arbeitet danach die Reihe Hopfionen.

Schreibe $\mathbb S^3=\{(z,w)\in\mathbb C^2:|z|^2+|w|^2=1\}$ und $\mathbb S^2\subset\mathbb C\times\mathbb R=\mathbb R^3$. Die Hopf-Abbildung ist
$$h(z,w)=\big(2z\bar w,\ |z|^2-|w|^2\big).$$
Die Faser von $h$ über $p\in\mathbb S^2$ ist das Urbild $h^{-1}(p)$.

## (a)
Zeige, dass $h$ nach $\mathbb S^2$ abbildet und dass $h(e^{it}z,e^{it}w)=h(z,w)$ für alle $t\in\mathbb R$ gilt.

### Lösung
Es ist
$$\begin{aligned}
&|2z\bar w|^2+\big(|z|^2-|w|^2\big)^2\\[2pt]
&\qquad=\big(|z|^2+|w|^2\big)^2=1.
\end{aligned}$$
In $z\bar w$ und in den Beträgen hebt sich $e^{it}$ weg.

## (b)
Zeige, dass jede Faser von $h$ genau ein Kreis $\{(e^{it}z,e^{it}w):t\in\mathbb R\}$ ist.

### Tipp
Welche Größen von $(z,w)$ kann man aus $h(z,w)$ ablesen?

### Lösung
Sei $h(z,w)=h(z',w')$. Aus der letzten Komponente und $|z|^2+|w|^2=1$ folgt $|z|=|z'|$ und $|w|=|w'|$. Ist $z=0$ oder $w=0$, dann bleibt nur eine Phase, und die Behauptung stimmt.

Sonst ist $z'=e^{it}z$ und $w'=e^{is}w$. Aus $z\bar w=z'\bar w'$ folgt $e^{i(t-s)}=1$, also $(z',w')=e^{it}(z,w)$. Die Umkehrung steht in (a).

## (c)
Projiziere $\mathbb S^3$ stereographisch auf $\mathbb R^3\cup\{\infty\}$: Mit $z=x_1+ix_2$ und $w=x_3+ix_4$ geht $(z,w)$ auf $\frac1{1-x_4}(x_1,x_2,x_3)$. Welche Kurven in $\mathbb R^3$ sind die Fasern über $(0,0,1)$ und $(0,0,-1)$? Wie liegen sie zueinander?

### Ergebnis
Der Einheitskreis in der $x_1x_2$-Ebene und die $x_3$-Achse mit $\infty$. Sie sind einmal ineinander verschlungen.

### Lösung
Über $(0,0,1)$ ist $w=0$ und $|z|=1$, also $x_3=x_4=0$. Das Bild ist der Einheitskreis in der $x_1x_2$-Ebene.

Über $(0,0,-1)$ ist $z=0$ und $w=e^{is}$. Das Bild ist $\big(0,0,\frac{\cos s}{1-\sin s}\big)$, und das durchläuft die ganze $x_3$-Achse und $\infty$.

Die Achse geht genau einmal durch die Kreisscheibe, die vom Einheitskreis berandet wird. Man kann die Kurven in $\mathbb S^3$ also nicht auseinanderziehen. Genau das misst $Q$.
