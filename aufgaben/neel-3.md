---
titel: Die Spektrallücke
reihe: Néel-Wände
nummer: 3
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Alle Funktionen sind reellwertig, $\langle u,v\rangle=\int_{\mathbb R}uv\,dx$, und $\|\cdot\|$ ist die Norm in $L^2(\mathbb R)$. Der Operator $(-\Delta)^{1/2}$ hat das Fourier-Symbol $|\xi|$.

Sei $\theta_0:\mathbb R\to(-\frac\pi2,\frac\pi2)$ glatt mit $\theta_0(0)=0$, $\theta_0(\pm\infty)=\pm\frac\pi2$, $\theta_0'>0$ und $\theta_0',\cos\theta_0\in H^k(\mathbb R)$ für alle $k$. Setze
$$\begin{aligned}
\mathcal L_0u={}&-u''\\[2pt]
&+\sin\theta_0\,\big(1+(-\Delta)^{1/2}\big)(u\sin\theta_0)\\[2pt]
&-u\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0.
\end{aligned}$$
Für $u\in H^1(\mathbb R)$ ist $\langle\mathcal L_0u,u\rangle$ als quadratische Form gemeint. Benutzen darfst du:

- $\mathcal L_0$ ist mit Definitionsbereich $H^2(\mathbb R)$ selbstadjungiert, und $\mathcal L_0\theta_0'=0$.
- Für $w\in H^1(\mathbb R)$ mit $w(0)=0$ ist $\langle\mathcal L_0w,w\rangle\ge\|\theta_0'w\|^2+\|w\sin\theta_0\|^2$.

Sei $\Lambda_0$ das Infimum von $\langle\mathcal L_0u,u\rangle$ über alle $u\in H^1(\mathbb R)$ mit $\|u\|=1$ und $\langle u,\theta_0'\rangle=0$.

## (a)
Zeige $\langle\mathcal L_0u,u\rangle\ge0$ für alle $u\in H^1(\mathbb R)$, mit Gleichheit genau für die Vielfachen von $\theta_0'$.

### Tipp
Zerlege $u$ in ein Vielfaches von $\theta_0'$ und eine Funktion, die in $0$ verschwindet.

