---
titel: Ein Loch in der Scheibe
reihe: Vierte Ordnung ohne Maximumprinzip
nummer: 4
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: lang
---
$B\subset\mathbb R^2$ ist die offene Einheitskreisscheibe, und $A_\rho=\{\rho<|x|<1\}$ ist ein Kreisring. Die Frage ist, was für $\rho\to0$ passiert. Bei $\Delta$ verschwindet das Loch im Grenzwert, bei $\Delta^2$ bleibt eine Bedingung im Punkt $0$ übrig.

$H=W_0^{2,2}(B)$ ist ein Hilbertraum mit $\langle u,v\rangle=\int_B\Delta u\,\Delta v\,dx$ und $\|u\|=\|\Delta u\|_{L^2(B)}$. Aus Aufgabe 2 darfst du benutzen: Funktionen in $H$ sind stetig mit $\|u\|_\infty\le C\|u\|$. Die Green-Funktion $G$ von $\Delta^2$ auf $B$ mit $u=\partial_\nu u=0$ liegt in jeder Variablen in $H$, es ist $u(y)=\langle u,G(\cdot,y)\rangle$ für $u\in H$, und
$$\begin{aligned}
&16\pi\,G(x,y)\\[2pt]
&\ =(1-|x|^2)(1-|y|^2)\\[2pt]
&\quad\ -|x-y|^2\log\frac{1-2x\cdot y+|x|^2|y|^2}{|x-y|^2}.
\end{aligned}$$
Weiter sei
$$H_*=\{u\in H:u(0)=0\}.$$

## (a)
Zeige: $C_c^\infty(B\setminus\{0\})$ liegt dicht in $H_*$, aber nicht in $H$.

### Tipp
Sei $\eta:\mathbb R\to[0,1]$ glatt mit $\eta=1$ auf $(-\infty,1]$ und $\eta=0$ auf $[2,\infty)$. Schneide mit $\zeta_k(x)=\eta\big(\frac1k\log\frac1{|x|}\big)$ ab.

### Lösung
Nicht in $H$: Wegen $\|u\|_\infty\le C\|u\|$ bleibt $u(0)=0$ im Grenzwert erhalten.

In $H_*$: Sei $u\in H_*$, $u_j\in C_c^\infty(B)$ mit $u_j\to u$ in $H$ und $\chi\in C_c^\infty(B)$ mit $\chi(0)=1$. Dann ist $u_j-u_j(0)\chi\to u$, weil $u_j(0)\to0$ geht. Man darf also $u\in C_c^\infty(B)$ mit $u(0)=0$ annehmen. Dann ist $|u|\le C|x|$.

Es ist $\zeta_k=1$ für $|x|\ge e^{-k}$ und $\zeta_k=0$ für $|x|\le e^{-2k}$, dazwischen
$$|\nabla\zeta_k|\le\frac C{k|x|},\qquad|\Delta\zeta_k|\le\frac C{k|x|^2}.$$
Also ist auf $\{|x|<e^{-k}\}$
$$|\Delta(u-\zeta_ku)|\le C+\frac C{k|x|},$$
und der zweite Term kommt nur für $|x|>e^{-2k}$ vor. Sein Quadrat hat das Integral
$$\frac C{k^2}\int_{e^{-2k}}^{e^{-k}}\frac{dr}r=\frac Ck\to0.$$

Punkte sieht $\Delta^2$ nur in den Dimensionen $n\le3$. Für $n\ge4$ liegt $C_c^\infty(B\setminus\{0\})$ mit derselben Abschneidefunktion dicht in $H$.

## (b)
Für $y\in B\setminus\{0\}$ sei $\Gamma(\cdot,y)$ die Orthogonalprojektion von $G(\cdot,y)$ auf $H_*$. Zeige
$$\Gamma(x,y)=G(x,y)-16\pi\,G(x,0)\,G(0,y).$$

### Tipp
Was ist das orthogonale Komplement von $H_*$ in $H$?

### Lösung
Es ist $u(0)=\langle u,G(\cdot,0)\rangle$, also ist $H_*$ das orthogonale Komplement von $G(\cdot,0)$. Weiter ist
$$\begin{aligned}
\langle G(\cdot,y),G(\cdot,0)\rangle&=G(0,y),\\[2pt]
\|G(\cdot,0)\|^2&=G(0,0)=\frac1{16\pi}.
\end{aligned}$$
Zieht man von $G(\cdot,y)$ den Anteil in Richtung $G(\cdot,0)$ ab, bleibt die Formel.

Für $u\in H_*$ ist $\langle u,\Gamma(\cdot,y)\rangle=u(y)$. $\Gamma$ ist also die Green-Funktion der Scheibe, bei der zusätzlich der Punkt $0$ festgehalten wird (Nakai und Sario 1977).

## (c)
Zeige
$$\Gamma(x,-x)<0\qquad\text{für }0<|x|\le\frac14,$$
wobei $\Gamma(x,y)=G(x,y)-16\pi\,G(x,0)\,G(0,y)$.

### Tipp
Schreibe alles mit $r=|x|$ und $L=\log r^2$. Für $r\le\frac14$ ist $L\le-4\log2$.

### Ergebnis
$$\begin{aligned}
&\frac{16\pi}{r^2}\,\Gamma(x,-x)\\[2pt]
&\ =2(1+r^2)L-r^2L^2\\[2pt]
&\quad\ +8\log2-8\log(1+r^2)
\end{aligned}$$

