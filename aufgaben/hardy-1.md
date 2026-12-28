---
titel: Hardy auf der Halbachse
reihe: Hardy-Ungleichung
nummer: 1
studium: Bachelor
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: kurz
---
Alle Funktionen sind reellwertig. In (a) bis (c) ist $u\in C_c^\infty((0,\infty))$, der Träger hält also Abstand zur $0$.

## (a)
Zeige
$$\int_0^\infty\frac{u^2}{x^2}\,dx\le4\int_0^\infty(u')^2\,dx.$$

### Tipp
$\frac1{x^2}=-\big(\frac1x\big)'$.

### Lösung
Partiell integrieren, Randterme gibt es nicht, und dann Cauchy–Schwarz:
$$\begin{aligned}
&\int_0^\infty\frac{u^2}{x^2}\,dx=2\int_0^\infty\frac ux\,u'\,dx\\[4pt]
&\ \le2\Big(\int_0^\infty\frac{u^2}{x^2}\,dx\Big)^{\frac12}\Big(\int_0^\infty(u')^2dx\Big)^{\frac12}.
\end{aligned}$$
Das linke Integral ist endlich. Für $u\neq0$ darf man durch seine Wurzel teilen und quadrieren.

## (b)
Schreibe $u=\sqrt x\,v$ und zeige
$$\begin{aligned}
&\int_0^\infty(u')^2\,dx-\frac14\int_0^\infty\frac{u^2}{x^2}\,dx\\[4pt]
&\qquad=\int_0^\infty x\,(v')^2\,dx.
\end{aligned}$$

### Tipp
Quadriere $u'=\frac{v}{2\sqrt x}+\sqrt x\,v'$ und sieh dir den gemischten Term an.

### Lösung
Es ist
$$\begin{aligned}
(u')^2&=\frac{v^2}{4x}+vv'+x(v')^2\\[4pt]
&=\frac{u^2}{4x^2}+\frac12(v^2)'+x(v')^2.
\end{aligned}$$
Beim Integrieren fällt der mittlere Term weg, weil $v$ kompakten Träger in $(0,\infty)$ hat.

Damit ist (a) noch einmal bewiesen, jetzt mit einer Formel für das, was in (a) verloren geht.

## (c)
Zeige, dass die Konstante $4$ in
$$\int_0^\infty\frac{u^2}{x^2}\,dx\le4\int_0^\infty(u')^2\,dx$$
die beste ist.

### Tipp
Nimm $u=\sqrt x\,v$ mit $v(x)=\varphi(\varepsilon\log x)$ und lass $\varepsilon\to0$ gehen.

### Lösung
Sei $\varphi\in C_c^\infty(\mathbb R)$, $\varphi\neq0$, und $u(x)=\sqrt x\,\varphi(\varepsilon\log x)$. Mit $s=\log x$ ist
$$\begin{aligned}
\int_0^\infty\frac{u^2}{x^2}\,dx&=\int_{\mathbb R}\varphi(\varepsilon s)^2\,ds\\[2pt]
&=\frac1\varepsilon\int_{\mathbb R}\varphi^2,\\[6pt]
\int_0^\infty x(v')^2\,dx&=\int_{\mathbb R}\varepsilon^2\varphi'(\varepsilon s)^2\,ds\\[2pt]
&=\varepsilon\int_{\mathbb R}(\varphi')^2.
\end{aligned}$$
Nach (b) folgt
$$\frac{\int(u')^2dx}{\int\frac{u^2}{x^2}dx}=\frac14+\varepsilon^2\,\frac{\int(\varphi')^2}{\int\varphi^2}\;\longrightarrow\;\frac14.$$
Mit einer kleineren Konstante als $4$ ist die Ungleichung also für kleines $\varepsilon$ falsch.

## (d)
Folgere: Für $f\in L^2(0,\infty)$ gilt
$$\begin{aligned}
&\int_0^\infty\Big(\frac1x\int_0^xf(y)\,dy\Big)^2dx\\[4pt]
&\qquad\le4\int_0^\infty f^2\,dx.
\end{aligned}$$

### Tipp
Zuerst $f\in C_c^\infty((0,\infty))$ und $u(x)=\int_0^xf\,dy$. Vorsicht: $u$ hat keinen kompakten Träger mehr.

### Lösung
**Für $f\in C_c^\infty((0,\infty))$.** Sei $u(x)=\int_0^xf\,dy$. Dann ist $u=0$ nahe $0$, $u$ ist konstant für große $x$, und $u'=f$. Partielle Integration bis $T$ gibt
$$\begin{aligned}
\int_0^T\frac{u^2}{x^2}\,dx&=-\frac{u(T)^2}T+2\int_0^T\frac ux\,f\,dx\\[4pt]
&\le2\int_0^T\frac ux\,f\,dx.
\end{aligned}$$
Der Randterm hat das richtige Vorzeichen, und es geht weiter wie in (a). Dann $T\to\infty$.

**Für $f\in L^2$.** Wähle $f_k\in C_c^\infty((0,\infty))$ mit $f_k\to f$ in $L^2$. Für jedes feste $x$ gilt nach Cauchy–Schwarz
$$\Big|\int_0^x(f_k-f)\,dy\Big|\le\sqrt x\,\|f_k-f\|_{L^2}\to0.$$
Die Mittelwerte konvergieren also punktweise, und Fatou überträgt die Ungleichung auf $f$.
