---
titel: Die zeitperiodische Wand
reihe: Néel-Wände
nummer: 5
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: lang
---
$\langle\cdot,\cdot\rangle$ und $\|\cdot\|$ sind Skalarprodukt und Norm in $L^2(\mathbb R)$. $(-\Delta)^{1/2}$ hat das Fourier-Symbol $|\xi|$, und
$$\nabla E(\theta)=-\theta''-\sin\theta\,\big(1+(-\Delta)^{1/2}\big)\cos\theta.$$

Sei $\nu>0$, $T>0$ und $H\in C^1(\mathbb R)$ mit $H(t+\frac T2)=-H(t)$. Die Wandgleichung ist
$$\partial_t^2\theta+\nu\,\partial_t\theta+\nabla E(\theta)=\varepsilon H(t)\cos\theta$$
mit $\theta(\pm\infty,t)=\pm\frac\pi2$. Benutzen darfst du:

- $\theta_0$ ist glatt und ungerade mit $\nabla E(\theta_0)=0$, $\theta_0(\pm\infty)=\pm\frac\pi2$ und $\|\theta_0'\|^2\ge2$.
- Die Linearisierung $\mathcal L_0$ von $\nabla E$ in $\theta_0$ ist selbstadjungiert auf $H^2(\mathbb R)$, und $\mathcal L_0\theta_0'=0$.
- Auf dem Komplement von $\theta_0'$ liegt das Spektrum von $\mathcal L_0$ in $[\Lambda_0,\infty)$ mit $\Lambda_0>0$.

## (a)
Sei $\theta(x,t)$ eine Lösung der Wandgleichung. Zeige, dass auch $-\theta(-x,t+\frac T2)$ eine Lösung ist.

### Tipp
Was passiert mit $\nabla E(\theta)$, wenn du $\theta$ durch $-\theta(-x)$ ersetzt?

### Lösung
$\sin$ ist ungerade, $\cos$ gerade, und $(-\Delta)^{1/2}$ vertauscht mit der Spiegelung. Für $\tilde\theta(x,t)=-\theta(-x,t+\frac T2)$ ist die linke Seite der Wandgleichung also das Negative der linken Seite für $\theta$ in $(-x,t+\frac T2)$, das heißt
$$\begin{aligned}
&-\varepsilon H(t+\tfrac T2)\cos\theta(-x,t+\tfrac T2)\\[2pt]
&\qquad=\varepsilon H(t)\cos\tilde\theta(x,t).
\end{aligned}$$
Die Randwerte stimmen auch.

## (b)
Sei $f\in L^2(0,T;L^2(\mathbb R))$ in der Zeit $T$-periodisch mit $\langle f(t),\theta_0'\rangle=0$ für fast alle $t$. Zeige: Die Gleichung
$$\partial_t^2u+\nu\,\partial_tu+\mathcal L_0u=f$$
hat genau eine $T$-periodische schwache Lösung $u$ mit $\langle u(t),\theta_0'\rangle=0$, und in $L^2(0,T;L^2(\mathbb R))$ gilt $\|u\|\le C\|f\|$ mit
$$C=\begin{cases}\dfrac1{\nu\sqrt{\Lambda_0-\nu^2/4}}&\text{für }\nu^2\le2\Lambda_0,\\[10pt]\dfrac1{\Lambda_0}&\text{für }\nu^2\ge2\Lambda_0.\end{cases}$$

### Tipp
Fourier-Reihe in $t$, Spektralsatz in $x$. Dann bleibt das Minimum von $|\mu-k^2+i\nu k|$ über $\mu\ge\Lambda_0$ und $k\in\mathbb R$.

### Lösung
Schreibe $f=\sum_kf_ke^{ikt}$ mit $k\in\frac{2\pi}T\mathbb Z$ und genauso $u$. Dann heißt die Gleichung für jedes $k$
$$(\mathcal L_0-k^2+i\nu k)\,u_k=f_k.$$
Nach dem Spektralsatz ist das auf dem Komplement von $\theta_0'$ eindeutig lösbar mit $\|u_k\|\le C\|f_k\|$, wenn $|\mu-k^2+i\nu k|\ge\frac1C$ für alle $\mu\ge\Lambda_0$ gilt. Parseval setzt das zusammen.

