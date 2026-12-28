---
titel: Wärmeleitung mit singulärem Potential
reihe: Hardy-Ungleichung
nummer: 5
studium: Master
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: lang
---
Alle Funktionen sind reellwertig, und es ist $n\ge3$. $B_R\subset\mathbb R^n$ ist die offene Kugel mit Radius $R$ um $0$. Wir betrachten
$$\partial_tu=\Delta u+\frac{c}{|x|^2}\,u.$$

Benutzen darfst du drei Dinge. Mit dem ersten Dirichlet-Eigenwert $\lambda_1$ der Einheitskreisscheibe in $\mathbb R^2$ gilt für $u\in H^1_0(B_R)$
$$\begin{aligned}
\int_{B_R}|\nabla u|^2\,dx\ge{}&\frac{(n-2)^2}4\int_{B_R}\frac{u^2}{|x|^2}\,dx\\[4pt]
&+\frac{\lambda_1}{R^2}\int_{B_R}u^2\,dx.
\end{aligned}$$

Die Funktion $|x|^{-\alpha}$ löst $-\Delta u=\frac c{|x|^2}u$ auf $\mathbb R^n\setminus\{0\}$ genau für $\alpha(n-2-\alpha)=c$.

Ist $c>\frac{(n-2)^2}4$, dann gibt es ein $u\in C_c^\infty(\mathbb R^n\setminus\{0\})$ mit
$$\int|\nabla u|^2\,dx<c\int\frac{u^2}{|x|^2}\,dx.$$

## (a)
Sei $c\le\frac{(n-2)^2}4$ und $u$ eine Lösung auf $B_R$ mit $u(t)\in H^1_0(B_R)$, die so regulär ist, dass du mit $u$ testen darfst. Zeige
$$\|u(t)\|_{L^2}\le e^{-\lambda_1t/R^2}\,\|u(0)\|_{L^2}.$$

### Tipp
Leite $\|u(t)\|_{L^2}^2$ ab.

### Lösung
Testen mit $u$ und die Ungleichung aus der Einleitung geben
$$\begin{aligned}
&\frac12\frac{d}{dt}\|u\|_{L^2}^2\\[2pt]
&\quad=-\int|\nabla u|^2\,dx+c\int\frac{u^2}{|x|^2}\,dx\\[4pt]
&\quad\le-\frac{\lambda_1}{R^2}\,\|u\|_{L^2}^2.
\end{aligned}$$
Gronwall ist die Behauptung.

## (b)
Sei $0\le c\le\frac{(n-2)^2}4$ und $\alpha$ die kleinere Lösung von $\alpha(n-2-\alpha)=c$. Bestimme $\beta$ so, dass
$$u(x,t)=t^{-\beta}\,|x|^{-\alpha}\,e^{-\frac{|x|^2}{4t}}$$
die Gleichung auf $(\mathbb R^n\setminus\{0\})\times(0,\infty)$ löst.

### Tipp
$\Delta(gh)=g\Delta h+2\nabla g\cdot\nabla h+h\Delta g$ mit $g=|x|^{-\alpha}$.

### Ergebnis
$$\beta=\frac n2-\alpha.$$

### Lösung
Für $g=|x|^{-\alpha}$ und $h=e^{-\frac{|x|^2}{4t}}$ ist
$$\begin{aligned}
\Delta g&=-\frac c{|x|^2}\,g,\\[4pt]
2\nabla g\cdot\nabla h&=\frac\alpha t\,gh,\\[4pt]
\Delta h&=\Big(\frac{|x|^2}{4t^2}-\frac n{2t}\Big)h.
\end{aligned}$$
Also ist
$$\begin{aligned}
\Delta u+\frac c{|x|^2}\,u&=\Big(\frac{|x|^2}{4t^2}-\frac n{2t}+\frac\alpha t\Big)u,\\[4pt]
\partial_tu&=\Big(\frac{|x|^2}{4t^2}-\frac\beta t\Big)u.
\end{aligned}$$
Das stimmt genau für $\beta=\frac n2-\alpha$ überein.

## (c)
Sei $0\le c\le\frac{(n-2)^2}4$, $\alpha$ die kleinere Lösung von $\alpha(n-2-\alpha)=c$ und
$$u(x,t)=t^{\alpha-\frac n2}\,|x|^{-\alpha}\,e^{-\frac{|x|^2}{4t}}.$$
Mit welcher Potenz von $t$ fällt $\|u(t)\|_{L^2(\mathbb R^n)}$? Vergleiche $c=0$ mit $c=\frac{(n-2)^2}4$.

### Tipp
Substituiere $x=\sqrt t\,y$.

