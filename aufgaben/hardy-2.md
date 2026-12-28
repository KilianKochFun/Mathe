---
titel: Hardy im ℝⁿ
reihe: Hardy-Ungleichung
nummer: 2
studium: Master
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: mittel
---
Alle Funktionen sind reellwertig, und es ist $n\ge3$, wenn nichts anderes dasteht. Es geht um die Hardy-Ungleichung
$$\frac{(n-2)^2}{4}\int_{\mathbb R^n}\frac{u^2}{|x|^2}\,dx\le\int_{\mathbb R^n}|\nabla u|^2\,dx.$$

Benutzen darfst du: $C_c^\infty(\mathbb R^n\setminus\{0\})$ liegt für $n\ge2$ dicht in $H^1(\mathbb R^n)$.

## (a)
Berechne $\operatorname{div}\frac{x}{|x|^2}$ für $x\neq0$ und folgere die Hardy-Ungleichung für alle $u\in H^1(\mathbb R^n)$.

### Tipp
Partiell integrieren und Cauchy–Schwarz, zuerst für $u\in C_c^\infty(\mathbb R^n\setminus\{0\})$.

### Ergebnis
$$\operatorname{div}\frac{x}{|x|^2}=\frac{n-2}{|x|^2}.$$

### Lösung
Es ist
$$\operatorname{div}\frac x{|x|^2}=\frac n{|x|^2}-\frac{2\,x\cdot x}{|x|^4}=\frac{n-2}{|x|^2}.$$
Für $u\in C_c^\infty(\mathbb R^n\setminus\{0\})$ folgt
$$\begin{aligned}
&(n-2)\int\frac{u^2}{|x|^2}\,dx\\[2pt]
&\quad=-2\int u\,\nabla u\cdot\frac x{|x|^2}\,dx\\[4pt]
&\quad\le2\Big(\int\frac{u^2}{|x|^2}\,dx\Big)^{\frac12}\|\nabla u\|_{L^2}.
\end{aligned}$$
Teilen und quadrieren gibt die Behauptung.

Für $u\in H^1(\mathbb R^n)$ nimmt man $u_k\in C_c^\infty(\mathbb R^n\setminus\{0\})$ mit $u_k\to u$ in $H^1$. Eine Teilfolge konvergiert fast überall, und Fatou auf der linken Seite genügt.

## (b)
Sei $u\in C_c^\infty(\mathbb R^n\setminus\{0\})$ und $u=|x|^{-\frac{n-2}2}v$. Zeige
$$\begin{aligned}
&\int|\nabla u|^2\,dx-\frac{(n-2)^2}{4}\int\frac{u^2}{|x|^2}\,dx\\[4pt]
&\qquad=\int|x|^{2-n}\,|\nabla v|^2\,dx.
\end{aligned}$$

### Tipp
Der gemischte Term enthält $\nabla(v^2)$. Was ist die Divergenz von $|x|^{-n}x$?

### Lösung
Es ist
$$\nabla u=|x|^{-\frac{n-2}2}\Big(\nabla v-\frac{n-2}2\,v\,\frac{x}{|x|^2}\Big),$$
also
$$\begin{aligned}
|\nabla u|^2={}&|x|^{2-n}|\nabla v|^2+\frac{(n-2)^2}4\,\frac{u^2}{|x|^2}\\[4pt]
&-\frac{n-2}2\,|x|^{-n}x\cdot\nabla(v^2).
\end{aligned}$$
Der letzte Term fällt beim Integrieren weg, denn für $x\neq0$ ist
$$\operatorname{div}\big(|x|^{-n}x\big)=n|x|^{-n}-n|x|^{-n}=0,$$
und $v$ hat kompakten Träger in $\mathbb R^n\setminus\{0\}$.

## (c)
Zeige, dass in der Hardy-Ungleichung für $u\in H^1(\mathbb R^n)$, $u\neq0$, nie Gleichheit gilt.

### Tipp
Mit $v=|x|^{\frac{n-2}2}u$ macht Fatou aus der Formel in (b) eine Ungleichung für alle $u\in H^1(\mathbb R^n)$.

### Lösung
Sei $u\in H^1(\mathbb R^n)$ und $v=|x|^{\frac{n-2}2}u$. Wähle $u_k\in C_c^\infty(\mathbb R^n\setminus\{0\})$ mit $u_k\to u$ in $H^1$ und $v_k=|x|^{\frac{n-2}2}u_k$. Außerhalb jeder Kugel um $0$ konvergiert $\nabla v_k\to\nabla v$ lokal in $L^2$, also für eine Teilfolge fast überall. Fatou und (b) geben
$$\begin{aligned}
&\int|x|^{2-n}|\nabla v|^2\,dx\\[2pt]
&\quad\le\liminf_{k\to\infty}\int|x|^{2-n}|\nabla v_k|^2\,dx\\[4pt]
&\quad=\int|\nabla u|^2\,dx-\frac{(n-2)^2}4\int\frac{u^2}{|x|^2}\,dx.
\end{aligned}$$
Der Hardy-Term konvergiert dabei, weil man (a) auf $u_k-u$ anwenden kann.

