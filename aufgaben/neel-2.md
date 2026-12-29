---
titel: Zweite Variation
reihe: Néel-Wände
nummer: 2
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Alle Funktionen sind reellwertig, $\langle u,v\rangle=\int_{\mathbb R}uv\,dx$, und $\|\cdot\|$ ist die Norm in $L^2(\mathbb R)$. Der Operator $(-\Delta)^{1/2}$ hat das Fourier-Symbol $|\xi|$, und $\|f\|_{\dot H^{1/2}}^2=\langle f,(-\Delta)^{1/2}f\rangle$. Die Energie ist
$$\begin{aligned}
E(\theta)=\frac12\Big(&\|\theta'\|^2+\|\cos\theta\|_{\dot H^{1/2}}^2\\[2pt]
&+\|\cos\theta\|^2\Big).
\end{aligned}$$

Sei $\theta_0$ der Minimierer von $E$ unter allen $\theta:\mathbb R\to(-\frac\pi2,\frac\pi2)$ mit $\theta(\pm\infty)=\pm\frac\pi2$ und $\theta(0)=0$. Benutzen darfst du: $\theta_0$ ist glatt, $\theta_0'>0$, und $\theta_0',\cos\theta_0\in H^k(\mathbb R)$ für alle $k$.

## (a)
Leite die Euler-Lagrange-Gleichung her:
$$\theta_0''+\sin\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0=0.$$

### Tipp
$\theta_0+\varepsilon\varphi$ mit $\varphi\in C_c^\infty(\mathbb R)$. Der Operator $1+(-\Delta)^{1/2}$ ist symmetrisch.

### Lösung
Für kleine $\varepsilon$ ist $\theta_0+\varepsilon\varphi$ zulässig. Die Ableitung von $\cos(\theta_0+\varepsilon\varphi)$ in $\varepsilon=0$ ist $-\varphi\sin\theta_0$, also
$$\begin{aligned}
0={}&\langle\theta_0',\varphi'\rangle\\[2pt]
&-\big\langle\big(1+(-\Delta)^{1/2}\big)\cos\theta_0,\varphi\sin\theta_0\big\rangle.
\end{aligned}$$
Partielle Integration im ersten Term gibt die Gleichung, weil $\varphi$ beliebig ist.

## (b)
Es ist
$$\nabla E(\theta)=-\theta''-\sin\theta\,\big(1+(-\Delta)^{1/2}\big)\cos\theta.$$
Sei $\mathcal L_0$ die Linearisierung von $\nabla E$ in $\theta_0$. Zeige
$$\begin{aligned}
\mathcal L_0u={}&-u''\\[2pt]
&+\sin\theta_0\,\big(1+(-\Delta)^{1/2}\big)(u\sin\theta_0)\\[2pt]
&-u\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0.
\end{aligned}$$

### Tipp
Produktregel: $\theta$ kommt im nichtlokalen Term zweimal vor.

### Lösung
Setze $\theta_0+\varepsilon u$ ein und leite in $\varepsilon=0$ ab. Aus $-\theta''$ wird $-u''$. Im zweiten Term hat $\sin\theta$ die Ableitung $u\cos\theta_0$ und $\cos\theta$ die Ableitung $-u\sin\theta_0$. Mit dem Minus davor sind das genau die beiden anderen Zeilen.

## (c)
Benutze die Euler-Lagrange-Gleichung
$$\theta_0''+\sin\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0=0$$
und zeige $\mathcal L_0\theta_0'=0$ für
$$\begin{aligned}
\mathcal L_0u={}&-u''\\[2pt]
&+\sin\theta_0\,\big(1+(-\Delta)^{1/2}\big)(u\sin\theta_0)\\[2pt]
&-u\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0.
\end{aligned}$$

### Tipp
Mit $\theta_0$ löst auch jede Verschiebung von $\theta_0$ die Gleichung.

