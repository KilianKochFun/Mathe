---
titel: Gedämpfte Wellengleichung
reihe: Néel-Wände
nummer: 4
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: lang
---
$\langle\cdot,\cdot\rangle$ und $\|\cdot\|$ sind Skalarprodukt und Norm in $L^2(\mathbb R)$. Sei $\mathcal L_0$ der selbstadjungierte Operator mit Definitionsbereich $H^2(\mathbb R)$ aus der zweiten Variation der Néel-Wand $\theta_0$. Benutzen darfst du:

- $\mathcal L_0\theta_0'=0$ mit $\theta_0'\in H^2(\mathbb R)$, $\theta_0'\neq0$.
- $\Lambda_0>0$ ist das Infimum von $\langle\mathcal L_0u,u\rangle$ über alle $u\in H^1(\mathbb R)$ mit $\|u\|=1$ und $\langle u,\theta_0'\rangle=0$.
- Auf $\{u\in H^1(\mathbb R):\langle u,\theta_0'\rangle=0\}$ ist $\langle\mathcal L_0u,u\rangle$ äquivalent zu $\|u\|_{H^1}^2$.

Sei $\nu>0$ und $u$ die Lösung von
$$\partial_t^2u+\nu\,\partial_tu+\mathcal L_0u=0$$
mit $u(0)\in H^2(\mathbb R)$ und $\partial_tu(0)\in H^1(\mathbb R)$. Sie liegt in $C^0H^2\cap C^1H^1\cap C^2L^2$ auf $[0,\infty)$.

## (a)
Welche Gleichung erfüllt $\langle u(t),\theta_0'\rangle$? Bestimme den Grenzwert für $t\to\infty$ aus den Anfangsdaten.

### Tipp
$\mathcal L_0$ ist symmetrisch.

### Ergebnis
$$\begin{aligned}
&\lim_{t\to\infty}\langle u(t),\theta_0'\rangle\\[2pt]
&\quad=\langle u(0),\theta_0'\rangle+\frac1\nu\langle\partial_tu(0),\theta_0'\rangle.
\end{aligned}$$

### Lösung
Sei $a(t)=\langle u(t),\theta_0'\rangle$. Wegen $\langle\mathcal L_0u,\theta_0'\rangle=\langle u,\mathcal L_0\theta_0'\rangle=0$ ist
$$a''+\nu a'=0,$$
also
$$a(t)=a(0)+\frac{1-e^{-\nu t}}\nu\,a'(0).$$

## (b)
Seien $u(0)$ und $\partial_tu(0)$ orthogonal zu $\theta_0'$. Setze
$$\begin{aligned}
f(t)={}&\|\partial_tu\|^2+\langle\mathcal L_0u,u\rangle\\[2pt]
&+\nu\langle u,\partial_tu\rangle+\frac{\nu^2}2\|u\|^2.
\end{aligned}$$
Berechne $f'$ und zeige
$$\|\partial_tu\|^2+\langle\mathcal L_0u,u\rangle\le2f(0)\,e^{-Ct}$$
mit einem expliziten $C>0$, das nur von $\nu$ und $\Lambda_0$ abhängt.

### Tipp
Schätze $\nu\langle u,\partial_tu\rangle$ einmal nach unten und einmal nach oben ab. Für die obere Schranke brauchst du $\Lambda_0$.

### Ergebnis
Zum Beispiel
$$C=\frac\nu{\max\{\frac32,\,1+\frac{\nu^2}{\Lambda_0}\}}.$$

### Lösung
Nach (a) bleibt $u(t)$ orthogonal zu $\theta_0'$. Einsetzen der Gleichung gibt
$$f'=-\nu\big(\|\partial_tu\|^2+\langle\mathcal L_0u,u\rangle\big).$$
**Nach unten.** Mit $\nu|\langle u,\partial_tu\rangle|\le\frac12\|\partial_tu\|^2+\frac{\nu^2}2\|u\|^2$ ist
$$f\ge\frac12\big(\|\partial_tu\|^2+\langle\mathcal L_0u,u\rangle\big).$$
**Nach oben.** Dieselbe Ungleichung und $\|u\|^2\le\frac1{\Lambda_0}\langle\mathcal L_0u,u\rangle$ geben
$$\begin{aligned}
f\le{}&\frac32\|\partial_tu\|^2\\[2pt]
&+\Big(1+\frac{\nu^2}{\Lambda_0}\Big)\langle\mathcal L_0u,u\rangle.
\end{aligned}$$
Also ist $f'\le-Cf$ mit dem $C$ aus dem Ergebnis, und Gronwall gibt mit der unteren Schranke die Behauptung.

## (c)
Seien $u(0)$ und $\partial_tu(0)$ orthogonal zu $\theta_0'$. Bestimme mit dem Spektralsatz die beste Rate: das größte $\zeta(\nu)$, sodass für jedes $\eta<\zeta(\nu)$ alle solchen Lösungen in $H^1\times L^2$ mindestens wie $e^{-\eta t}$ abklingen.

### Tipp
Für jeden Spektralwert $\mu$ von $\mathcal L_0$ bleibt eine gewöhnliche Differentialgleichung mit $\lambda^2+\nu\lambda+\mu=0$.

### Ergebnis
$$\zeta(\nu)=\begin{cases}\dfrac\nu2&\nu^2\le4\Lambda_0,\\[8pt]\dfrac\nu2-\sqrt{\dfrac{\nu^2}4-\Lambda_0}&\nu^2\ge4\Lambda_0.\end{cases}$$

### Lösung
Auf dem Komplement von $\theta_0'$ liegt das Spektrum von $\mathcal L_0$ in $[\Lambda_0,\infty)$ und enthält $\Lambda_0$. Für jedes $\mu$ darin sind die Exponenten
$$\lambda_\pm(\mu)=-\frac\nu2\pm\sqrt{\frac{\nu^2}4-\mu}.$$
Der größere Realteil ist am größten bei $\mu=\Lambda_0$, und dort ist er $-\zeta(\nu)$.

**Die Rate wird erreicht.** Sei $\eta<\zeta(\nu)$. Für $\mu\ge\frac{\nu^2}2$ ist die Lösung $e^{-\nu t/2}$ mal einer Schwingung, in der Norm $|\partial_tu|^2+\mu|u|^2$ gleichmäßig in $\mu$ beschränkt. Für die übrigen $\mu$, eine kompakte Menge, ist $e^{\eta t}$ mal der Lösung gleichmäßig beschränkt, weil alles stetig von $\mu$ abhängt. Der Spektralsatz setzt das zusammen, und $\|\partial_tu\|^2+\langle\mathcal L_0u,u\rangle$ ist äquivalent zur Norm in $H^1\times L^2$.

**Mehr geht nicht.** Sei $w\neq0$ aus dem Spektralraum zu $[\Lambda_0,\Lambda_0+\delta]$.

Für $\nu^2>4\Lambda_0$ und kleines $\delta$ starte mit $u(0)=w$ und $\partial_tu(0)=\lambda_+(\mathcal L_0)w$. Dann ist $u(t)=e^{t\lambda_+(\mathcal L_0)}w$ und
$$\|u(t)\|\ge e^{t\lambda_+(\Lambda_0+\delta)}\|w\|.$$
Für $\delta\to0$ geht der Exponent gegen $-\zeta(\nu)$.

Für $\nu^2\le4\Lambda_0$ hat für jedes $\mu$ die Matrix, die $(u(0),\partial_tu(0))$ auf $(u(t),\partial_tu(t))$ abbildet, die Determinante $e^{-\nu t}$ und für $\mu\in[\Lambda_0,\Lambda_0+\delta]$ eine Norm von höchstens $C(1+t)e^{-\nu t/2}$. Keine Lösung zu $u(0)=w$ kann also schneller fallen als $\frac{c}{1+t}\,e^{-\nu t/2}$.

## (d)
Es sei
$$\zeta(\nu)=\begin{cases}\dfrac\nu2&\nu^2\le4\Lambda_0,\\[8pt]\dfrac\nu2-\sqrt{\dfrac{\nu^2}4-\Lambda_0}&\nu^2\ge4\Lambda_0.\end{cases}$$
Für welches $\nu$ ist $\zeta(\nu)$ am größten, und wie groß ist es dann?

### Tipp
Erweitere im zweiten Fall mit der Summe.

### Ergebnis
$$\nu=2\sqrt{\Lambda_0},\qquad\zeta=\sqrt{\Lambda_0}.$$

### Lösung
Im ersten Fall wächst $\zeta$. Im zweiten ist
$$\zeta(\nu)=\frac{\Lambda_0}{\frac\nu2+\sqrt{\frac{\nu^2}4-\Lambda_0}},$$
und das fällt in $\nu$. Das Maximum liegt also bei $\nu=2\sqrt{\Lambda_0}$. Mehr Dämpfung macht das Abklingen ab dort langsamer.

## (e)
Betrachte auf $H^1(\mathbb R)\times L^2(\mathbb R)$ den Operator
$$\mathcal A(u,v)=(v,\,-\mathcal L_0u-\nu v)$$
mit Definitionsbereich $H^2(\mathbb R)\times H^1(\mathbb R)$. Zeige, dass sein Spektrum einen Punkt $\lambda\neq0$ mit $\operatorname{Re}\lambda\ge-\frac\nu2$ enthält.

### Tipp
$\Lambda_0$ liegt im Spektrum von $\mathcal L_0$. Nimm dazu eine Weyl-Folge.

### Lösung
Sei $\lambda$ die Lösung von $\lambda^2+\nu\lambda+\Lambda_0=0$ mit dem größeren Realteil. Die Summe beider Lösungen ist $-\nu$, also ist $\operatorname{Re}\lambda\ge-\frac\nu2$. Wegen $\Lambda_0>0$ ist $\lambda\neq0$.

Weil $\Lambda_0$ im Spektrum von $\mathcal L_0$ liegt, gibt es $w_k\in H^2(\mathbb R)$ mit $\|w_k\|=1$ und $(\mathcal L_0-\Lambda_0)w_k\to0$ in $L^2(\mathbb R)$. Dann ist
$$\begin{aligned}
&(\mathcal A-\lambda)(w_k,\lambda w_k)\\[2pt]
&\ =\big(0,\,-(\mathcal L_0+\nu\lambda+\lambda^2)w_k\big)\\[2pt]
&\ =\big(0,\,-(\mathcal L_0-\Lambda_0)w_k\big)\to0,
\end{aligned}$$
aber $(w_k,\lambda w_k)$ geht nicht gegen $0$. Also liegt $\lambda$ im Spektrum von $\mathcal A$.
