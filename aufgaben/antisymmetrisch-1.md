---
titel: Warum antisymmetrisch?
reihe: Antisymmetrische Potentiale
nummer: 1
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: kurz
---
Diese Reihe handelt von elliptischen Systemen, deren rechte Seite nur in $L^1$ liegt. Rivière zeigte 2007: Ist das Potential $\Omega$ unten antisymmetrisch, dann sind Lösungen in Dimension $2$ trotzdem stetig. Aufgabe 3 und 4 folgen dem kurzen Beweis von Schikorra ([arXiv:0906.1972](https://arxiv.org/abs/0906.1972)). Aufgabe 5 zeigt, dass Antisymmetrie beim $n$-Laplace-Operator nicht mehr reicht (Martino und Schikorra 2026, [arXiv:2608.23105](https://arxiv.org/abs/2608.23105)).

$B\subset\mathbb R^2$ ist die offene Einheitskreisscheibe. Gegeben sind $u\in W^{1,2}(B;\mathbb R^N)$ und $\Omega_{ij}\in L^2(B;\mathbb R^2)$ für $1\le i,j\le N$ mit
$$-\Delta u_i=\sum_{j=1}^N\Omega_{ij}\cdot\nabla u_j,\qquad1\le i\le N,$$
im Distributionssinn, kurz $-\Delta u=\Omega\cdot\nabla u$. Antisymmetrisch heißt $\Omega_{ij}=-\Omega_{ji}$. Weiter ist $|\Omega|^2=\sum_{i,j}|\Omega_{ij}|^2$ und $|\nabla u|^2=\sum_i|\nabla u_i|^2$.

## (a)
Sei $u:B\to\mathbb R^N$ glatt mit $|u|=1$ und
$$-\Delta u=|\nabla u|^2u.$$
Solche $u$ heißen harmonische Abbildungen in die Sphäre. Zeige $-\Delta u=\Omega\cdot\nabla u$ mit
$$\Omega_{ij}=u_i\nabla u_j-u_j\nabla u_i$$
und $|\Omega|^2=2|\nabla u|^2$.

### Tipp
Was folgt aus $|u|^2=1$ durch Ableiten?

### Lösung
Aus $|u|^2=1$ folgt $\sum_ju_j\nabla u_j=0$. Also ist
$$\begin{aligned}
\sum_j\Omega_{ij}\cdot\nabla u_j={}&u_i|\nabla u|^2\\[2pt]
&-\nabla u_i\cdot\sum_ju_j\nabla u_j\\[2pt]
={}&u_i|\nabla u|^2.
\end{aligned}$$
Genauso fällt beim Ausmultiplizieren von $|\Omega|^2$ der gemischte Term weg, und es bleibt $2|u|^2|\nabla u|^2=2|\nabla u|^2$.

Man kann hier auch $\Omega_{ij}=u_i\nabla u_j$ nehmen. Dann stimmt die Gleichung auch, aber die Antisymmetrie ist verloren.

## (b)
Sei $-\Delta u=\Omega\cdot\nabla u$ in $B$ und $0<r<1$. Setze $u_r(x)=u(rx)$ und $\Omega_r(x)=r\,\Omega(rx)$. Zeige $-\Delta u_r=\Omega_r\cdot\nabla u_r$ in $B$ und
$$\int_B|\Omega_r|^2dx=\int_{B_r(0)}|\Omega|^2dx.$$
Was würde sich ändern, wenn $\Omega\in L^p$ mit $p>2$ wäre?

### Ergebnis
Für $p>2$ ist $\|\Omega_r\|_{L^p(B)}\le r^{1-\frac2p}\|\Omega\|_{L^p(B)}$.

### Lösung
Es ist $\nabla u_r(x)=r(\nabla u)(rx)$ und $\Delta u_r(x)=r^2(\Delta u)(rx)$. Einsetzen gibt die Gleichung. Die Substitution $y=rx$ mit $dy=r^2dx$ gibt
$$\int_B|\Omega_r|^pdx=r^{p-2}\int_{B_r(0)}|\Omega|^pdy.$$
Für $p=2$ ist das die Behauptung. Für $p>2$ wird das Potential beim Hineinzoomen mit einer festen Potenz von $r$ klein, die Gleichung sieht also immer mehr wie $\Delta u=0$ aus. Für $p=2$ wird es auch klein, aber ohne Rate. Deshalb heißt $L^2$ hier kritisch.

## (c)
Ohne Antisymmetrie ist der Satz falsch, schon für $N=1$. Sei
$$u(x)=\log\log\frac e{|x|},\qquad x\in B\setminus\{0\}.$$
Zeige $u\in W^{1,2}(B)$ und
$$-\Delta u=|\nabla u|^2\quad\text{in }B\setminus\{0\}.$$

### Tipp
Rechne mit $t=\log\frac e{|x|}$, dann ist $u=\log t$. Für radiale Funktionen ist $\Delta u=\frac1r(ru')'$.

### Lösung
Mit $r=|x|$ und $t=\log\frac er$ ist $t'=-\frac1r$, also $u'=-\frac1{rt}$. Damit ist
$$\begin{aligned}
\Delta u&=\frac1r\Big(-\frac1t\Big)'=\frac1r\cdot\frac{t'}{t^2}\\[2pt]
&=-\frac1{r^2t^2}=-|\nabla u|^2.
\end{aligned}$$
Das Integral ist endlich:
$$\begin{aligned}
\int_B|\nabla u|^2dx&=2\pi\int_0^1\frac{dr}{r\,t^2}\\[2pt]
&=2\pi\int_1^\infty\frac{dt}{t^2}=2\pi.
\end{aligned}$$
Auch $u\in L^2(B)$, weil $u$ langsamer als jede negative Potenz von $|x|$ wächst. Der Punkt $0$ hat in $\mathbb R^2$ Kapazität null, also ist der klassische Gradient auch der schwache.

## (d)
Sei $u(x)=\log\log\frac e{|x|}$. In $B\setminus\{0\}$ ist $-\Delta u=|\nabla u|^2$ mit $|\nabla u|=\frac1{|x|\log(e/|x|)}\in L^2(B)$. Zeige, dass die Gleichung auf ganz $B$ gilt:
$$\int_B\nabla u\cdot\nabla\varphi\,dx=\int_B|\nabla u|^2\varphi\,dx$$
für alle $\varphi\in C_c^\infty(B)$. Welches $\Omega$ gehört dazu?

### Tipp
Integriere partiell auf $B\setminus B_\varepsilon(0)$.

### Ergebnis
$\Omega=\nabla u\in L^2(B;\mathbb R^2)$, und $u$ ist unbeschränkt.

### Lösung
Auf $B\setminus B_\varepsilon(0)$ bleibt nur ein Randterm übrig, und der ist klein:
$$\Big|\int_{\partial B_\varepsilon}\varphi\,\partial_\nu u\Big|\le\frac{2\pi\varepsilon\,\|\varphi\|_\infty}{\varepsilon\log(e/\varepsilon)}\to0.$$
Die beiden anderen Integrale konvergieren, weil $\nabla u\in L^2(B)$ ist.

Also löst $u$ das System mit $N=1$ und $\Omega=\nabla u\in L^2$. Antisymmetrisch wäre für $N=1$ nur $\Omega=0$.

## (e)
Sei wieder $u:B\to\mathbb R^N$ glatt mit $|u|=1$ und $-\Delta u=|\nabla u|^2u$. Zeige
$$\operatorname{div}\big(u_i\nabla u_j-u_j\nabla u_i\big)=0.$$

### Lösung
Die Terme $\nabla u_i\cdot\nabla u_j$ heben sich weg, also ist die Divergenz
$$\begin{aligned}
&u_i\Delta u_j-u_j\Delta u_i\\[2pt]
&\ =-|\nabla u|^2(u_iu_j-u_ju_i)=0.
\end{aligned}$$

Das ist der entscheidende Zusatz bei der Sphäre: $\Omega$ ist nicht nur antisymmetrisch, sondern auch divergenzfrei. Aufgabe 2 zeigt, was das bringt, und Aufgabe 3, wie man es bei jedem antisymmetrischen $\Omega$ durch eine Drehung erreicht.
