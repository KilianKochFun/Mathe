---
titel: Viel Q kostet Energie
reihe: Hopf-Invariante
nummer: 5
studium: Master
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Sei $m:\mathbb R^3\to\mathbb S^2$ glatt und außerhalb einer Kugel konstant. Setze
$$F=\begin{pmatrix}m\cdot(\partial_2m\times\partial_3m)\\m\cdot(\partial_3m\times\partial_1m)\\m\cdot(\partial_1m\times\partial_2m)\end{pmatrix}.$$
Es ist $\operatorname{div}F=0$, und die Hopf-Invariante von $m$ ist die ganze Zahl
$$Q[m]=\frac1{16\pi^2}\int_{\mathbb R^3}A\cdot F\,dx\qquad\text{mit }\operatorname{rot}A=F.$$

$\|\cdot\|_p$ ist die Norm in $L^p(\mathbb R^3)$, und $C$ steht für Konstanten, die nicht von $m$ abhängen. Ziel ist die Ungleichung von Vakulenko und Kapitanskii (1979). Sie ist der Grund, warum man Energien wie die von Faddeev und Niemi in einer Klasse mit festem $Q$ minimieren kann.

## (a)
Zeige $|F|\le\frac12|\nabla m|^2$.

### Tipp
$\partial_1m,\partial_2m,\partial_3m$ liegen alle in der Tangentialebene an $\mathbb S^2$ in $m$. Nimm dort eine Orthonormalbasis.

### Lösung
Sei $e,f$ eine positiv orientierte Orthonormalbasis der Tangentialebene und $\partial_im=a_ie+b_if$ mit $a,b\in\mathbb R^3$. Dann ist $F=a\times b$, also
$$\begin{aligned}
|F|&\le|a||b|\le\frac12\big(|a|^2+|b|^2\big)\\[2pt]
&=\frac12|\nabla m|^2.
\end{aligned}$$

## (b)
Zeige
$$|Q[m]|\le C\,\|F\|_{6/5}\,\|F\|_2.$$

Benutzen darfst du: Es gibt ein $A$ mit $\operatorname{rot}A=F$, $\operatorname{div}A=0$ und $\|\nabla A\|_2=\|F\|_2$. Dazu die Sobolev-Ungleichung $\|A\|_6\le C\|\nabla A\|_2$.

### Tipp
Hölder mit $\frac16+\frac56=1$.

### Lösung
$$\begin{aligned}
16\pi^2|Q[m]|&\le\|A\|_6\,\|F\|_{6/5}\\[2pt]
&\le C\,\|F\|_2\,\|F\|_{6/5}.
\end{aligned}$$

## (c)
Benutze $|Q[m]|\le C\,\|F\|_{6/5}\|F\|_2$ und $|F|\le\frac12|\nabla m|^2$ und zeige
$$\int_{\mathbb R^3}|\nabla m|^2+|F|^2\,dx\ \ge\ c\,|Q[m]|^{3/4}$$
mit einem $c>0$, das nicht von $m$ abhängt.

### Tipp
Interpoliere $L^{6/5}$ zwischen $L^1$ und $L^2$.

### Lösung
Wegen $\frac56=\frac23+\frac13\cdot\frac12$ ist $\|F\|_{6/5}\le\|F\|_1^{2/3}\|F\|_2^{1/3}$, also
$$\begin{aligned}
|Q[m]|&\le C\,\|F\|_1^{2/3}\,\|F\|_2^{4/3}\\[2pt]
&\le C\Big(\int|\nabla m|^2\Big)^{\frac23}\Big(\int|F|^2\Big)^{\frac23}.
\end{aligned}$$
Hoch $\frac34$ steht rechts die Wurzel aus dem Produkt der beiden Integrale, und die ist höchstens die halbe Summe.

## (d)
Zeige: Für jedes $k\in\mathbb Z$ ist das Infimum von $\int_{\mathbb R^3}|\nabla m|^2dx$ über alle $m$ mit $Q[m]=k$ gleich $0$. Was folgt daraus für die Rolle von $\int|F|^2$ in (c)?

### Tipp
Betrachte $m(\lambda x)$.

### Lösung
$x\mapsto m(\lambda x)$ hat für $\lambda>0$ dasselbe $Q$, weil es zu $m$ homotop ist. Aber
$$\begin{aligned}
&\int_{\mathbb R^3}|\nabla(m(\lambda x))|^2dx\\[2pt]
&\qquad=\frac1\lambda\int_{\mathbb R^3}|\nabla m|^2dx\to0
\end{aligned}$$
für $\lambda\to\infty$. Mit dem Dirichlet-Term allein schrumpft $m$ also auf einen Punkt zusammen. Das Integral über $|F|^2$ skaliert mit $\lambda$ und verhindert das.

**Der Exponent.** $\frac34<1$ ist kein Mangel des Beweises. Lin und Yang (2004) zeigen, dass das Minimum bei $Q=k$ auch höchstens $C|k|^{3/4}$ ist. Viel $Q$ auf einmal ist billiger als viele einzelne Stücke.
