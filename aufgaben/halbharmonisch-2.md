---
titel: Wann gilt Gleichheit?
reihe: Halbharmonische Abbildungen
nummer: 2
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Für $u:\mathbb S^1\to\mathbb C$ mit Fourier-Koeffizienten $\hat u_k$ sei $E(u)=\sum_k|k||\hat u_k|^2$. $H^{1/2}(\mathbb S^1;\mathbb S^1)$ besteht aus allen $u$ mit $E(u)<\infty$ und $|u|=1$ fast überall. Dort ist $\deg u=\sum_kk|\hat u_k|^2\in\mathbb Z$, und es gilt
$$E(u)-\deg u=2\sum_{k<0}|k|\,|\hat u_k|^2.$$

$D$ ist die offene Einheitskreisscheibe in $\mathbb C$. Gesucht sind alle $u$ vom Grad $1$ mit $E(u)=1$. Die Antwort steht für halbharmonische Abbildungen bei Millot und Sire (2015), für Minimierer schon bei Mironescu und Pisante (2004).

## (a)
Zeige: $E(u)=\deg u$ gilt genau dann, wenn $\hat u_k=0$ für alle $k<0$ ist. Zeige, dass dann
$$U(z)=\sum_{k\ge0}\hat u_kz^k$$
auf $D$ holomorph ist mit $|U|\le1$, und sogar $|U|<1$, wenn $u$ nicht konstant ist.

### Tipp
$U$ ist die harmonische Fortsetzung von $u$.

### Lösung
Der erste Teil steht in der Formel aus der Einleitung. Weil keine negativen Frequenzen vorkommen, ist $U(re^{i\varphi})=\sum_k\hat u_kr^{|k|}e^{ik\varphi}$ das Poisson-Integral von $u$, also ein Mittelwert von Zahlen mit Betrag $1$. Daher ist $|U|\le1$. Wird der Betrag $1$ in $D$ angenommen, dann ist $U$ nach dem Maximumprinzip konstant.

## (b)
Sei $E(u)=\deg u=1$ und $\hat u_0=0$. Zeige $u(z)=cz$ mit $|c|=1$.

### Tipp
Vergleiche $\sum_kk|\hat u_k|^2$ mit $\sum_k|\hat u_k|^2$.

### Lösung
Nur $k\ge1$ kommt vor. Wegen $|u|=1$ ist $\sum_{k\ge1}|\hat u_k|^2=1$, und $E(u)=1$ heißt $\sum_{k\ge1}k|\hat u_k|^2=1$. Die Differenz ist
$$\sum_{k\ge2}(k-1)|\hat u_k|^2=0.$$
Es bleibt nur $k=1$.

## (c)
Sei $E(u)=\deg u=1$ und $a=\hat u_0$. Zeige $|a|<1$ und
$$u(z)=\frac{cz+a}{1+\bar a\,cz}\qquad\text{mit }|c|=1.$$

Benutzen darfst du: Für $|a|<1$ und $v=\frac{u-a}{1-\bar au}$ ist $v\in H^{1/2}(\mathbb S^1;\mathbb S^1)$ und $\deg v=\deg u$. Außerdem gilt der Fall $a=0$: Dann ist $u(z)=cz$.

### Tipp
$\frac{U-a}{1-\bar aU}$ ist holomorph.

### Lösung
Nach (a) ist $U$ holomorph mit $|U|<1$, denn $u$ ist wegen $\deg u=1$ nicht konstant. Also ist $|a|=|U(0)|<1$.

Die Funktion $V=\frac{U-a}{1-\bar aU}$ ist auf $D$ holomorph, beschränkt, hat die Randwerte $v$ und erfüllt $V(0)=0$. Damit ist $\hat v_k=0$ für alle $k\le0$, und
$$E(v)=\deg v=\deg u=1.$$
Nach dem Fall $a=0$ ist $v(z)=cz$. Auflösen nach $u$ gibt die Formel.

## (d)
Sei umgekehrt $|a|<1$, $|c|=1$ und
$$u(z)=\frac{cz+a}{1+\bar a\,cz}.$$
Bestimme die Fourier-Koeffizienten und rechne $E(u)=1$ nach.

### Tipp
Geometrische Reihe und $\sum_{k\ge1}kq^{k-1}=\frac1{(1-q)^2}$.

### Ergebnis
$\hat u_0=a$ und $\hat u_k=(1-|a|^2)(-\bar a)^{k-1}c^k$ für $k\ge1$.

### Lösung
Es ist
$$u(z)=a+\frac{(1-|a|^2)\,cz}{1+\bar a\,cz},$$
und die geometrische Reihe gibt die Koeffizienten. Mit $q=|a|^2$ ist
$$E(u)=(1-q)^2\sum_{k\ge1}k\,q^{k-1}=1.$$
Für Grad $d$ sind die Minimierer genau die Produkte von $d$ solchen Faktoren, die endlichen Blaschke-Produkte.