**Das Minimum.** In $k^2\ge0$ ist
$$(\mu-k^2)^2+\nu^2k^2$$
ein quadratisches Polynom mit Scheitel bei $k^2=\mu-\frac{\nu^2}2$. Das Minimum ist also
$$\begin{cases}\nu^2\big(\mu-\frac{\nu^2}4\big)&\text{für }\mu\ge\frac{\nu^2}2,\\[4pt]\mu^2&\text{für }\mu\le\frac{\nu^2}2.\end{cases}$$
Beides wächst in $\mu$, und bei $\mu=\frac{\nu^2}2$ stimmen die Werte überein. Über $\mu\ge\Lambda_0$ wird das Minimum bei $\mu=\Lambda_0$ angenommen. Das gibt die beiden Fälle.

## (c)
Setze $\theta(x,t)=\theta_0(x+\varepsilon Y(t))+\varepsilon\rho(x,t)$ mit $\langle\rho(t),\theta_0'\rangle=0$ in die Wandgleichung ein. Leite aus der Ordnung $\varepsilon$ eine Gleichung für $Y$ her. Warum hat sie eine $T$-periodische Lösung? Bestimme für $H(t)=\cos\omega t$ mit $\omega=\frac{2\pi}T$ die Amplitude von $Y$ und schätze sie nach oben ab.

### Tipp
Bilde das Skalarprodukt mit $\theta_0'$. Was ist $\int_{\mathbb R}\theta_0'\cos\theta_0\,dx$?