### Ergebnis
Wie $t^{\frac\alpha2-\frac n4}$. Für $c=0$ ist das $t^{-\frac n4}$, für $c=\frac{(n-2)^2}4$ ist es $t^{-\frac12}$ in jeder Dimension.

### Lösung
Mit $x=\sqrt t\,y$ ist
$$\begin{aligned}
&\|u(t)\|_{L^2}^2=t^{2\alpha-n}\int|x|^{-2\alpha}e^{-\frac{|x|^2}{2t}}\,dx\\[4pt]
&\quad=t^{2\alpha-n}\;t^{\frac n2-\alpha}\int|y|^{-2\alpha}e^{-\frac{|y|^2}2}\,dy.
\end{aligned}$$
Das letzte Integral ist endlich, weil $2\alpha\le n-2<n$ ist. Die Wurzel gibt $t^{\frac\alpha2-\frac n4}$.

Für $c=0$ ist $\alpha=0$, für $c=\frac{(n-2)^2}4$ ist $\alpha=\frac{n-2}2$.

## (d)
Sei $c=\frac{(n-2)^2}4$ und $u$ eine radiale Lösung. Welche Gleichung löst $v=|x|^{\frac{n-2}2}u$? Erkläre damit, warum Lösungen für dieses $c$ in $L^2(\mathbb R^n)$ wie $t^{-\frac12}$ abfallen können, egal wie groß $n$ ist.

### Tipp
Setze $u=r^{-\frac{n-2}2}v$ in $u''+\frac{n-1}r\,u'$ ein.

### Ergebnis
Die radiale Wärmeleitungsgleichung in Dimension 2:
$$\partial_tv=v''+\frac1r\,v'.$$

### Lösung
Einsetzen gibt
$$\begin{aligned}
&u''+\frac{n-1}r\,u'\\[4pt]
&\quad=r^{-\frac{n-2}2}\Big(v''+\frac1r\,v'-\frac{(n-2)^2}{4r^2}\,v\Big),
\end{aligned}$$
und der letzte Term hebt sich gegen das Potential weg. Außerdem ist
$$\|u(t)\|_{L^2(\mathbb R^n)}^2=|S^{n-1}|\int_0^\infty v^2\,r\,dr,$$
also bis auf einen festen Faktor die $L^2$-Norm von $v$ auf $\mathbb R^2$. Der Wärmeleitungskern in Dimension $d$ fällt in $L^2$ wie $t^{-\frac d4}$, und für $d=2$ ist das $t^{-\frac12}$.

## (e)
Sei $c>\frac{(n-2)^2}4$ und $k\in\mathbb N$. Ersetze das Potential durch das beschränkte Potential $\min\big(\frac{c}{|x|^2},k\big)$ und löse auf $B_1$ mit Dirichlet-Randwerten. Zeige, dass der kleinste Eigenwert von $-\Delta-\min\big(\frac{c}{|x|^2},k\big)$ für $k\to\infty$ gegen $-\infty$ geht. Folgere: Es gibt kein $\omega\in\mathbb R$, sodass für alle $k$, alle $t\ge0$ und alle Lösungen
$$\|u(t)\|_{L^2}\le e^{\omega t}\,\|u(0)\|_{L^2}$$
gilt.

### Tipp
Skaliere das $u$ aus der Einleitung so, dass sein Träger in $B_1\setminus\{0\}$ liegt.

### Lösung
**Eigenwert.** Sei $u$ die Funktion aus der Einleitung mit $\|u\|_{L^2}=1$ und $u_\lambda(x)=\lambda^{\frac n2}u(\lambda x)$. Für großes $\lambda$ liegt der Träger von $u_\lambda$ in $B_1\setminus\{0\}$, es ist $\|u_\lambda\|_{L^2}=1$ und
$$\begin{aligned}
&\int|\nabla u_\lambda|^2\,dx-c\int\frac{u_\lambda^2}{|x|^2}\,dx\\[4pt]
&\qquad=\lambda^2\Big(\int|\nabla u|^2\,dx-c\int\frac{u^2}{|x|^2}\,dx\Big).
\end{aligned}$$
Die Klammer ist negativ, also wird das für großes $\lambda$ kleiner als jede vorgegebene Zahl. Bei festem $\lambda$ ist $\frac c{|x|^2}$ auf dem Träger von $u_\lambda$ beschränkt. Für große $k$ ist das Minimum dort also gleich $\frac c{|x|^2}$, und der kleinste Eigenwert ist höchstens so groß wie dieser Ausdruck.

**Kein $\omega$.** Startet man mit einer Eigenfunktion zum kleinsten Eigenwert, dann ist die Lösung diese Eigenfunktion mal $e^{-t\cdot\text{Eigenwert}}$. Ein $\omega$ müsste also mindestens so groß sein wie minus der Eigenwert, und das für alle $k$.
