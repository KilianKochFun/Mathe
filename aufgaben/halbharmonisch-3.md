---
titel: Poisson-Fortsetzung und Möbius-Invarianz
reihe: Halbharmonische Abbildungen
nummer: 3
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Für $u:\mathbb S^1\to\mathbb C$ mit Fourier-Koeffizienten $\hat u_k$ sei $E(u)=\sum_k|k||\hat u_k|^2$. Ist $E(u)<\infty$ und $|u|=1$ fast überall, dann ist $\deg u=\sum_kk|\hat u_k|^2\in\mathbb Z$. Für glattes $u$ ist das der übliche Abbildungsgrad.

$D\subset\mathbb C$ ist die offene Einheitskreisscheibe, und
$$U(re^{i\varphi})=\sum_{k\in\mathbb Z}\hat u_k\,r^{|k|}e^{ik\varphi}$$
ist die harmonische Fortsetzung von $u$ auf $D$, also das Poisson-Integral. Für komplexwertiges $U$ ist $|\nabla U|^2=|\partial_xU|^2+|\partial_yU|^2$.

## (a)
Zeige
$$E(u)=\frac1{2\pi}\int_D|\nabla U|^2\,dx.$$

### Tipp
Polarkoordinaten, $|\nabla U|^2=|\partial_rU|^2+\frac1{r^2}|\partial_\varphi U|^2$.

### Lösung
Die Funktionen $e^{ik\varphi}$ sind orthogonal, also
$$\begin{aligned}
&\int_D|\nabla U|^2dx\\[2pt]
&\ =\sum_k|\hat u_k|^2\,2\pi\int_0^12k^2r^{2|k|-2}\,r\,dr\\[2pt]
&\ =2\pi\sum_k|k|\,|\hat u_k|^2.
\end{aligned}$$

## (b)
Fasse $U$ als Abbildung $D\to\mathbb R^2$ auf und zeige
$$\deg u=\frac1\pi\int_D\det\nabla U\,dx.$$
Leite daraus mit $E(u)=\frac1{2\pi}\int_D|\nabla U|^2dx$ noch einmal $E(u)\ge|\deg u|$ her.

### Tipp
In Polarkoordinaten ist $\det\nabla U=\frac1r\operatorname{Im}\big(\overline{\partial_rU}\,\partial_\varphi U\big)$.

### Lösung
Wieder bleiben nur die Diagonalterme:
$$\begin{aligned}
&\int_D\det\nabla U\,dx\\[2pt]
&\ =\sum_k|\hat u_k|^2\,2\pi\int_0^1|k|k\,r^{2|k|-1}dr\\[2pt]
&\ =\pi\sum_kk\,|\hat u_k|^2.
\end{aligned}$$
Aus $2|{\det\nabla U}|\le|\nabla U|^2$ folgt die Ungleichung. Gleichheit gilt genau, wenn $U$ holomorph oder antiholomorph ist.

## (c)
Sei $\Phi(z)=c\,\frac{z+a}{1+\bar az}$ mit $|a|<1$ und $|c|=1$. Zeige
$$E(u\circ\Phi)=E(u),\quad\deg(u\circ\Phi)=\deg u.$$

Benutzen darfst du die Formeln
$$\begin{aligned}
E(u)&=\frac1{2\pi}\int_D|\nabla U|^2\,dx,\\[2pt]
\deg u&=\frac1\pi\int_D\det\nabla U\,dx.
\end{aligned}$$

### Tipp
$\Phi$ bildet $D$ biholomorph auf $D$ ab.

### Lösung
$U\circ\Phi$ ist harmonisch und hat die Randwerte $u\circ\Phi$, ist also deren Fortsetzung. Weil $\Phi$ konform ist, gilt
$$|\nabla(U\circ\Phi)|^2=|\nabla U|^2\circ\Phi\;\det\nabla\Phi,$$
und für die Determinante genauso. Die Substitution $y=\Phi(x)$ gibt beide Gleichungen.

## (d)
Sei $u:\mathbb S^1\to\mathbb S^1$ glatt mit $\deg u\neq0$. Zeige: Es gibt ein $a\in D$, sodass $u\circ\Phi$ mit $\Phi(z)=\frac{z+a}{1+\bar az}$ den Mittelwert $0$ hat.

### Tipp
Der Mittelwert von $u\circ\Phi$ ist der Wert der harmonischen Fortsetzung in $0$.

### Lösung
$U\circ\Phi$ ist die harmonische Fortsetzung von $u\circ\Phi$. Der Mittelwert von $u\circ\Phi$ ist also $U(\Phi(0))=U(a)$. Gesucht ist eine Nullstelle von $U$.

Hätte $U$ in $\overline D$ keine Nullstelle, dann wäre $\frac U{|U|}:\overline D\to\mathbb S^1$ stetig mit Randwerten $u$. Dann wäre $u$ in $\mathbb S^1$ zusammenziehbar und $\deg u=0$.
