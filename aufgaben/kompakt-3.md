---
titel: Integralkerne
reihe: Kompakte Operatoren
nummer: 3
studium: Bachelor
gebiet: Analysis
thema: Funktionalanalysis
umfang: mittel
---
Sei $k\in L^2((0,1)^2)$ und für $f\in L^2(0,1)$
$$(Kf)(x)=\int_0^1k(x,y)\,f(y)\,dy.$$

Benutzen darfst du:

- Ist $(e_n)$ eine Orthonormalbasis von $L^2(0,1)$, dann sind die Funktionen $e_n(x)\,e_m(y)$ eine Orthonormalbasis von $L^2((0,1)^2)$.
- Operatoren mit endlichdimensionalem Bild sind kompakt, ebenso Grenzwerte kompakter Operatoren in der Operatornorm.
- Den Spektralsatz für kompakte selbstadjungierte Operatoren.

## (a)
Zeige $\|K\|\le\|k\|_{L^2((0,1)^2)}$.

### Tipp
Cauchy–Schwarz in $y$ für festes $x$.

### Lösung
Nach Fubini ist $k(x,\cdot)\in L^2(0,1)$ für fast alle $x$. Cauchy–Schwarz gibt
$$|(Kf)(x)|^2\le\int_0^1|k(x,y)|^2\,dy\;\|f\|^2.$$
Integrieren über $x$ gibt $\|Kf\|^2\le\|k\|_{L^2((0,1)^2)}^2\,\|f\|^2$.

## (b)
Zeige, dass $K$ kompakt ist.

### Tipp
Nähere $k$ in $L^2$ durch endliche Summen von Produkten an und benutze $\|K\|\le\|k\|_{L^2((0,1)^2)}$.

### Lösung
Entwickle $k$ in der Orthonormalbasis $e_n(x)\,e_m(y)$ und schneide ab:
$$k_N(x,y)=\sum_{n,m\le N}c_{nm}\,e_n(x)\,e_m(y).$$
Dann geht $k_N\to k$ in $L^2((0,1)^2)$. Der Operator $K_N$ mit Kern $k_N$ hat sein Bild im Spann von $e_1,\dots,e_N$, ist also kompakt. $K-K_N$ hat den Kern $k-k_N$, und (a) gibt
$$\|K-K_N\|\le\|k-k_N\|_{L^2((0,1)^2)}\to0.$$
Also ist $K$ als Grenzwert kompakter Operatoren kompakt.

## (c)
Zeige für jede Orthonormalbasis $(e_n)$ von $L^2(0,1)$:
$$\sum_n\|Ke_n\|^2=\|k\|_{L^2((0,1)^2)}^2.$$

### Tipp
Halte $x$ fest. Was ist $(Ke_n)(x)$ für die Funktion $y\mapsto k(x,y)$?

### Lösung
Für fast alle $x$ ist
$$\begin{aligned}
(Ke_n)(x)&=\int_0^1k(x,y)\,e_n(y)\,dy\\[4pt]
&=\langle k(x,\cdot),\overline{e_n}\rangle.
\end{aligned}$$
Mit $(e_n)$ ist auch $(\overline{e_n})$ eine Orthonormalbasis, also gibt Parseval
$$\sum_n|(Ke_n)(x)|^2=\int_0^1|k(x,y)|^2\,dy.$$
Integriere über $x$. Alle Summanden sind $\ge0$, deshalb darf man Summe und Integral vertauschen.

## (d)
Sei $k$ reell und symmetrisch, $k(x,y)=k(y,x)$, und seien $\mu_n$ die Eigenwerte von $K$ mit Vielfachheit. Zeige
$$\sum_n\mu_n^2=\|k\|_{L^2((0,1)^2)}^2$$
und berechne die Summe für $k(x,y)=\min(x,y)$.

### Tipp
Welche Orthonormalbasis setzt man in $\sum_n\|Ke_n\|^2=\|k\|_{L^2((0,1)^2)}^2$ ein?

### Ergebnis
Für $k(x,y)=\min(x,y)$ ist $\sum_n\mu_n^2=\frac16$.

### Lösung
$K$ ist kompakt, und wegen $k(x,y)=k(y,x)$ nach Fubini selbstadjungiert. Der Spektralsatz, ergänzt um eine Orthonormalbasis von $\ker K$, gibt eine Orthonormalbasis aus Eigenfunktionen $e_n$. Damit ist $\|Ke_n\|^2=\mu_n^2$, und (c) gibt die Formel.

Für $\min(x,y)$ sind die Hälften $y<x$ und $y>x$ gleich groß:
$$\begin{aligned}
&\int_0^1\!\!\int_0^1\min(x,y)^2\,dy\,dx\\[4pt]
&\quad=2\int_0^1\!\!\int_0^xy^2\,dy\,dx\\[4pt]
&\quad=\frac23\int_0^1x^3\,dx=\frac16.
\end{aligned}$$

## (e)
Hat jeder kompakte Operator auf $L^2(0,1)$ einen Kern in $L^2((0,1)^2)$?

### Tipp
Ein Operator, der in einer Orthonormalbasis diagonal ist, ist kompakt, sobald die Einträge gegen 0 gehen.

### Ergebnis
Nein.

### Lösung
Nimm eine Orthonormalbasis $(e_n)$ von $L^2(0,1)$ und den Operator mit
$$Te_n=\frac1{\sqrt n}\,e_n.$$
Er ist kompakt, weil $\frac1{\sqrt n}\to0$. Hätte er einen Kern in $L^2((0,1)^2)$, dann wäre nach (c)
$$\sum_n\|Te_n\|^2=\sum_n\frac1n<\infty,$$
und das ist falsch.

Operatoren mit Kern in $L^2$ heißen Hilbert–Schmidt-Operatoren. Sie sind eine echte Teilmenge der kompakten.