Bei Gleichheit ist die rechte Seite $0$, also $\nabla v=0$. Da $\mathbb R^n\setminus\{0\}$ zusammenhängend ist, ist $v$ konstant und $u$ ein Vielfaches von $|x|^{-\frac{n-2}2}$. Dann ist aber
$$\int\frac{u^2}{|x|^2}\,dx=v^2\int|x|^{-n}\,dx=\infty,$$
außer für $v=0$. Das widerspricht (a).

## (d)
Sei jetzt $n=2$. Zeige, dass es kein $C$ gibt mit
$$\int\frac{u^2}{|x|^2}\,dx\le C\int|\nabla u|^2\,dx$$
für alle $u\in C_c^\infty(\mathbb R^2\setminus\{0\})$. Zeige außerdem: Hat $u$ auf jedem Kreis um $0$ Mittelwert null, dann gilt die Ungleichung mit $C=1$.

### Tipp
Für den ersten Teil: radiale Funktionen und $s=\log r$. Für den zweiten: Wirtinger auf jedem Kreis.

### Lösung
**Kein $C$.** Sei $\varphi\in C_c^\infty(\mathbb R)$, $\varphi\neq0$, und $u(x)=\varphi(\varepsilon\log|x|)$. Mit $s=\log r$ ist
$$\begin{aligned}
\int\frac{u^2}{|x|^2}\,dx&=2\pi\int_{\mathbb R}\varphi(\varepsilon s)^2\,ds\\[2pt]
&=\frac{2\pi}\varepsilon\int_{\mathbb R}\varphi^2,\\[6pt]
\int|\nabla u|^2\,dx&=2\pi\int_{\mathbb R}\varepsilon^2\varphi'(\varepsilon s)^2\,ds\\[2pt]
&=2\pi\varepsilon\int_{\mathbb R}(\varphi')^2.
\end{aligned}$$
Der Quotient geht für $\varepsilon\to0$ gegen $\infty$.

**Mittelwert null.** In Polarkoordinaten ist $|\nabla u|^2\ge\frac1{r^2}(\partial_\theta u)^2$, und Wirtinger gibt für jedes $r$
$$\int_0^{2\pi}u^2\,d\theta\le\int_0^{2\pi}(\partial_\theta u)^2\,d\theta.$$
Mit $\frac1{r^2}\,r\,dr$ integriert folgt
$$\int\frac{u^2}{|x|^2}dx\le\int\frac{(\partial_\theta u)^2}{|x|^2}dx\le\int|\nabla u|^2dx.$$
In $\mathbb R^2$ scheitert Hardy also nur am radialen Anteil.

## (e)
Folgere aus der Hardy-Ungleichung für $u\in C_c^\infty(\mathbb R^n)$ eine Unschärferelation
$$\|u\|_{L^2}^2\le C\,\|\nabla u\|_{L^2}\,\big\||x|\,u\big\|_{L^2}.$$
Ist deine Konstante die beste?

### Tipp
Vergleiche mit partieller Integration in $n\int u^2\,dx$.

### Ergebnis
Hardy gibt $C=\frac2{n-2}$. Die beste Konstante ist $\frac2n$.

### Lösung
Mit Cauchy–Schwarz und Hardy ist
$$\begin{aligned}
\|u\|_{L^2}^2&=\int\frac{|u|}{|x|}\,|x||u|\,dx\\[4pt]
&\le\frac2{n-2}\,\|\nabla u\|_{L^2}\,\big\||x|u\big\|_{L^2}.
\end{aligned}$$
Direkt geht es besser: Wegen $\operatorname{div}x=n$ ist
$$\begin{aligned}
n\int u^2\,dx&=-2\int u\,x\cdot\nabla u\,dx\\[4pt]
&\le2\,\|\nabla u\|_{L^2}\,\big\||x|u\big\|_{L^2},
\end{aligned}$$
also $C=\frac2n<\frac2{n-2}$. Das ist die beste Konstante: Für $u=e^{-|x|^2/2}$ ist $\nabla u=-x\,u$, und in jeder Zeile steht Gleichheit. Abschneiden im Unendlichen macht daraus Funktionen in $C_c^\infty(\mathbb R^n)$, für die man beliebig nah herankommt.
