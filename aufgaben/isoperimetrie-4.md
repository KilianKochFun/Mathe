---
titel: Curve-Shortening-Flow
reihe: Isoperimetrie
nummer: 4
studium: Master
gebiet: Differentialgleichungen
thema: Geometrische Flüsse
umfang: lang
---
$\gamma(x,t)$ mit $x\in\mathbb R/2\pi\mathbb Z$ und $t\in[0,t_*)$ ist eine glatte Familie einfach geschlossener Kurven in $\mathbb R^2$, gegen den Uhrzeigersinn durchlaufen, mit
$$\partial_t\gamma=\kappa N.$$
Dabei ist $ds=|\partial_x\gamma|\,dx$, $T=\partial_s\gamma$ der Tangentenvektor, $N$ seine Drehung um $90^\circ$ nach links und $\kappa$ die Krümmung. $L(t)$ ist die Länge, $A(t)$ die umschlossene Fläche.

Benutzen darfst du für jede dieser Kurven:

- $\partial_sT=\kappa N$ und $\partial_sN=-\kappa T$
- $\int\kappa\,ds=2\pi$ und $\int\kappa^2\,ds\ge\frac{4\pi^2}L$
- $4\pi A\le L^2$
- $\int\kappa^2\,ds\ge\frac{\pi L}A$, falls die Kurve konvex ist (Gage)

## (a)
Zeige $\partial_t|\partial_x\gamma|=-\kappa^2\,|\partial_x\gamma|$ und folgere $\frac{dL}{dt}=-\int\kappa^2\,ds$.

### Tipp
Leite $|\partial_x\gamma|^2$ nach $t$ ab und vertausche $\partial_t$ mit $\partial_x$.

### Lösung
Es ist $\partial_x=|\partial_x\gamma|\,\partial_s$, also
$$\begin{aligned}
\partial_t|\partial_x\gamma|^2&=2\,\partial_x\gamma\cdot\partial_x(\kappa N)\\[4pt]
&=2\,|\partial_x\gamma|^2\;T\cdot\partial_s(\kappa N)\\[4pt]
&=2\,|\partial_x\gamma|^2\;T\cdot(\partial_s\kappa\,N-\kappa^2T)\\[4pt]
&=-2\kappa^2\,|\partial_x\gamma|^2.
\end{aligned}$$
Die linke Seite ist $2\,|\partial_x\gamma|\,\partial_t|\partial_x\gamma|$, das gibt die erste Behauptung. Integrieren über $x$ gibt
$$\frac{dL}{dt}=\int_0^{2\pi}\partial_t|\partial_x\gamma|\,dx=-\int\kappa^2\,ds.$$

## (b)
Zeige $\frac{dA}{dt}=-2\pi$.

### Tipp
Schreib $A$ als Integral über $x$ und integriere partiell, bis nur noch $\partial_t\gamma$ und $\partial_x\gamma$ dastehen.

### Lösung
Der Satz von Gauß gibt $A=-\frac12\int\gamma\cdot N\,ds$, und es ist $-\gamma\cdot N=\det(\gamma,T)$. Also ist
$$A=\frac12\int_0^{2\pi}\det(\gamma,\partial_x\gamma)\,dx.$$
Beim Ableiten nach $t$ wird der Term $\det(\gamma,\partial_x\partial_t\gamma)$ durch partielle Integration zu $-\det(\partial_x\gamma,\partial_t\gamma)=\det(\partial_t\gamma,\partial_x\gamma)$. Beide Terme sind also gleich, und
$$\begin{aligned}
\frac{dA}{dt}&=\int_0^{2\pi}\det(\partial_t\gamma,\partial_x\gamma)\,dx\\[4pt]
&=\int\kappa\,\det(N,T)\,ds\\[4pt]
&=-\int\kappa\,ds=-2\pi.
\end{aligned}$$

## (c)
Folgere $t_*\le\frac{A(0)}{2\pi}$. Prüfe am Kreis, ob die Schranke scharf ist.

### Tipp
Wie groß ist $A(t)$? Für den Kreis setze einen Radius an, der von $t$ abhängt.

### Ergebnis
Sie ist scharf: Der Kreis existiert genau bis $\frac{A(0)}{2\pi}$.

### Lösung
Nach (b) ist $A(t)=A(0)-2\pi t$. Für $t<t_*$ ist $A(t)>0$, also $t<\frac{A(0)}{2\pi}$.

Ein Kreis mit Radius $r(t)$ löst die Gleichung genau dann, wenn $r'=-\frac1r$ ist, also
$$r(t)^2=r(0)^2-2t.$$
Er existiert bis $t=\frac{r(0)^2}2=\frac{\pi r(0)^2}{2\pi}=\frac{A(0)}{2\pi}$.

## (d)
Leite aus $\int\kappa^2\,ds\ge\frac{4\pi^2}L$ eine zweite Schranke für $t_*$ her, die nur $L(0)$ benutzt. Ist sie besser als $\frac{A(0)}{2\pi}$?

### Tipp
Betrachte $\frac d{dt}L^2$.

### Ergebnis
$t_*\le\frac{L(0)^2}{8\pi^2}$. Die Schranke mit der Fläche ist immer mindestens so gut.

### Lösung
Mit (a) ist
$$\frac d{dt}L^2=-2L\int\kappa^2\,ds\le-8\pi^2,$$
also $0<L(t)^2\le L(0)^2-8\pi^2t$ für $t<t_*$. Das gibt die Schranke.

Die isoperimetrische Ungleichung gibt
$$\frac{A(0)}{2\pi}\le\frac{L(0)^2}{4\pi\cdot2\pi}=\frac{L(0)^2}{8\pi^2}.$$
Gleich sind beide nur, wenn die Kurve am Anfang ein Kreis ist.

## (e)
Sei $\gamma(\cdot,t)$ konvex für alle $t$. Zeige, dass $\frac{L^2}A$ monoton fällt.

### Tipp
Setze $\frac{dL}{dt}=-\int\kappa^2\,ds$ und $\frac{dA}{dt}=-2\pi$ ein und klammere aus.

### Lösung
Mit (a) und (b) ist
$$\begin{aligned}
\frac d{dt}\frac{L^2}A&=-\frac{2L}A\int\kappa^2\,ds+\frac{2\pi L^2}{A^2}\\[4pt]
&=-\frac{2L}A\Big(\int\kappa^2\,ds-\frac{\pi L}A\Big).
\end{aligned}$$
Die Klammer ist nach der Ungleichung von Gage $\ge0$.

Der kleinste mögliche Wert von $\frac{L^2}A$ ist $4\pi$, und nur Kreise haben ihn. In diesem Sinn werden konvexe Kurven unter dem Fluss nie weniger rund.
