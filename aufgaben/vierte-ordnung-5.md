---
titel: Ein Ersatz für den Betrag
reihe: Vierte Ordnung ohne Maximumprinzip
nummer: 5
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: lang
---
Bei Problemen zweiter Ordnung ersetzt man einen Minimierer $u$ durch $|u|$ und bekommt so einen positiven Minimierer. In $W^{2,2}$ geht das nicht, weil $|u|$ im Allgemeinen nicht mehr in $W^{2,2}$ liegt. Auf der Kreisscheibe gibt es einen Ersatz: die Zerlegung eines Hilbertraums nach zwei dualen Kegeln von Moreau (1962). Für Gleichungen vierter Ordnung benutzen sie Gazzola, Grunau und Squassina (2003), dort für den kritischen Exponenten in höheren Dimensionen.

$B\subset\mathbb R^2$ ist die offene Einheitskreisscheibe. $H=W_0^{2,2}(B)$ ist ein Hilbertraum mit $\langle u,v\rangle=\int_B\Delta u\,\Delta v\,dx$ und $\|u\|=\|\Delta u\|_{L^2(B)}$. Funktionen in $H$ sind stetig, und $H\subset L^p(B)$ ist kompakt für $1\le p<\infty$. Weiter sei
$$K=\{\varphi\in H:\varphi\ge0\}.$$

Aus Aufgabe 2 darfst du benutzen: Für $\psi\in C_c^\infty(B)$ mit $\psi\ge0$ gibt es $\varphi\in H$ mit $\Delta^2\varphi=\psi$, und es ist
$$\varphi(x)\ge\frac{(1-|x|^2)^2}{128\pi}\int_B\psi(y)(1-|y|^2)^2dy.$$

## (a)
Sei $v\in H$ mit $\langle v,\varphi\rangle\le0$ für alle $\varphi\in K$. Zeige
$$v(y)\le\frac1{2\pi}(1-|y|^2)^2\int_Bv\,dx\le0.$$
Folgere: Es ist $v=0$, oder $v<0$ in ganz $B$.

### Tipp
Zeige zuerst $v\le0$. Es ist $\Delta^2(1-|x|^2)^2=64$. Zieht man von $\varphi$ ein passendes Vielfaches von $(1-|x|^2)^2$ ab, bleibt man in $K$.

### Lösung
Sei $\psi\in C_c^\infty(B)$ mit $\psi\ge0$ und $\varphi\in H$ mit $\Delta^2\varphi=\psi$. Dann ist $\varphi\in K$ und $\int_Bv\psi=\langle v,\varphi\rangle\le0$. Weil $\psi$ beliebig ist, folgt $v\le0$.

Sei $m=\frac1{128\pi}\int_B\psi(y)(1-|y|^2)^2dy$. Auch $\varphi-m(1-|x|^2)^2$ liegt in $K$, also ist
$$\begin{aligned}
\int_Bv\psi\,dx&=\langle v,\varphi\rangle\\[2pt]
&\le m\,\langle v,(1-|x|^2)^2\rangle\\[2pt]
&=64\,m\int_Bv\,dx.
\end{aligned}$$
Das gilt für alle $\psi\ge0$, und $\frac{64}{128\pi}=\frac1{2\pi}$. Ist $v$ nicht null, dann ist $\int_Bv<0$, also $v<0$ in $B$.

## (b)
Zeige: Zu jedem $u\in H$ gibt es $u_1\in K$ und $u_2\in H$ mit
$$\begin{aligned}
&u=u_1+u_2,\qquad\langle u_1,u_2\rangle=0,\\[2pt]
&\langle u_2,\varphi\rangle\le0\ \text{ für alle }\varphi\in K.
\end{aligned}$$

### Tipp
$K$ ist abgeschlossen und konvex. Nimm für $u_1$ den Punkt in $K$, der $u$ am nächsten liegt.

### Lösung
Sei $u_1$ die Projektion von $u$ auf $K$ und $u_2=u-u_1$. Für $\varphi\in K$ und $\tau\ge0$ ist $u_1+\tau\varphi\in K$, also
$$\|u_2-\tau\varphi\|^2\ge\|u_2\|^2.$$
Ableiten bei $\tau=0$ gibt $\langle u_2,\varphi\rangle\le0$. Auch $(1+\tau)u_1$ liegt für $|\tau|\le1$ in $K$. Dort darf $\tau$ beide Vorzeichen haben, also ist $\langle u_2,u_1\rangle=0$.

