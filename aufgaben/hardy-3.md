---
titel: Die kritische Konstante
reihe: Hardy-Ungleichung
nummer: 3
studium: Master
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: mittel
---
Alle Funktionen sind reellwertig, und es ist $n\ge3$. Sei $c\in\mathbb R$ und für $u\in H^1(\mathbb R^n)$
$$Q_c(u)=\int_{\mathbb R^n}|\nabla u|^2\,dx-c\int_{\mathbb R^n}\frac{u^2}{|x|^2}\,dx.$$

Benutzen darfst du die Hardy-Ungleichung, also $Q_c\ge0$ für $c=\frac{(n-2)^2}4$, und für $u=|x|^{-\frac{n-2}2}v$ mit $v\in C_c^\infty(\mathbb R^n\setminus\{0\})$ die Formel
$$\begin{aligned}
&\int|\nabla u|^2\,dx-\frac{(n-2)^2}4\int\frac{u^2}{|x|^2}\,dx\\[4pt]
&\qquad=\int|x|^{2-n}|\nabla v|^2\,dx.
\end{aligned}$$

## (a)
Zeige mit einer Skalierung: $\inf\{Q_c(u):\|u\|_{L^2}=1\}$ ist entweder $0$ oder $-\infty$.

### Tipp
$u_\lambda(x)=\lambda^{\frac n2}u(\lambda x)$.

### Lösung
Für $u_\lambda(x)=\lambda^{\frac n2}u(\lambda x)$ ist $\|u_\lambda\|_{L^2}=\|u\|_{L^2}$ und
$$Q_c(u_\lambda)=\lambda^2\,Q_c(u),$$
denn der Gradient bringt quadriert den Faktor $\lambda^2$, und $|x|^{-2}$ ebenso.

Ist $Q_c(u)<0$ für ein $u$ mit $\|u\|_{L^2}=1$, dann gibt $\lambda\to\infty$ das Infimum $-\infty$. Ist $Q_c\ge0$, dann gibt $\lambda\to0$ das Infimum $0$.

## (b)
Für welche $\alpha\in\mathbb C$ löst $|x|^{-\alpha}$ auf $\mathbb R^n\setminus\{0\}$ die Gleichung
$$-\Delta u=\frac{c}{|x|^2}\,u\ ?$$
Für welche $c$ sind die Lösungen $\alpha$ reell?

### Tipp
Für radiale Funktionen ist $\Delta u=u''+\frac{n-1}r\,u'$.

### Ergebnis
$$\alpha=\frac{n-2}2\pm\sqrt{\frac{(n-2)^2}4-c},$$
reell genau für $c\le\frac{(n-2)^2}4$.

### Lösung
Es ist
$$\begin{aligned}
&-\Delta|x|^{-\alpha}\\[2pt]
&\quad=-\big(\alpha(\alpha+1)-(n-1)\alpha\big)|x|^{-\alpha-2}\\[4pt]
&\quad=\alpha(n-2-\alpha)\,\frac{|x|^{-\alpha}}{|x|^2}.
\end{aligned}$$
Die Gleichung heißt also $\alpha(n-2-\alpha)=c$, und das ist quadratisch in $\alpha$.

## (c)
Angenommen, es gibt eine glatte Funktion $\varphi>0$ auf $\mathbb R^n\setminus\{0\}$ mit $-\Delta\varphi=\frac{c}{|x|^2}\varphi$. Zeige mit $u=\varphi w$ für alle $u\in C_c^\infty(\mathbb R^n\setminus\{0\})$:
$$Q_c(u)=\int_{\mathbb R^n}\varphi^2|\nabla w|^2\,dx.$$

### Tipp
Teste die Gleichung mit $\varphi w^2$.