### Lösung
Leite die Gleichung nach $x$ ab. $(-\Delta)^{1/2}$ vertauscht mit der Ableitung, und $(\cos\theta_0)'=-\theta_0'\sin\theta_0$. Also ist
$$\begin{aligned}
0={}&\theta_0'''\\[2pt]
&+\theta_0'\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0\\[2pt]
&-\sin\theta_0\,\big(1+(-\Delta)^{1/2}\big)(\theta_0'\sin\theta_0).
\end{aligned}$$
Die rechte Seite ist $-\mathcal L_0\theta_0'$.

## (d)
Für $u\in C_c^\infty(\mathbb R\setminus\{0\})$ ist
$$\begin{aligned}
\langle\mathcal L_0u,u\rangle={}&\|u'\|^2+\|u\sin\theta_0\|^2\\[2pt]
&+\|u\sin\theta_0\|_{\dot H^{1/2}}^2\\[2pt]
&-\int_{\mathbb R}u^2g\,dx
\end{aligned}$$
mit $g=\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0$. Zeige
$$\begin{aligned}
\langle\mathcal L_0u,u\rangle={}&\big\|u'-\theta_0'\cot(\theta_0)\,u\big\|^2+\|\theta_0'u\|^2\\[2pt]
&+\|u\sin\theta_0\|^2+\|u\sin\theta_0\|_{\dot H^{1/2}}^2.
\end{aligned}$$

### Tipp
Drücke $g$ für $x\neq0$ mit der Euler-Lagrange-Gleichung $\theta_0''+\sin\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0=0$ durch $\theta_0''$ und $\theta_0$ aus. Multipliziere dann das erste Quadrat rechts aus.

### Lösung
Für $x\neq0$ ist $g=-\theta_0''\cot\theta_0$. Zu zeigen ist also
$$\begin{aligned}
&\|u'\|^2+\int_{\mathbb R}u^2\,\theta_0''\cot\theta_0\,dx\\[2pt]
&\ =\big\|u'-\theta_0'\cot(\theta_0)\,u\big\|^2+\|\theta_0'u\|^2.
\end{aligned}$$
Der gemischte Term rechts ist $-(u^2)'\,\theta_0'\cot\theta_0$. Partielle Integration, ohne Randterme bei $0$, macht daraus
$$\int_{\mathbb R}u^2\Big(\theta_0''\cot\theta_0-\frac{(\theta_0')^2}{\sin^2\theta_0}\Big)dx.$$
Dazu kommen $\int u^2(\theta_0')^2\cot^2\theta_0$ aus dem Quadrat und $\int u^2(\theta_0')^2$. Wegen $\cot^2+1=\frac1{\sin^2}$ heben sich diese drei Terme mit $(\theta_0')^2$ weg.

## (e)
Zeige, dass
$$\begin{aligned}
\langle\mathcal L_0u,u\rangle={}&\big\|u'-\theta_0'\cot(\theta_0)\,u\big\|^2+\|\theta_0'u\|^2\\[2pt]
&+\|u\sin\theta_0\|^2+\|u\sin\theta_0\|_{\dot H^{1/2}}^2
\end{aligned}$$
nicht nur für $u\in C_c^\infty(\mathbb R\setminus\{0\})$ gilt, sondern für alle $u\in H^1(\mathbb R)$ mit $u(0)=0$. Die linke Seite ist dabei die stetige Fortsetzung der quadratischen Form auf $H^1(\mathbb R)$.

### Tipp
$\theta_0'\cot\theta_0$ verhält sich bei $0$ wie $\frac1x$. Welche Ungleichung passt dazu?

### Lösung
$C_c^\infty(\mathbb R\setminus\{0\})$ liegt in $\{u\in H^1(\mathbb R):u(0)=0\}$ dicht. Es reicht also, dass beide Seiten dort stetig in der $H^1$-Norm sind.

Links und bei den letzten drei Termen rechts ist das klar, weil $\theta_0'$, $\sin\theta_0$, $(\sin\theta_0)'$ und $\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0$ beschränkt sind.

Für das erste Quadrat: Wegen $\theta_0(0)=0$ und $\theta_0'>0$ gibt es $C$ mit
$$|\theta_0'\cot\theta_0|\le C\Big(1+\frac1{|x|}\Big).$$
Die Hardy-Ungleichung auf beiden Halbachsen gibt für $u(0)=0$
$$\Big\|\frac ux\Big\|\le2\,\|u'\|.$$
Also ist $u\mapsto\theta_0'\cot(\theta_0)\,u$ stetig von diesem Raum nach $L^2(\mathbb R)$.