### Lösung
Sei $\alpha=\frac{u(0)}{\theta_0'(0)}$ und $w=u-\alpha\theta_0'$. Dann ist $w(0)=0$. Wegen $\mathcal L_0\theta_0'=0$ fallen alle Terme mit $\theta_0'$ weg, also
$$\begin{aligned}
\langle\mathcal L_0u,u\rangle&=\langle\mathcal L_0w,w\rangle\\[2pt]
&\ge\|\theta_0'w\|^2\ge0.
\end{aligned}$$
Gleichheit erzwingt $w=0$, weil $\theta_0'>0$ ist.

## (b)
Zeige
$$\Lambda_0\ge\inf_{\mathbb R}\big(\sin^2\theta_0+(\theta_0')^2\big)>0.$$

### Tipp
Zerlege $u=\alpha\theta_0'+w$ mit $w(0)=0$ und vergleiche $\|w\|$ mit $\|u\|$, wenn $\langle u,\theta_0'\rangle=0$ ist.

### Lösung
Sei $\langle u,\theta_0'\rangle=0$ und $u=\alpha\theta_0'+w$ mit $w(0)=0$. Dann ist $w=u-\alpha\theta_0'$ eine orthogonale Summe, also
$$\|w\|^2=\|u\|^2+\alpha^2\|\theta_0'\|^2\ge\|u\|^2.$$
Mit $\mathcal L_0\theta_0'=0$ folgt
$$\begin{aligned}
\langle\mathcal L_0u,u\rangle&=\langle\mathcal L_0w,w\rangle\\[2pt]
&\ge\int_{\mathbb R}\big(\sin^2\theta_0+(\theta_0')^2\big)w^2\,dx\\[2pt]
&\ge\inf_{\mathbb R}\big(\sin^2\theta_0+(\theta_0')^2\big)\,\|u\|^2.
\end{aligned}$$
Das Infimum ist positiv: Die Funktion ist stetig, überall positiv und geht für $|x|\to\infty$ gegen $1$.

## (c)
Zeige $\Lambda_0\le1$.

### Tipp
Teste mit breiten Funktionen, die weit weg von $0$ sitzen.

### Lösung
Sei $\varphi\in C_c^\infty(\mathbb R)$ mit $\|\varphi\|=1$ und
$$u_R(x)=\frac1{\sqrt R}\,\varphi\Big(\frac{x-R^2}R\Big).$$
Dann ist $\|u_R\|=1$ und $\|u_R'\|=\frac1R\|\varphi'\|\to0$, und der Träger wandert nach $\infty$. Dort gehen $\cos\theta_0$, $\theta_0'$ und $\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0$ gleichmäßig gegen $0$. Aus
$$\begin{aligned}
&\|u_R\sin\theta_0\|_{\dot H^{1/2}}^2\\[2pt]
&\quad\le\|(u_R\sin\theta_0)'\|\,\|u_R\sin\theta_0\|\to0
\end{aligned}$$
folgt $\limsup\,\langle\mathcal L_0u_R,u_R\rangle\le1$.

Es fehlt die Orthogonalität. Es ist $\langle u_R,\theta_0'\rangle\to0$. Zieht man von $u_R$ die Projektion auf $\theta_0'$ ab, ändert sich $\langle\mathcal L_0u_R,u_R\rangle$ nicht, und die Norm geht weiter gegen $1$.

## (d)
Benutze $\Lambda_0>0$ und zeige: Es gibt $c>0$ mit
$$\langle\mathcal L_0u,u\rangle\ge c\,\|u\|_{H^1}^2$$
für alle $u\in H^1(\mathbb R)$ mit $\langle u,\theta_0'\rangle=0$.

### Tipp
Der letzte Term von $\mathcal L_0$ ist eine Multiplikation mit einer beschränkten Funktion.

### Lösung
Sei $K$ das Supremum von $\big|\cos\theta_0\,\big(1+(-\Delta)^{1/2}\big)\cos\theta_0\big|$. Lässt man die nichtnegativen Terme weg, bleibt
$$\|u'\|^2\le\langle\mathcal L_0u,u\rangle+K\|u\|^2.$$
Mit $\Lambda_0\|u\|^2\le\langle\mathcal L_0u,u\rangle$ folgt
$$\|u\|_{H^1}^2\le\Big(1+\frac{K+1}{\Lambda_0}\Big)\langle\mathcal L_0u,u\rangle.$$

## (e)
Sei $f\in L^2(\mathbb R)$. Zeige: $\mathcal L_0u=f$ hat genau dann eine Lösung $u\in H^2(\mathbb R)$, wenn $\langle f,\theta_0'\rangle=0$. Wie eindeutig ist sie?

Benutzen darfst du: Es gibt $c>0$ mit $\langle\mathcal L_0u,u\rangle\ge c\,\|u\|_{H^1}^2$ für alle $u\in H^1(\mathbb R)$ mit $\langle u,\theta_0'\rangle=0$.

### Tipp
Riesz auf dem Raum $\{u\in H^1(\mathbb R):\langle u,\theta_0'\rangle=0\}$.

### Ergebnis
Die Lösung ist eindeutig bis auf Vielfache von $\theta_0'$.

### Lösung
**Notwendig.** Aus $\mathcal L_0u=f$ folgt $\langle f,\theta_0'\rangle=\langle u,\mathcal L_0\theta_0'\rangle=0$.

**Hinreichend.** Auf dem Raum aus dem Tipp ist $\langle\mathcal L_0u,v\rangle$ ein Skalarprodukt, dessen Norm zur $H^1$-Norm äquivalent ist. Nach Riesz gibt es dort ein $u$ mit
$$\langle\mathcal L_0u,v\rangle=\langle f,v\rangle$$
für alle $v$ aus dem Raum. Für $v=\theta_0'$ sind beide Seiten null, also gilt die Gleichung für alle $v\in H^1(\mathbb R)$. In $\mathcal L_0u=f$ liegen dann alle Terme außer $u''$ in $L^2(\mathbb R)$, also ist $u\in H^2(\mathbb R)$.

**Eindeutigkeit.** Für die Differenz $u$ zweier Lösungen ist $\langle\mathcal L_0u,u\rangle=0$. Der Anteil von $u$ senkrecht zu $\theta_0'$ verschwindet also.
