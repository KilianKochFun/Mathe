---
titel: Die Ungleichung von Wente
reihe: Antisymmetrische Potentiale
nummer: 2
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: mittel
---
Für Funktionen auf $\mathbb R^2$ sei $\nabla^\perp=(-\partial_2,\partial_1)$. Ist ein Vektorfeld $\Omega$ auf einer Kreisscheibe divergenzfrei, dann ist $\Omega=\nabla^\perp a$ für eine Funktion $a$, und $\Omega\cdot\nabla b$ ist eine Determinante:
$$\nabla^\perp a\cdot\nabla b=\partial_1a\,\partial_2b-\partial_2a\,\partial_1b.$$

Für $a,b\in C_c^\infty(\mathbb R^2)$ sei
$$\varphi(x)=-\frac1{2\pi}\int_{\mathbb R^2}\log|x-y|\,(\nabla^\perp a\cdot\nabla b)(y)\,dy.$$
Das ist eine Lösung von $-\Delta\varphi=\nabla^\perp a\cdot\nabla b$. Norm ohne Index ist die Norm in $L^2(\mathbb R^2)$, und $(r,\theta)$ sind Polarkoordinaten um $0$. Der Beweis geht auf Wente (1969) und Brezis und Coron (1984) zurück.

## (a)
Zeige
$$\varphi(0)=\frac1{2\pi}\int_0^\infty\frac1r\int_0^{2\pi}a\,\partial_\theta b\,d\theta\,dr.$$

### Tipp
In Polarkoordinaten ist
$$\nabla^\perp a\cdot\nabla b=\frac1r\big(\partial_r(a\,\partial_\theta b)-\partial_\theta(a\,\partial_rb)\big).$$

### Lösung
Die Determinante ist $\frac1r(\partial_ra\,\partial_\theta b-\partial_\theta a\,\partial_rb)$, und das ist der Ausdruck im Tipp, weil sich $a\,\partial_r\partial_\theta b$ weghebt. Beim Integrieren über $\theta$ verschwindet der zweite Term. Also ist
$$\begin{aligned}
&\varphi(0)=\\[2pt]
&\ -\frac1{2\pi}\int_0^\infty\log r\;\partial_r\!\int_0^{2\pi}a\,\partial_\theta b\,d\theta\,dr.
\end{aligned}$$
Partielle Integration in $r$ gibt die Formel. Der Randterm bei $r=0$ verschwindet, weil $|\partial_\theta b|\le r|\nabla b|$ ist und $r\log r\to0$, der bei $\infty$ wegen des kompakten Trägers.

## (b)
Zeige die Ungleichung von Wente:
$$\|\varphi\|_{L^\infty(\mathbb R^2)}\le\frac1{2\pi}\,\|\nabla a\|\,\|\nabla b\|.$$
Benutzen darfst du
$$\varphi(0)=\frac1{2\pi}\int_0^\infty\frac1r\int_0^{2\pi}a\,\partial_\theta b\,d\theta\,dr.$$

### Tipp
Auf jedem Kreis darfst du von $a$ den Mittelwert abziehen. Dann hilft die Wirtinger-Ungleichung auf dem Kreis.

### Lösung
Das Problem ist verschiebungsinvariant, also reicht $|\varphi(0)|$. Auf jedem Kreis ist $\int_0^{2\pi}\partial_\theta b\,d\theta=0$. Man darf von $a$ also den Mittelwert über den Kreis abziehen. Cauchy-Schwarz und Wirtinger (Konstante $1$) geben
$$\begin{aligned}
&\Big|\int_0^{2\pi}a\,\partial_\theta b\,d\theta\Big|\\[2pt]
&\ \le\|\partial_\theta a\|_{L^2(0,2\pi)}\|\partial_\theta b\|_{L^2(0,2\pi)}.
\end{aligned}$$
Wegen $\frac1r|\partial_\theta a|\le|\nabla a|$ ist
$$\int_0^\infty\frac1r\|\partial_\theta a\|_{L^2(0,2\pi)}^2dr\le\|\nabla a\|^2,$$
genauso für $b$. Cauchy-Schwarz in $r$ mit dem Gewicht $\frac1r$ gibt die Behauptung.

Die rechte Seite $\nabla^\perp a\cdot\nabla b$ ist nur in $L^1$. Für allgemeine rechte Seiten in $L^1$ ist $\varphi$ nicht beschränkt.

## (c)
Zeige, dass $\frac1{2\pi}$ in
$$\|\varphi\|_{L^\infty(\mathbb R^2)}\le\frac1{2\pi}\,\|\nabla a\|\,\|\nabla b\|$$
optimal ist. Benutzen darfst du
$$\varphi(0)=\frac1{2\pi}\int_0^\infty\frac1r\int_0^{2\pi}a\,\partial_\theta b\,d\theta\,dr.$$

