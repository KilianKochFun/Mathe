---
titel: Regularität
reihe: Antisymmetrische Potentiale
nummer: 4
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: lang
---
$B\subset\mathbb R^2$ ist die offene Einheitskreisscheibe, $u\in W^{1,2}(B;\mathbb R^N)$ und $\Omega_{ij}=-\Omega_{ji}\in L^2(B;\mathbb R^2)$ mit
$$-\Delta u=\Omega\cdot\nabla u,\qquad\|\Omega\|_{L^2(B)}\le\varepsilon\le1.$$
Ziel: Für kleines $\varepsilon$ ist $u$ in $B$ lokal Hölder-stetig. Das ist der Beweis von Rivière und Struwe (2008) in der Fassung aus dem Anhang von [arXiv:0906.1972](https://arxiv.org/abs/0906.1972), hier in Dimension $2$.

Fest ist ein $p\in(1,2)$ und $q=\frac p{p-1}>2$. Gemessen wird $u$ mit
$$M(y,\rho)=\sup_{B_r(x)\subset B_\rho(y)}r^{p-2}\int_{B_r(x)}|\nabla u|^p\,dx.$$
Nach Hölder ist $M(y,\rho)\le C\,\|\nabla u\|_{L^2(B)}^p$. $C$ hängt immer nur von $p$ und $N$ ab und darf sich von Zeile zu Zeile ändern. Es ist $\nabla^\perp=(-\partial_2,\partial_1)$.

**Eichung (Aufgabe 3).** Sei $B_{2R}(z)\subset B$. Auf $B_R=B_R(z)$ gibt es $P\in W^{1,2}(B_R;SO(N))$ und ein antisymmetrisches $\Omega^P\in L^2$ mit $\operatorname{div}\Omega^P=0$,
$$\begin{aligned}
&-\operatorname{div}(P^T\nabla u)=\Omega^P\cdot P^T\nabla u,\\[2pt]
&\|\nabla P\|_{L^2(B_R)}\le2\varepsilon,\quad\|\Omega^P\|_{L^2(B_R)}\le\varepsilon.
\end{aligned}$$

**Hardy-BMO-Ungleichung.** Für $\Gamma\in L^2(B_R;\mathbb R^2)$ mit $\operatorname{div}\Gamma=0$ und $c\in W^{1,2}_0\cap L^\infty(B_R)$ ist für jede Komponente $u_k$
$$\begin{aligned}
&\Big|\int_{B_R}(\Gamma\cdot\nabla u_k)\,c\,dx\Big|\\[2pt]
&\ \le C\,\|\Gamma\|_{L^2}\|\nabla c\|_{L^2}\,M(z,2R)^{1/p}.
\end{aligned}$$
Sie folgt aus der Arbeit von Coifman, Lions, Meyer und Semmes (1993) und der Dualität von Hardy-Raum und BMO. Sie darf benutzt werden.

## (a)
Zeige: Auf $B_R$ gibt es $f,g\in W_0^{1,2}(B_R;\mathbb R^N)$ und ein $h$ mit harmonischen Komponenten, sodass
$$P^T\nabla u=\nabla f+\nabla^\perp g+h.$$
Zeige außerdem für $\varphi\in C_c^\infty(B_R)$ und jedes $i$
$$\begin{aligned}
\int_{B_R}\nabla f_i\cdot\nabla\varphi&=\int_{B_R}(\Omega^P\cdot P^T\nabla u)_i\,\varphi,\\[2pt]
\int_{B_R}\nabla g_i\cdot\nabla\varphi&=-\sum_k\int_{B_R}\varphi\,\nabla^\perp P_{ki}\cdot\nabla u_k.
\end{aligned}$$

### Tipp
Definiere $f$ und $g$ durch zwei Dirichlet-Probleme, deren rechte Seiten aus $P^T\nabla u\in L^2$ kommen. Was gilt dann für die Divergenz und die Rotation des Rests?

### Lösung
Weil $P^T\nabla u\in L^2(B_R)$ ist, gibt es nach Lax-Milgram $f,g\in W_0^{1,2}(B_R;\mathbb R^N)$ mit
$$\begin{aligned}
\int\nabla f_i\cdot\nabla\varphi&=\int(P^T\nabla u)_i\cdot\nabla\varphi,\\[2pt]
\int\nabla g_i\cdot\nabla\varphi&=\int(P^T\nabla u)_i\cdot\nabla^\perp\varphi
\end{aligned}$$
für alle $\varphi\in C_c^\infty(B_R)$. Es ist $\int\nabla f_i\cdot\nabla^\perp\varphi=0$, $\int\nabla^\perp g_i\cdot\nabla\varphi=0$ und $\int\nabla^\perp g_i\cdot\nabla^\perp\varphi=\int\nabla g_i\cdot\nabla\varphi$. Der Rest $h=P^T\nabla u-\nabla f-\nabla^\perp g$ erfüllt also
$$\int h_i\cdot\nabla\varphi=\int h_i\cdot\nabla^\perp\varphi=0.$$
Er ist divergenz- und rotationsfrei, damit $\Delta h=0$ im Distributionssinn, und nach dem Weylschen Lemma glatt.

Die Formel für $f$ ist die Gleichung für $P^T\nabla u$. Für $g$ schreibt man
$$P_{ki}\nabla^\perp\varphi=\nabla^\perp(P_{ki}\varphi)-\varphi\,\nabla^\perp P_{ki}.$$
Weil $P_{ki}\varphi\in W_0^{1,2}(B_R)$ ist, gilt $\int\nabla u_k\cdot\nabla^\perp(P_{ki}\varphi)=0$. Nur der zweite Term bleibt.

## (b)
Seien $f,g\in W_0^{1,2}(B_R;\mathbb R^N)$ mit
$$\begin{aligned}
\int_{B_R}\nabla f_i\cdot\nabla\varphi&=\int_{B_R}(\Omega^P\cdot P^T\nabla u)_i\,\varphi,\\[2pt]
\int_{B_R}\nabla g_i\cdot\nabla\varphi&=-\sum_k\int_{B_R}\varphi\,\nabla^\perp P_{ki}\cdot\nabla u_k
\end{aligned}$$
für alle $\varphi\in C_c^\infty(B_R)$. Zeige
$$\begin{aligned}
&\|\nabla f\|_{L^p(B_R)}+\|\nabla g\|_{L^p(B_R)}\\[2pt]
&\ \le C\,\varepsilon\,R^{\frac2p-1}M(z,2R)^{1/p}.
\end{aligned}$$
Benutzen darfst du: Für $v\in W_0^{1,2}(B_R)$ ist $\|\nabla v\|_{L^p}\le C\sup\int\nabla v\cdot\nabla\varphi$ über alle $\varphi\in C_c^\infty(B_R)$ mit $\|\nabla\varphi\|_{L^q}\le1$.

### Tipp
Für solche $\varphi$ sind $\|\varphi\|_\infty$ und $\|\nabla\varphi\|_{L^2}$ höchstens $CR^{1-\frac2q}$. Welche Größe ist jeweils $\Gamma$, welche $c$?

### Lösung
Weil $q>2$ ist, geben Sobolev und Hölder für $\|\nabla\varphi\|_{L^q}\le1$
$$\|\varphi\|_\infty+\|\nabla\varphi\|_{L^2}\le CR^{1-\frac2q}=CR^{\frac2p-1}.$$

Für $f$ ist die rechte Seite eine Summe über $j,k$ von
$$\int_{B_R}(\Omega^P_{ij}\cdot\nabla u_k)\,P_{kj}\varphi\,dx.$$
Hier passt $\Gamma=\Omega^P_{ij}$ und $c=P_{kj}\varphi$. Wegen $|P_{kj}|\le1$ und $\varepsilon\le1$ ist
$$\begin{aligned}
\|\nabla c\|_{L^2}&\le\|\nabla P\|_{L^2}\|\varphi\|_\infty+\|\nabla\varphi\|_{L^2}\\[2pt]
&\le CR^{\frac2p-1}.
\end{aligned}$$
Mit $\|\Gamma\|_{L^2}\le\varepsilon$ folgt die Schranke für $f$.

Für $g$ passt $\Gamma=\nabla^\perp P_{ki}$ mit $\|\Gamma\|_{L^2}\le2\varepsilon$ und $c=\varphi$.

Hier braucht man die Eichung: Ohne sie wäre $\Gamma=\Omega_{ij}$ nicht divergenzfrei, und die Hardy-BMO-Ungleichung gälte nicht.

## (c)
Sei $P^T\nabla u=\nabla f+\nabla^\perp g+h$ auf $B_R$ mit harmonischen Komponenten von $h$ und
$$\begin{aligned}
&\|\nabla f\|_{L^p(B_R)}+\|\nabla g\|_{L^p(B_R)}\\[2pt]
&\ \le C\,\varepsilon\,R^{\frac2p-1}M(z,2R)^{1/p}.
\end{aligned}$$
Zeige für $0<r<R$
$$\begin{aligned}
&r^{p-2}\int_{B_r(z)}|\nabla u|^p\,dx\\[2pt]
&\ \le C\Big(\Big(\frac rR\Big)^p+\varepsilon^p\Big(\frac Rr\Big)^{2-p}\Big)M(z,2R).
\end{aligned}$$

### Tipp
$|h|^p$ ist subharmonisch. Was folgt für die Mittelwerte über $B_r$ und $B_R$?

### Lösung
$|h|$ ist als Norm eines harmonischen Vektors subharmonisch, und $|h|^p$ auch, weil $s\mapsto s^p$ auf $[0,\infty)$ konvex und wachsend ist. Mittelwerte über konzentrische Kreisscheiben wachsen dann mit dem Radius:
$$\int_{B_r}|h|^p\le\Big(\frac rR\Big)^2\int_{B_R}|h|^p.$$
Weil $P$ eine Drehung ist, gilt $|\nabla u|=|P^T\nabla u|$. Zweimal die Dreiecksungleichung gibt
$$\begin{aligned}
\int_{B_r}|\nabla u|^p\le{}&C\Big(\frac rR\Big)^2\int_{B_R}|\nabla u|^p\\[2pt]
&+C\int_{B_R}\big(|\nabla f|^p+|\nabla g|^p\big).
\end{aligned}$$
Das erste Integral rechts ist höchstens $R^{2-p}M(z,2R)$, das zweite höchstens $C\varepsilon^pR^{2-p}M(z,2R)$. Multipliziere mit $r^{p-2}$.

## (d)
Für alle $B_{2R}(z)\subset B$ und $0<r<R$ gelte
$$\begin{aligned}
&r^{p-2}\int_{B_r(z)}|\nabla u|^p\,dx\\[2pt]
&\ \le C\Big(\Big(\frac rR\Big)^p+\varepsilon^p\Big(\frac Rr\Big)^{2-p}\Big)M(z,2R).
\end{aligned}$$
Zeige: Ist $\varepsilon$ klein genug, abhängig nur von $p$ und $N$, dann gibt es $\sigma\in(0,1)$ mit
$$M(y,\sigma\rho)\le\frac12M(y,\rho)$$
für alle $B_\rho(y)\subset B$.

### Tipp
Wähle zuerst $\gamma=\frac rR$, dann $\varepsilon$. Versuche $\sigma=\frac\gamma2$.

### Lösung
Wähle $\gamma\in(0,1)$ mit $C\gamma^p\le\frac14$ und danach $\varepsilon$ mit $C\varepsilon^p\gamma^{p-2}\le\frac14$. Für $r=\gamma R$ ist dann
$$r^{p-2}\int_{B_r(z)}|\nabla u|^p\le\frac12M(z,2R).$$
Sei $\sigma=\frac\gamma2$ und $B_r(z)\subset B_{\sigma\rho}(y)$. Dann ist $|z-y|+r\le\frac{\gamma\rho}2$, und mit $R=\frac r\gamma$ folgt
$$\begin{aligned}
|z-y|+2R&\le|z-y|+\rho-\frac2\gamma|z-y|\\[2pt]
&\le\rho.
\end{aligned}$$
Also ist $B_{2R}(z)\subset B_\rho(y)$ und $M(z,2R)\le M(y,\rho)$. Nimm das Supremum über alle solchen $B_r(z)$.

## (e)
Für $\|\Omega\|_{L^2(B)}\le\varepsilon$ mit passendem $\varepsilon>0$ und ein $\sigma\in(0,1)$ gelte $M(y,\sigma\rho)\le\frac12M(y,\rho)$ für alle $B_\rho(y)\subset B$. Zeige, dass jede Lösung $u\in W^{1,2}(B;\mathbb R^N)$ von $-\Delta u=\Omega\cdot\nabla u$ mit antisymmetrischem $\Omega\in L^2$ in $B$ lokal Hölder-stetig ist, auch wenn $\|\Omega\|_{L^2(B)}$ groß ist. Benutzen darfst du das Kriterium von Morrey: Gilt
$$\int_{B_r(x)}|\nabla u|^p\le Cr^{2-p+\alpha p}$$
für alle kleinen Kreisscheiben in einer offenen Menge und ein $\alpha>0$, dann ist $u$ dort lokal $C^{0,\alpha}$.

### Tipp
Die Gleichung und $\|\Omega\|_{L^2}$ sind skalierungsinvariant.

### Lösung
Sei zuerst $\|\Omega\|_{L^2(B)}\le\varepsilon$ und $|y|<\frac12$. Iterieren gibt $M(y,\frac{\sigma^k}2)\le2^{-k}M(y,\frac12)$, also
$$M(y,\rho)\le C\rho^{\alpha p}\,\|\nabla u\|_{L^2(B)}^p$$
mit $\alpha p=\frac{\log2}{\log(1/\sigma)}$ und $C$ jetzt auch abhängig von $\sigma$.
Das ist die Voraussetzung von Morrey.

Für beliebiges $\Omega\in L^2(B)$ und $x_0\in B$ gibt es $r>0$ mit $\int_{B_r(x_0)}|\Omega|^2\le\varepsilon^2$. Dann erfüllt $u(x_0+rx)$ die Gleichung mit dem Potential $r\,\Omega(x_0+rx)$, dessen Norm in $L^2(B)$ höchstens $\varepsilon$ ist.

Insbesondere sind schwache harmonische Abbildungen $B\to\mathbb S^{N-1}$ mit endlicher Energie Hölder-stetig (Hélein 1990), denn sie lösen das System mit $\Omega_{ij}=u_i\nabla u_j-u_j\nabla u_i$.
