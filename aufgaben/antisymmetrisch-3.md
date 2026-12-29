---
titel: Die beste Drehung
reihe: Antisymmetrische Potentiale
nummer: 3
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
$B\subset\mathbb R^2$ ist die offene Einheitskreisscheibe, und $\Omega_{ij}=-\Omega_{ji}\in L^2(B;\mathbb R^2)$ für $1\le i,j\le N$. Gesucht ist eine punktweise Drehung, nach der $\Omega$ divergenzfrei ist. Eine solche Drehung heißt Eichtransformation, das Ergebnis Coulomb-Eichung.

$W^{1,2}(B;SO(N))$ besteht aus allen $Q\in W^{1,2}(B;\mathbb R^{N\times N})$ mit $Q(x)\in SO(N)$ für fast alle $x$. Für solche $Q$ sei
$$\Omega^Q=Q^T\nabla Q+Q^T\Omega\,Q.$$
Das ist wieder eine Matrix mit Einträgen in $\mathbb R^2$, etwa $(\Omega\,Q)_{ij}=\sum_k\Omega_{ik}Q_{kj}$. Für solche Matrizen ist $|A|^2=\sum_{i,j}|A_{ij}|^2$, und $\|\cdot\|$ ist die Norm in $L^2(B)$. $so(N)$ sind die antisymmetrischen Matrizen in $\mathbb R^{N\times N}$. Die Aufgabe folgt Abschnitt 2 von [arXiv:0906.1972](https://arxiv.org/abs/0906.1972). Dort hat $\Omega$ das andere Vorzeichen.

## (a)
Sei $Q\in W^{1,2}(B;SO(N))$. Zeige, dass $\Omega^Q=Q^T\nabla Q+Q^T\Omega\,Q$ antisymmetrisch ist. Sei außerdem $u\in W^{1,2}(B;\mathbb R^N)$ mit $-\Delta u=\Omega\cdot\nabla u$. Zeige
$$-\operatorname{div}(Q^T\nabla u)=\Omega^Q\cdot Q^T\nabla u.$$

### Tipp
Leite $Q^TQ=I$ ab.

### Lösung
Aus $Q^TQ=I$ folgt $(\nabla Q^T)Q=-Q^T\nabla Q$. Also ist $Q^T\nabla Q$ antisymmetrisch, und $Q^T\Omega\,Q$ ist es, weil $\Omega$ es ist. Die Produktregel gibt
$$\begin{aligned}
-\operatorname{div}(Q^T\nabla u)={}&-\nabla Q^T\cdot\nabla u-Q^T\Delta u\\[2pt]
={}&-(\nabla Q^T)Q\cdot Q^T\nabla u\\[2pt]
&+Q^T\Omega\,Q\cdot Q^T\nabla u\\[2pt]
={}&\Omega^Q\cdot Q^T\nabla u.
\end{aligned}$$
Schwach formuliert heißt das: Man testet $-\Delta u=\Omega\cdot\nabla u$ mit $Q\varphi$ für $\varphi\in C_c^\infty(B;\mathbb R^N)$. Das ist erlaubt, weil $Q\varphi$ in $W_0^{1,2}\cap L^\infty$ liegt.

## (b)
Seien $P,Q\in W^{1,2}(B;SO(N))$ und $\Omega^Q=Q^T\nabla Q+Q^T\Omega\,Q$. Zeige
$$\Omega^{PQ}=Q^T\nabla Q+Q^T\,\Omega^P\,Q.$$

### Lösung
Es ist $\nabla(PQ)=(\nabla P)Q+P\nabla Q$, also
$$\begin{aligned}
(PQ)^T\nabla(PQ)={}&Q^TP^T(\nabla P)Q\\[2pt]
&+Q^T\nabla Q.
\end{aligned}$$
Dazu kommt $(PQ)^T\Omega\,PQ=Q^T(P^T\Omega P)Q$.

In Worten: Erst mit $P$ und dann mit $Q$ zu drehen ist dasselbe, wie einmal mit $PQ$ zu drehen.

## (c)
Sei
$$E(Q)=\int_B|Q^T\nabla Q+Q^T\Omega\,Q|^2dx.$$
Zeige, dass $E$ auf $W^{1,2}(B;SO(N))$ ein Minimum annimmt, und dass jeder Minimierer $P$
$$\|\Omega^P\|\le\|\Omega\|,\qquad\|\nabla P\|\le2\|\Omega\|$$
erfüllt.

### Tipp
$|Q^TA|=|A|$ für $Q\in SO(N)$. Wie sieht $E$ dann aus?

### Lösung
Eine Drehung ändert die Norm nicht, also ist
$$E(Q)=\int_B|\nabla Q+\Omega\,Q|^2dx.$$
Das ist konvex in $Q$. Mit $|\Omega\,Q|=|\Omega|$ folgt $\|\nabla Q\|\le E(Q)^{1/2}+\|\Omega\|$.

Sei $Q_k$ eine Minimalfolge. Wegen $\inf E\le E(I)=\|\Omega\|^2$ ist $Q_k$ in $W^{1,2}$ beschränkt. Eine Teilfolge konvergiert schwach in $W^{1,2}$ und fast überall gegen ein $P$. Weil $SO(N)$ abgeschlossen ist, liegt $P$ wieder in $W^{1,2}(B;SO(N))$. Mit dominierter Konvergenz geht $\Omega\,Q_k\to\Omega P$ in $L^2$, also $\nabla Q_k+\Omega\,Q_k\rightharpoonup\nabla P+\Omega P$ schwach in $L^2$. Die Norm ist schwach unterhalbstetig, daher ist $E(P)=\inf E$.

Die Schranken folgen aus $E(P)\le E(I)=\|\Omega\|^2$ und $\|\nabla P\|\le E(P)^{1/2}+\|\Omega\|$.

Im Paper wird statt der Konvexität starke Konvergenz der Minimalfolge gezeigt.

## (d)
Sei $P$ ein Minimierer von $E(Q)=\int_B|\Omega^Q|^2dx$ auf $W^{1,2}(B;SO(N))$. Zeige $\operatorname{div}\Omega^P=0$ im Distributionssinn. Benutzen darfst du, dass $\Omega^P$ antisymmetrisch ist und
$$\Omega^{PQ}=Q^T\nabla Q+Q^T\,\Omega^P\,Q.$$

### Tipp
Variiere mit $Q=e^{\varepsilon\varphi\alpha}$ für $\varphi\in C^\infty(\overline B)$ und eine feste Matrix $\alpha\in so(N)$.

### Lösung
Sei $\langle A,A'\rangle=\sum_{i,j}A_{ij}A'_{ij}$ und $Q=e^{\varepsilon\varphi\alpha}$. Dann ist $Q\in SO(N)$ und $Q^T\nabla Q=\varepsilon\nabla\varphi\,\alpha$. Weil $\alpha$ mit $Q$ vertauscht, ist $\langle\alpha,Q^T\Omega^PQ\rangle=\langle\alpha,\Omega^P\rangle$. Also ist exakt
$$\begin{aligned}
E(PQ)={}&E(P)\\[2pt]
&+2\varepsilon\int_B\nabla\varphi\cdot\langle\alpha,\Omega^P\rangle\,dx\\[2pt]
&+\varepsilon^2|\alpha|^2\int_B|\nabla\varphi|^2dx.
\end{aligned}$$
Im Minimum verschwindet der lineare Term. Für die Matrix $\alpha$ mit $\alpha_{ij}=1$, $\alpha_{ji}=-1$ und sonst Nullen ist $\langle\alpha,\Omega^P\rangle=2\,\Omega^P_{ij}$, also
$$\int_B\nabla\varphi\cdot\Omega^P_{ij}\,dx=0$$
für alle $\varphi\in C^\infty(\overline B)$.

Kleinheit von $\Omega$ wird nirgends gebraucht. Das ist der Vorteil gegenüber der Konstruktion von $P$ mit dem Satz über implizite Funktionen.

## (e)
Sei $N=2$ und $\Omega=\omega J$ mit $\omega\in L^2(B;\mathbb R^2)$ und $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$. Benutzen darfst du, dass jedes $Q\in W^{1,2}(B;SO(2))$ die Form $Q=e^{\theta J}$ mit $\theta\in W^{1,2}(B)$ hat. Bestimme $\Omega^P$ für den Minimierer $P$ von $E(Q)=\int_B|Q^T\nabla Q+Q^T\Omega\,Q|^2dx$.

### Tipp
$SO(2)$ ist kommutativ.

### Ergebnis
$\Omega^P=\omega_0J$. Dabei ist $\omega_0$ die Orthogonalprojektion von $\omega$ in $L^2(B;\mathbb R^2)$ auf das orthogonale Komplement der Gradienten $\{\nabla\theta:\theta\in W^{1,2}(B)\}$.

### Lösung
Für $Q=e^{\theta J}$ ist $Q^T\nabla Q=\nabla\theta\,J$, und $Q^TJQ=J$. Also ist
$$\begin{aligned}
\Omega^Q&=(\omega+\nabla\theta)J,\\[2pt]
E(Q)&=2\int_B|\omega+\nabla\theta|^2dx.
\end{aligned}$$
Die Gradienten bilden nach der Poincaré-Ungleichung einen abgeschlossenen Unterraum. Das Minimum liegt also dort, wo $-\nabla\theta$ die Projektion von $\omega$ auf diesen Unterraum ist, und übrig bleibt $\omega_0$. Das ist die Hodge-Zerlegung von $\omega$.

Für $N\ge3$ ist $SO(N)$ nicht mehr kommutativ, und die Minimierung von $E$ ersetzt die lineare Projektion. Für $N=1$ ist $SO(1)=\{1\}$, es gibt also nichts zu drehen. Das passt zum Gegenbeispiel aus Aufgabe 1.
