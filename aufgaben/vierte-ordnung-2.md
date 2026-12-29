---
titel: Die Formel von Boggio
reihe: Vierte Ordnung ohne Maximumprinzip
nummer: 2
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: mittel
---
$B\subset\mathbb R^2$ ist die offene Einheitskreisscheibe mit äußerer Normale $\nu$. Für $x,y\in B$ mit $x\neq y$ sei
$$s=\frac{(1-|x|^2)(1-|y|^2)}{|x-y|^2}$$
und
$$G(x,y)=\frac{|x-y|^2}{16\pi}\big(s-\log(1+s)\big).$$
Boggio fand 1905, dass das die Green-Funktion von $\Delta^2$ auf $B$ mit den Randbedingungen $u=\partial_\nu u=0$ ist. Nachrechnen zeigt
$$|x-y|^2(1+s)=1-2x\cdot y+|x|^2|y|^2.$$

## (a)
Zeige: Es ist $G(x,y)=G(y,x)>0$. Für festes $y\in B$ sind $G(\cdot,y)$ und $\partial_\nu G(\cdot,y)$ auf $\partial B$ null.

### Tipp
Schätze $s-\log(1+s)$ durch $s^2$ ab.

### Lösung
Die Symmetrie sieht man direkt. Für $s>0$ ist
$$\begin{aligned}
0<s-\log(1+s)&=\int_0^s\frac\tau{1+\tau}\,d\tau\\[2pt]
&\le\frac{s^2}2,
\end{aligned}$$
also
$$0<G(x,y)\le\frac{(1-|x|^2)^2(1-|y|^2)^2}{32\pi\,|x-y|^2}.$$
Am Rand verschwindet das in $x$ von zweiter Ordnung.

## (b)
Zeige $\Delta_x^2G(x,y)=\delta_y$ im Distributionssinn auf $B$. Benutzen darfst du $\Delta\log|x|=2\pi\delta_0$.

### Tipp
Multipliziere $G$ aus. Berechne $\Delta(|x|^2\log|x|)$. Ist $h$ harmonisch, was ist dann $\Delta(|x-y|^2h)$?

### Lösung
Mit der Formel für $|x-y|^2(1+s)$ ist
$$\begin{aligned}
16\pi\,G(x,y)={}&(1-|x|^2)(1-|y|^2)\\[2pt]
&+2|x-y|^2\log|x-y|\\[2pt]
&-|x-y|^2\,h(x)
\end{aligned}$$
mit $h(x)=\log(1-2x\cdot y+|x|^2|y|^2)$.

Der erste Term ist in $x$ biharmonisch.

Zum zweiten: Es ist $\Delta(|x|^2\log|x|)=4\log|x|+4$, also $\Delta^2(|x|^2\log|x|)=8\pi\delta_0$. Der zweite Term gibt $16\pi\,\delta_y$.

Zum dritten: Für $y\neq0$ ist $h(x)=2\log|x-\frac y{|y|^2}|+2\log|y|$ harmonisch in $B$, für $y=0$ ist $h=0$. Für harmonisches $h$ ist
$$\Delta\big(|x-y|^2h\big)=4h+4(x-y)\cdot\nabla h$$
wieder harmonisch. Der dritte Term ist also biharmonisch.

## (c)
Benutze, dass $G$ mit $G>0$ die Green-Funktion von $\Delta^2$ auf $B$ zu den Randbedingungen $u=\partial_\nu u=0$ ist. Zeige für $u\in C^4(\overline B)$ mit diesen Randbedingungen
$$u(x)=\int_BG(x,y)\,\Delta^2u(y)\,dy.$$
Folgere: Aus $\Delta^2u\ge0$ folgt $u\ge0$, und $u>0$, wenn $\Delta^2u$ nicht null ist. Mache die Probe mit $\Delta^2u=1$ und $x=0$.

### Ergebnis
Für $\Delta^2u=1$ ist $u(x)=\frac1{64}(1-|x|^2)^2$.