### Ergebnis
$$Y''+\nu Y'=\frac2{\|\theta_0'\|^2}\,H,$$
und die Amplitude ist
$$\frac2{\|\theta_0'\|^2\,\omega\sqrt{\omega^2+\nu^2}}\le\frac1{\omega\sqrt{\omega^2+\nu^2}}.$$

### Lösung
Es ist $\theta=\theta_0+\varepsilon(Y\theta_0'+\rho)+O(\varepsilon^2)$. Wegen $\mathcal L_0\theta_0'=0$ steht in der Ordnung $\varepsilon$
$$\begin{aligned}
&(Y''+\nu Y')\,\theta_0'+\partial_t^2\rho+\nu\,\partial_t\rho+\mathcal L_0\rho\\[2pt]
&\qquad=H\cos\theta_0.
\end{aligned}$$
Im Skalarprodukt mit $\theta_0'$ fallen alle Terme mit $\rho$ weg, und rechts steht
$$\begin{aligned}
&H\int_{\mathbb R}\theta_0'\cos\theta_0\,dx\\[2pt]
&\quad=H\,\big[\sin\theta_0\big]_{-\infty}^\infty=2H.
\end{aligned}$$

**Periodische Lösung.** Die Gleichung für $Y'$ hat genau eine $T$-periodische Lösung. Integriert man sie über eine Periode, folgt $\int_0^TY'\,dt=\frac2{\nu\|\theta_0'\|^2}\int_0^TH\,dt=0$, weil $H(t+\frac T2)=-H(t)$ ist. Also ist auch $Y$ periodisch.

**Amplitude.** Für $H=\operatorname{Re}e^{i\omega t}$ ist die Amplitude die rechte Seite geteilt durch $|-\omega^2+i\nu\omega|$. Die Schranke ist $\|\theta_0'\|^2\ge2$.

## (d)
Nenne eine $T$-periodische Funktion $f(x,t)$ symmetrisch, wenn $f(x,t)=-f(-x,t+\frac T2)$ gilt, und ein $T$-periodisches $X(t)$, wenn $X(t)=-X(t+\frac T2)$ gilt. Seien

- $Z$ die symmetrischen Funktionen in $C^0(\mathbb R;H^1(\mathbb R))$,
- $C^2_s$ die symmetrischen $X\in C^2(\mathbb R)$,
- $D$ der Raum aller $T$-periodischen $u\in C^0H^2\cap C^1H^1\cap C^2L^2$ mit $\langle u(t),\theta_0'\rangle=0$ und $(\partial_t^2-\partial_x^2)u\in C^0H^1$, und $D_s$ die symmetrischen darin.

Benutzen darfst du: $\partial_t^2+\nu\,\partial_t+\mathcal L_0$ bildet $D$ stetig und bijektiv auf die $T$-periodischen $f\in C^0H^1$ mit $\langle f(t),\theta_0'\rangle=0$ ab. Setzt man
$$\theta(x,t)=\theta_0(x+X(t))+\chi(x,t)$$
in die Wandgleichung ein, dann ist die Differenz beider Seiten eine $C^1$-Abbildung $G(\chi,X,\varepsilon)$ von $D_s\times C^2_s\times\mathbb R$ nach $Z$.

Zeige: Für kleine $\varepsilon$ hat die Wandgleichung eine $T$-periodische Lösung dieser Form. An welcher Stelle brauchst du die Symmetrie?

### Tipp
Zerlege die Ableitung bei $\varepsilon=0$ in einen Teil in Richtung $\theta_0'$ und einen Teil senkrecht dazu.

### Lösung
Es ist $G(0,0,0)=0$, und die Ableitung nach $(\chi,X)$ in $(0,0,0)$ ist
$$\begin{aligned}
(\rho,Y)\mapsto{}&(Y''+\nu Y')\,\theta_0'\\[2pt]
&+(\partial_t^2+\nu\,\partial_t+\mathcal L_0)\rho.
\end{aligned}$$
Zu zeigen ist, dass sie $D_s\times C^2_s$ bijektiv auf $Z$ abbildet. Dann ist sie nach Banach ein Isomorphismus, und der Satz über implizite Funktionen gibt die Lösung. Sei also $f\in Z$.

**Richtung $\theta_0'$.** Es muss gelten
$$Y''+\nu Y'=g,\qquad g(t)=\frac{\langle f(t),\theta_0'\rangle}{\|\theta_0'\|^2}.$$
$\theta_0'$ ist gerade und $f$ symmetrisch, also ist $g(t+\frac T2)=-g(t)$ und $\int_0^Tg\,dt=0$. Für $Y'$ gibt es genau eine periodische Lösung, sie ist symmetrisch und hat Mittelwert null. Also ist $Y$ periodisch, und die freie Konstante ist durch $Y(t+\frac T2)=-Y(t)$ festgelegt.

**Senkrecht dazu.** Es bleibt
$$(\partial_t^2+\nu\,\partial_t+\mathcal L_0)\rho=f-g\,\theta_0'.$$
Das hat genau eine Lösung $\rho\in D$. Mit $\rho$ löst auch $-\rho(-x,t+\frac T2)$ dieselbe Gleichung, also ist $\rho$ symmetrisch.

**Wozu die Symmetrie?** Sie wird zweimal gebraucht. Ohne sie müsste $\int_0^Tg\,dt$ nicht null sein, und die Ableitung wäre nicht surjektiv. Außerdem wären konstante $Y$ erlaubt, also Verschiebungen der Wand, und die Ableitung wäre nicht injektiv.

## (e)
Sei $H$ jetzt nur stetig und $\theta$ eine glatte Lösung der Wandgleichung, deren Ableitungen für $|x|\to\infty$ schnell genug abfallen. Zeige für
$$P(t)=\int_{\mathbb R}\partial_t\theta\,\partial_x\theta\,dx$$
die Gleichung $P'+\nu P=2\varepsilon H$. Sei nun $H$ konstant und $\theta(x,t)=\varphi(x-ct)$. Bestimme $c$.

### Tipp
Teste mit $\partial_x\theta$. Was sagt die Translationsinvarianz von $E$ über $\langle\nabla E(\theta),\partial_x\theta\rangle$?

### Ergebnis
$$c=-\frac{2\varepsilon H}{\nu\,\|\varphi'\|^2}.$$

### Lösung
Es ist
$$\begin{aligned}
P'&=\int_{\mathbb R}\partial_t^2\theta\,\partial_x\theta\,dx+\frac12\int_{\mathbb R}\partial_x(\partial_t\theta)^2\,dx\\[2pt]
&=\int_{\mathbb R}\partial_t^2\theta\,\partial_x\theta\,dx.
\end{aligned}$$
$E(\theta(\cdot+h,t))$ hängt nicht von $h$ ab, also ist $\langle\nabla E(\theta),\partial_x\theta\rangle=0$. Die Wandgleichung, getestet mit $\partial_x\theta$, gibt
$$\begin{aligned}
P'+\nu P&=\varepsilon H\int_{\mathbb R}\cos\theta\,\partial_x\theta\,dx\\[2pt]
&=2\varepsilon H.
\end{aligned}$$

Für $\theta=\varphi(x-ct)$ ist $\partial_t\theta=-c\varphi'$, also $P=-c\|\varphi'\|^2$ konstant. Damit ist $-\nu c\,\|\varphi'\|^2=2\varepsilon H$.
