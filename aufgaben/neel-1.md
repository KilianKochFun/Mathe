---
titel: Skalierung und Eindeutigkeit
reihe: Néel-Wände
nummer: 1
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: kurz
---
Diese Reihe folgt zwei Arbeiten: Capella, Melcher, Morales, Plaza, *Nonlinear stability of static Néel walls* ([arXiv:2309.04432](https://arxiv.org/abs/2309.04432)), und Capella, Linse, Melcher, Morales, Plaza, *Time-periodic oscillating Néel walls in ferromagnetic thin films* ([arXiv:2602.11420](https://arxiv.org/abs/2602.11420)).

Alle Funktionen sind reellwertig, und $\|\cdot\|$ ist die Norm in $L^2(\mathbb R)$. Der Operator $(-\Delta)^{1/2}$ hat das Fourier-Symbol $|\xi|$, und $\|f\|_{\dot H^{1/2}}^2=\langle f,(-\Delta)^{1/2}f\rangle$. Die Energie ist
$$\begin{aligned}
E(\theta)=\frac12\Big(&\|\theta'\|^2+\|\cos\theta\|_{\dot H^{1/2}}^2\\[2pt]
&+\|\cos\theta\|^2\Big).
\end{aligned}$$

Zulässig sind alle $\theta\in H^1_{\mathrm{loc}}(\mathbb R)$ mit Werten in $(-\frac\pi2,\frac\pi2)$ und $\theta(\pm\infty)=\pm\frac\pi2$. Sei $\theta_0$ ein Minimierer mit $\theta_0(0)=0$. Benutzen darfst du: $\theta_0$ existiert, ist glatt, $\theta_0'>0$, und $\theta_0',\cos\theta_0\in H^k(\mathbb R)$ für alle $k$.

## (a)
Zeige $\|\theta_0'\|=\|\cos\theta_0\|$.

### Tipp
Vergleiche $\theta_0$ mit $x\mapsto\theta_0(\lambda x)$. Wie skaliert jeder der drei Terme?

### Lösung
Für $\lambda>0$ ist $\theta_\lambda(x)=\theta_0(\lambda x)$ wieder zulässig. Die Substitution $y=\lambda x$ gibt
$$\begin{aligned}
E(\theta_\lambda)=\frac12\Big(&\lambda\,\|\theta_0'\|^2+\|\cos\theta_0\|_{\dot H^{1/2}}^2\\[2pt]
&+\frac1\lambda\,\|\cos\theta_0\|^2\Big).
\end{aligned}$$
Der mittlere Term ist in einer Dimension skalierungsinvariant. Bei $\lambda=1$ liegt ein Minimum, also verschwindet dort die Ableitung:
$$\|\theta_0'\|^2-\|\cos\theta_0\|^2=0.$$

## (b)
Benutze $\|\theta_0'\|=\|\cos\theta_0\|$ und zeige
$$\|\theta_0'\|^2\ge2\quad\text{und}\quad E(\theta_0)>2.$$

### Tipp
Was ist $\int_{\mathbb R}\theta_0'\cos\theta_0\,dx$?

### Lösung
Der Integrand ist $(\sin\theta_0)'$. Mit den Randwerten und Cauchy–Schwarz folgt
$$\begin{aligned}
2&=\int_{\mathbb R}\theta_0'\cos\theta_0\,dx\\[2pt]
&\le\|\theta_0'\|\,\|\cos\theta_0\|=\|\theta_0'\|^2.
\end{aligned}$$
Für die Energie bleibt
$$E(\theta_0)=\|\theta_0'\|^2+\frac12\|\cos\theta_0\|_{\dot H^{1/2}}^2>2,$$
denn $\cos\theta_0$ ist nicht konstant.

## (c)
Zeige, dass $(s,p)\mapsto\frac{p^2}{1-s^2}$ auf $(-1,1)\times\mathbb R$ konvex ist. Drücke außerdem $(\theta')^2$ dort, wo $\theta\neq0$ ist, durch $\cos\theta$ und $(\cos\theta)'$ aus.

### Tipp
Schreibe den Quotienten als Supremum von Funktionen, die offensichtlich konvex sind.

### Ergebnis
$$(\theta')^2=\frac{\big((\cos\theta)'\big)^2}{1-\cos^2\theta}.$$

### Lösung
Quadratisches Ergänzen in $q$ gibt
$$\frac{p^2}{1-s^2}=\sup_{q\in\mathbb R}\big(2pq-q^2+q^2s^2\big).$$
Für festes $q$ ist die Klammer konvex in $(s,p)$, und ein Supremum konvexer Funktionen ist konvex.

Die Formel für $(\theta')^2$ folgt aus $(\cos\theta)'=-\sin\theta\;\theta'$ und $\sin^2\theta=1-\cos^2\theta$.

## (d)
Seien $\theta_1,\theta_2$ zwei Minimierer mit $\theta_1(0)=\theta_2(0)=0$. Zeige $\cos\theta_1=\cos\theta_2$.

Benutzen darfst du: $(s,p)\mapsto\frac{p^2}{1-s^2}$ ist auf $(-1,1)\times\mathbb R$ konvex.

### Tipp
Mittle nicht die Winkel, sondern $\cos\theta_1$ und $\cos\theta_2$, und baue daraus wieder einen zulässigen Winkel. Auf der Menge $\{\theta=0\}$ ist $\theta'=0$ fast überall.

### Lösung
**Der neue Winkel.** Sei $f=\frac12(\cos\theta_1+\cos\theta_2)$. Dann ist $0<f\le1$, $f(0)=1$ und $f(\pm\infty)=0$. Setze $\theta=\arccos f$ für $x\ge0$ und $\theta=-\arccos f$ für $x<0$. Das ist stetig und hat die richtigen Randwerte.

**Die Ableitung.** Wo $f<1$ ist, gilt $(\theta')^2=\frac{(f')^2}{1-f^2}$. Die Konvexität gibt dort fast überall
$$(\theta')^2\le\frac12(\theta_1')^2+\frac12(\theta_2')^2.$$
Ist an einer Stelle nur $\cos\theta_1=1$, dann ist dort fast überall $\theta_1'=0$, und die Ungleichung folgt mit $s\to1$, $p=0$ im ersten Argument. Wo $f=1$ ist, ist $\theta=0$. Also ist $\theta\in H^1_{\mathrm{loc}}(\mathbb R)$ zulässig, und die Ungleichung gilt fast überall.

**Der Vergleich.** Für die beiden anderen Terme gilt die Parallelogrammgleichung, zum Beispiel
$$\begin{aligned}
\|f\|^2={}&\frac12\|\cos\theta_1\|^2+\frac12\|\cos\theta_2\|^2\\[2pt]
&-\frac14\|\cos\theta_1-\cos\theta_2\|^2.
\end{aligned}$$
Zusammen ist
$$\begin{aligned}
E(\theta)\le{}&\frac12E(\theta_1)+\frac12E(\theta_2)\\[2pt]
&-\frac18\|\cos\theta_1-\cos\theta_2\|^2.
\end{aligned}$$
Weil $\theta_1$ und $\theta_2$ minimieren, muss der letzte Term null sein.

## (e)
Benutze: Je zwei Minimierer mit $\theta(0)=0$ haben denselben Kosinus. Folgere, dass $\theta_0$ der einzige Minimierer mit $\theta(0)=0$ ist und dass $\theta_0$ ungerade ist.

### Tipp
Welches Vorzeichen kann ein solcher Minimierer auf $(0,\infty)$ haben?

### Lösung
Sei $\theta$ ein Minimierer mit $\theta(0)=0$. Aus $\cos\theta=\cos\theta_0$ folgt $|\theta|=|\theta_0|$, und das ist für $x\neq0$ positiv, weil $\theta_0$ streng wächst. Also hat $\theta$ auf $(0,\infty)$ keine Nullstelle und wegen $\theta(\infty)=\frac\pi2$ das Vorzeichen $+$. Auf $(-\infty,0)$ ist es genauso $-$. Damit ist $\theta=\theta_0$.

Die Funktion $x\mapsto-\theta_0(-x)$ ist zulässig, hat dieselbe Energie und verschwindet in $0$. Sie ist also gleich $\theta_0$.