### Lösung
Einsetzen gibt
$$\begin{aligned}
16\pi\,G(x,-x)={}&(1-r^2)^2\\[2pt]
&+4r^2\log\frac{4r^2}{(1+r^2)^2},\\[2pt]
16\pi\,G(x,0)={}&1-r^2+r^2L.
\end{aligned}$$
Also ist $16\pi\,\Gamma(x,-x)$ gleich
$$\begin{aligned}
&4r^2\big(2\log2+L-2\log(1+r^2)\big)\\[2pt]
&-2(1-r^2)r^2L-r^4L^2,
\end{aligned}$$
und das ist das Ergebnis. Für $r\le\frac14$ ist $2L+8\log2\le0$. Die übrigen Terme $2r^2L$, $-r^2L^2$ und $-8\log(1+r^2)$ sind negativ.

## (d)
Sei $G_\rho$ die Green-Funktion von $\Delta^2$ auf $A_\rho$ mit $u=\partial_\nu u=0$ auf $\partial A_\rho$, durch $0$ auf $B$ fortgesetzt. Zeige: Für kleines $\rho$ wechselt $G_\rho$ das Vorzeichen. Benutzen darfst du, dass $C_c^\infty(B\setminus\{0\})$ dicht in $H_*$ liegt, und dass $\Gamma(x,-x)<0$ für $0<|x|\le\frac14$ ist, wobei $\Gamma(\cdot,y)$ die Orthogonalprojektion von $G(\cdot,y)$ auf $H_*$ ist.

### Tipp
$W_0^{2,2}(A_\rho)$ ist ein Unterraum von $H$. Was ist $G_\rho(\cdot,y)$ dann?

### Lösung
Sei $H_\rho=W_0^{2,2}(A_\rho)\subset H$, durch $0$ fortgesetzt. $G_\rho(\cdot,y)$ liegt in $H_\rho$, und für $u\in H_\rho$ ist
$$\langle u,G_\rho(\cdot,y)\rangle=u(y)=\langle u,G(\cdot,y)\rangle.$$
Also ist $G_\rho(\cdot,y)$ die Orthogonalprojektion von $G(\cdot,y)$ auf $H_\rho$.

Für $\rho\to0$ wachsen die $H_\rho$, und ihre Vereinigung enthält $C_c^\infty(B\setminus\{0\})$. Sie liegt also dicht in $H_*$. Daher konvergieren die Projektionen:
$$G_\rho(\cdot,y)\to\Gamma(\cdot,y)\quad\text{in }H,$$
und damit auch gleichmäßig. Mit $y=-x$ und $|x|=\frac14$ ist $G_\rho(x,-x)<0$ für kleines $\rho$. Andererseits ist $G_\rho(y,y)=\|G_\rho(\cdot,y)\|^2>0$.

Dass Kreisringe mit kleinem Loch ein Gegenbeispiel sind, wusste schon Hadamard 1909.

## (e)
Müller betrachtet auf $A_\rho$ gemischte Randbedingungen: innen $w=0$ und $\nabla w=0$, außen $w=g$ und $\Delta w=0$, dazu $\Delta^2w=0$. Im Grenzwert $\rho\to0$ bleibt
$$\begin{aligned}
&\Delta^2w=0\ \text{ in }B\setminus\{0\},\quad w(0)=0,\\[2pt]
&w=g,\ \Delta w=0\ \text{ auf }\partial B
\end{aligned}$$
mit $w\in W^{2,2}(B)$. Finde die Lösung für $g=1+\varepsilon x_1$. Zeige, dass sie für $\varepsilon=0$ nicht negativ ist und für jedes $\varepsilon>0$ das Vorzeichen wechselt. Eindeutigkeit musst du nicht zeigen.

### Tipp
Suche den radialen Teil unter $|x|^2$ und $|x|^2\log|x|$.

### Ergebnis
$w(x)=|x|^2(1-\log|x|)+\varepsilon x_1$

### Lösung
Es ist $\Delta|x|^2=4$ und $\Delta(|x|^2\log|x|)=4\log|x|+4$. Für $w$ wie im Ergebnis ist also $\Delta w=-4\log|x|$. Das ist außerhalb von $0$ harmonisch und auf $\partial B$ null. Die Randwerte und $w(0)=0$ stimmen, und die zweiten Ableitungen wachsen bei $0$ nur logarithmisch.

Für $\varepsilon=0$ ist $w\ge0$. Für $\varepsilon>0$ und $x=(-r,0)$ ist
$$w(x)=r\big(r(1-\log r)-\varepsilon\big),$$
und das ist für kleines $r$ negativ. Im Punkt $(r,0)$ ist $w$ positiv.

Eine beliebig kleine Störung der Randwerte zerstört also die Positivität. Müller zeigt, dass das auch auf $A_\rho$ für kleines $\rho$ so ist ([arXiv:2612.05636](https://arxiv.org/abs/2612.05636), Theorem 1), und dass kleine Störungen senkrecht zu $x_1$ und $x_2$ harmlos sind (Theorem 2). Den Grund sieht man oben: Eine Störung $\cos(k\varphi)$ gibt $|x|^k\cos(k\varphi)$ als Beitrag, und nur für $k=1$ ist das bei $0$ größer als $|x|^2\log\frac1{|x|}$.