## (c)
Sei $1\le p<\infty$ und $u\in H\setminus\{0\}$ ein Minimierer von
$$\frac{\|\Delta u\|_{L^2(B)}^2}{\|u\|_{L^p(B)}^2}.$$
Zeige $u>0$ oder $u<0$ in $B$. Benutzen darfst du: Es ist $u=u_1+u_2$ mit $u_1\ge0$ und $\langle u_1,u_2\rangle=0$, und es ist $u_2=0$ oder $u_2<0$ in $B$.

### Tipp
Vergleiche $u$ mit $u_1-u_2$.

### Lösung
Wegen der Orthogonalität ist $\|u_1-u_2\|=\|u\|$. Wegen $u_1\ge0\ge u_2$ ist $|u|\le u_1-u_2$. Diese Funktion übernimmt die Rolle von $|u|$.

Wären $u_1$ und $u_2$ beide nicht null, dann wäre $u_2<0$ überall und $u_1>0$ auf einer offenen Menge. Dort ist $|u_1+u_2|<u_1-u_2$, also hätte $u_1-u_2$ eine größere $L^p$-Norm bei gleicher Energie. Das ist ein Widerspruch.

Also ist $u=u_2<0$ oder $u=u_1\ge0$. Im zweiten Fall wendet man dasselbe auf den Minimierer $-u$ an. Weil $-u\le0$ nicht null ist, muss $-u<0$ sein.

## (d)
Sei $\lambda_1$ der kleinste Eigenwert von $\Delta^2$ auf $B$ mit $u=\partial_\nu u=0$, also
$$\lambda_1=\min_{u\in H\setminus\{0\}}\frac{\|\Delta u\|_{L^2(B)}^2}{\|u\|_{L^2(B)}^2}.$$
Benutze, dass jeder Minimierer in $B$ keine Nullstelle hat. Zeige, dass $\lambda_1$ einfach ist und die Eigenfunktionen radial sind.

### Lösung
Die Minimierer sind genau die Eigenfunktionen zu $\lambda_1$. Seien $u,v$ zwei davon. Dann ist auch $v(0)u-u(0)v$ eine Eigenfunktion oder null. Sie verschwindet in $0$, also ist sie null, und $u,v$ sind linear abhängig.

Mit $u$ ist auch $u\circ Q$ für jede Drehung $Q$ eine Eigenfunktion, also ein Vielfaches von $u$. Im Punkt $0$ stimmen beide überein, daher ist $u\circ Q=u$.

Auf Kreisringen mit sehr kleinem Loch ist beides falsch: Dort ist $\lambda_1$ nicht einfach, und die Eigenfunktionen wechseln das Vorzeichen (Coffman, Duffin und Shaffer 1979).

## (e)
Sei $2<p<\infty$ und $S=\min_{u\in H\setminus\{0\}}\frac{\|\Delta u\|_{L^2}^2}{\|u\|_{L^p}^2}>0$. Sei $u\in H$ eine schwache Lösung von
$$\Delta^2u=|u|^{p-2}u.$$
Zeige: Ist $u\neq0$, dann ist $\|\Delta u\|_{L^2}^2\ge S^{\frac p{p-2}}$. Wechselt $u$ das Vorzeichen, dann ist sogar
$$\|\Delta u\|_{L^2}^2\ge2\,S^{\frac p{p-2}}.$$
Benutzen darfst du: Es ist $u=u_1+u_2$ mit $u_1\ge0\ge u_2$ und $\langle u_1,u_2\rangle=0$.

### Tipp
Teste die Gleichung mit $u_1$. Wo $u>0$ ist, ist $u\le u_1$.

### Lösung
Testen mit $u$ gibt $\|\Delta u\|_{L^2}^2=\|u\|_{L^p}^p\le S^{-\frac p2}\|\Delta u\|_{L^2}^p$, und daraus folgt die erste Schranke.

Wechselt $u$ das Vorzeichen, dann sind $u_1$ und $u_2$ nicht null. Testen mit $u_1$ gibt wegen der Orthogonalität
$$\|\Delta u_1\|_{L^2}^2=\langle u,u_1\rangle=\int_B|u|^{p-2}u\,u_1\,dx.$$
Wo $u\le0$ ist, ist der Integrand nicht positiv. Wo $u>0$ ist, gilt $u=u_1+u_2\le u_1$. Also ist
$$\|\Delta u_1\|_{L^2}^2\le\|u_1\|_{L^p}^p\le S^{-\frac p2}\|\Delta u_1\|_{L^2}^p$$
und damit $\|\Delta u_1\|_{L^2}^2\ge S^{\frac p{p-2}}$. Genauso für $u_2$. Addieren gibt die Behauptung, weil $u_1$ und $u_2$ orthogonal sind.

Bei zweiter Ordnung nimmt man hier $u^+$ und $-u^-$. Die Zerlegung nach dualen Kegeln leistet dasselbe, ohne abzuschneiden.