### Lösung
Es ist
$$\begin{aligned}
&|\nabla u|^2\\[2pt]
&=w^2|\nabla\varphi|^2+2\varphi w\nabla\varphi\cdot\nabla w+\varphi^2|\nabla w|^2\\[4pt]
&=\nabla\varphi\cdot\nabla(\varphi w^2)+\varphi^2|\nabla w|^2.
\end{aligned}$$
Die Gleichung für $\varphi$, getestet mit $\varphi w^2\in C_c^\infty(\mathbb R^n\setminus\{0\})$, gibt
$$\begin{aligned}
\int\nabla\varphi\cdot\nabla(\varphi w^2)\,dx&=c\int\frac{\varphi^2w^2}{|x|^2}\,dx\\[4pt]
&=c\int\frac{u^2}{|x|^2}\,dx.
\end{aligned}$$
Zusammen ist das die Behauptung. Insbesondere ist $Q_c(u)\ge0$ auf $C_c^\infty(\mathbb R^n\setminus\{0\})$.

## (d)
Zeige, dass für $c>\frac{(n-2)^2}4$ das Infimum von $Q_c(u)$ über $\|u\|_{L^2}=1$ gleich $-\infty$ ist. Gib außerdem eine reelle radiale Lösung von $-\Delta u=\frac c{|x|^2}u$ auf $\mathbb R^n\setminus\{0\}$ an und beschreibe ihre Nullstellen.

### Tipp
$u=|x|^{-\frac{n-2}2}\,\eta(\varepsilon\log|x|)$ mit $\eta\in C_c^\infty(\mathbb R)$.

### Ergebnis
Zum Beispiel
$$|x|^{-\frac{n-2}2}\cos\Big(\sqrt{c-\tfrac{(n-2)^2}4}\,\log|x|\Big).$$
Die Nullstellen sind Sphären, deren Radien eine geometrische Folge bilden und sich bei $0$ und $\infty$ häufen.

### Lösung
**Infimum.** Setze $u=|x|^{-\frac{n-2}2}\,\eta(\varepsilon\log|x|)$ mit $\eta\in C_c^\infty(\mathbb R)$, $\eta\neq0$. Mit der Formel aus der Einleitung und $s=\log|x|$ ist
$$\begin{aligned}
\frac{Q_c(u)}{|S^{n-1}|}={}&\varepsilon\int_{\mathbb R}(\eta')^2\,ds\\[4pt]
&-\frac1\varepsilon\Big(c-\frac{(n-2)^2}4\Big)\int_{\mathbb R}\eta^2\,ds.
\end{aligned}$$
Für kleines $\varepsilon$ ist das negativ, und nach (a) ist das Infimum $-\infty$.

**Lösung mit Nullstellen.** Nach (b) ist jetzt $\alpha=\frac{n-2}2\pm i\sqrt{c-\frac{(n-2)^2}4}$. Der Realteil von $|x|^{-\alpha}$ ist die angegebene Funktion. Sie ist null für
$$\log|x|=\frac{\frac\pi2+k\pi}{\sqrt{c-\frac{(n-2)^2}4}},\qquad k\in\mathbb Z.$$

## (e)
Folgere: Eine glatte Funktion $\varphi>0$ auf $\mathbb R^n\setminus\{0\}$ mit $-\Delta\varphi=\frac c{|x|^2}\varphi$ gibt es genau dann, wenn $c\le\frac{(n-2)^2}4$ ist.

### Tipp
(b) für die eine Richtung, (c) und (d) für die andere.

### Lösung
Ist $c\le\frac{(n-2)^2}4$, dann ist $\alpha$ in (b) reell, und $\varphi=|x|^{-\alpha}$ ist positiv.

Ist $c>\frac{(n-2)^2}4$ und gäbe es ein solches $\varphi$, dann wäre nach (c) $Q_c(u)\ge0$ für alle $u\in C_c^\infty(\mathbb R^n\setminus\{0\})$. Die Testfunktionen aus (d) liegen aber in diesem Raum und haben $Q_c(u)<0$.