### Tipp
Wirtinger ist scharf für $\cos\theta$ und $\sin\theta$. Der radiale Teil der Ableitung soll wenig kosten: Nimm eine Funktion, die sich in $\log r$ langsam ändert.

### Lösung
Sei $\eta\in C_c^\infty(\mathbb R)$ nicht null, $k\ge1$ und
$$\begin{aligned}
a&=\eta\Big(\frac{\log r}k\Big)\cos\theta,\\[2pt]
b&=\eta\Big(\frac{\log r}k\Big)\sin\theta.
\end{aligned}$$
Beide liegen in $C_c^\infty(\mathbb R^2)$, weil sie nahe $0$ verschwinden. Mit $s=\log r$ ist
$$\varphi(0)=\frac12\int_{\mathbb R}\eta\Big(\frac sk\Big)^2ds=\frac k2\int\eta^2$$
und
$$\begin{aligned}
\|\nabla a\|^2&=\|\nabla b\|^2\\[2pt]
&=\pi\Big(k\int\eta^2+\frac1k\int(\eta')^2\Big).
\end{aligned}$$
Der Quotient $\frac{\varphi(0)}{\|\nabla a\|\|\nabla b\|}$ geht für $k\to\infty$ gegen $\frac1{2\pi}$.

## (d)
Zeige mit
$$\|\varphi\|_{L^\infty(\mathbb R^2)}\le\frac1{2\pi}\,\|\nabla a\|\,\|\nabla b\|$$
auch
$$\|\nabla\varphi\|\le\frac1{\sqrt{2\pi}}\,\|\nabla a\|\,\|\nabla b\|.$$

### Tipp
Teste die Gleichung mit $\varphi$. Wie schnell fällt $\varphi$ im Unendlichen?

### Lösung
Es ist $\int_{\mathbb R^2}\nabla^\perp a\cdot\nabla b=0$, denn $\nabla^\perp a\cdot\nabla b=\operatorname{div}(b\,\nabla^\perp a)$. Deshalb ist $\varphi=O(|x|^{-1})$ und $\nabla\varphi=O(|x|^{-2})$, und beim partiellen Integrieren bleibt kein Randterm:
$$\begin{aligned}
\|\nabla\varphi\|^2&=\int_{\mathbb R^2}\varphi\,\nabla^\perp a\cdot\nabla b\,dx\\[2pt]
&\le\|\varphi\|_\infty\|\nabla a\|\,\|\nabla b\|.
\end{aligned}$$

## (e)
Seien $a,b\in W^{1,2}(\mathbb R^2)$. Zeige: Es gibt eine stetige beschränkte Funktion $\varphi$ mit
$$-\Delta\varphi=\nabla^\perp a\cdot\nabla b$$
im Distributionssinn. Für glatte $a,b$ mit kompaktem Träger darfst du $\|\varphi\|_\infty\le\frac1{2\pi}\|\nabla a\|\|\nabla b\|$ benutzen.

### Tipp
Approximiere. Die rechte Seite ist bilinear in $a$ und $b$.

### Lösung
Wähle $a_k\to a$ und $b_k\to b$ in $W^{1,2}(\mathbb R^2)$ mit $a_k,b_k\in C_c^\infty(\mathbb R^2)$, und seien $\varphi_k$ die zugehörigen Lösungen. Wegen
$$\begin{aligned}
&\nabla^\perp a_k\cdot\nabla b_k-\nabla^\perp a_l\cdot\nabla b_l\\[2pt]
&\ =\nabla^\perp(a_k-a_l)\cdot\nabla b_k\\[2pt]
&\quad\ +\nabla^\perp a_l\cdot\nabla(b_k-b_l)
\end{aligned}$$
ist
$$\begin{aligned}
&2\pi\,\|\varphi_k-\varphi_l\|_\infty\\[2pt]
&\ \le\|\nabla(a_k-a_l)\|\,\|\nabla b_k\|\\[2pt]
&\quad\ +\|\nabla a_l\|\,\|\nabla(b_k-b_l)\|.
\end{aligned}$$
Die $\varphi_k$ sind stetig und konvergieren also gleichmäßig. Der Grenzwert ist stetig und beschränkt, und die rechten Seiten konvergieren in $L^1$.

Vergleiche das mit $-\Delta u=|\nabla u|^2$ aus Aufgabe 1: Dort ist die rechte Seite auch ein Produkt zweier Gradienten in $L^2$, aber $u=\log\log\frac e{|x|}$ ist unbeschränkt. Es kommt auf die Struktur an, nicht auf die Größe.