### Lösung
Vier partielle Integrationen bringen $\Delta^2$ von $u$ auf $G(x,\cdot)$. Alle Randterme enthalten $u$, $\partial_\nu u$, $G$ oder $\partial_\nu G$ und fallen weg. Die Folgerung ist $G>0$.

Probe: Es ist $\Delta|x|^2=4$ und $\Delta|x|^4=16|x|^2$, also $\Delta^2(1-|x|^2)^2=64$. Mit $G(0,y)=\frac1{16\pi}(1-|y|^2+2|y|^2\log|y|)$ ist
$$\begin{aligned}
&\int_BG(0,y)\,dy\\[2pt]
&\ =\frac18\int_0^1(r-r^3+2r^3\log r)\,dr\\[2pt]
&\ =\frac18\Big(\frac14-\frac18\Big)=\frac1{64}.
\end{aligned}$$

## (d)
Zeige
$$G(x,y)\ge\frac1{128\pi}(1-|x|^2)^2(1-|y|^2)^2.$$
Folgere für $u\in C^4(\overline B)$ mit $u=\partial_\nu u=0$ auf $\partial B$ und $f=\Delta^2u\ge0$
$$\begin{aligned}
u(x)&\ge c\,(1-|x|^2)^2,\\[2pt]
c&=\frac1{128\pi}\int_Bf(y)(1-|y|^2)^2dy.
\end{aligned}$$

### Tipp
$s-\log(1+s)=\int_0^s\frac\tau{1+\tau}\,d\tau$. Benutze $|x-y|^2(1+s)=1-2x\cdot y+|x|^2|y|^2$.

### Lösung
Es ist $\int_0^s\frac\tau{1+\tau}\,d\tau\ge\frac{s^2}{2(1+s)}$, also
$$\begin{aligned}
G(x,y)&\ge\frac1{32\pi}\cdot\frac{|x-y|^4s^2}{|x-y|^2(1+s)}\\[2pt]
&=\frac{(1-|x|^2)^2(1-|y|^2)^2}{32\pi\,(1-2x\cdot y+|x|^2|y|^2)}.
\end{aligned}$$
Der Nenner enthält höchstens $(1+|x||y|)^2\le4$. Die Folgerung ist die Darstellung $u(x)=\int_BG(x,y)f(y)\,dy$.

Das ersetzt hier das Lemma von Hopf: $u$ verschwindet am Rand nirgends schneller als von zweiter Ordnung.

## (e)
Sei $H=W_0^{2,2}(B)$ mit $\langle u,v\rangle=\int_B\Delta u\,\Delta v\,dx$ und $\|u\|=\|\Delta u\|_{L^2(B)}$. Das ist ein Hilbertraum, und $C_c^\infty(B)$ liegt dicht. Zeige, dass jedes $u\in H$ stetig ist, und finde die beste Konstante in
$$|u(0)|\le C\,\|\Delta u\|_{L^2(B)}.$$

### Tipp
$G(\cdot,y)$ liegt in $H$. Was ist $\langle u,G(\cdot,y)\rangle$?

### Ergebnis
$C=\frac1{4\sqrt\pi}$.

### Lösung
Die zweiten Ableitungen von $G(\cdot,y)$ haben bei $y$ nur eine logarithmische Singularität, und am Rand sind $G(\cdot,y)$ und $\partial_\nu G(\cdot,y)$ null. Also ist $G(\cdot,y)\in H$, und für $u\in C_c^\infty(B)$ ist
$$u(y)=\langle u,G(\cdot,y)\rangle.$$
Für $u=G(\cdot,y)$ gilt das auch, durch Approximation, und gibt
$$\|G(\cdot,y)\|^2=G(y,y)=\frac{(1-|y|^2)^2}{16\pi}.$$
Nach Cauchy-Schwarz ist $\|u\|_\infty\le\frac1{4\sqrt\pi}\|\Delta u\|_{L^2}$ auf $C_c^\infty(B)$. Durch Approximation ist jedes $u\in H$ ein gleichmäßiger Grenzwert stetiger Funktionen, und beide Formeln gelten auf $H$. Gleichheit bei $y=0$ gilt für $u=G(\cdot,0)$.
