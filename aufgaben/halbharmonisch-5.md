---
titel: Bubbling und der Fluss
reihe: Halbharmonische Abbildungen
nummer: 5
studium: Forschung
gebiet: Differentialgleichungen
thema: Geometrische Flüsse
umfang: lang
---
Für $u:\mathbb S^1\to\mathbb C$ mit Fourier-Koeffizienten $\hat u_k$ sei $E(u)=\sum_k|k||\hat u_k|^2$. $H^{1/2}(\mathbb S^1;\mathbb S^1)$ besteht aus allen $u$ mit $E(u)<\infty$ und $|u|=1$ fast überall. Dort ist $\deg u=\sum_kk|\hat u_k|^2\in\mathbb Z$ und $E(u)\ge|\deg u|$.

Möbiusabbildungen sind $\phi(z)=c\,\frac{z+a}{1+\bar az}$ mit $|a|<1$, $|c|=1$. Sie haben Grad $1$ und Energie $1$, und $E(v\circ\phi)=E(v)$ für alle $v$. Benutzen darfst du den Stabilitätssatz: Es gibt eine Konstante $C$, sodass für alle $u$ mit $\deg u=1$ gilt
$$\inf_\phi E(u-\phi)\le C\,\big(E(u)-1\big).$$

## (a)
Sei $a_n\in(0,1)$ mit $a_n\to1$ und $\phi_n(z)=\frac{z-a_n}{1-a_nz}$. Zeige: $\phi_n$ konvergiert schwach in $H^{1/2}$, aber nicht stark. Was passiert mit dem Grad?

### Tipp
Punktweise Konvergenz für $z\neq1$.

### Ergebnis
$\phi_n\rightharpoonup-1$. Der Grad springt von $1$ auf $0$.

### Lösung
Für $z\neq1$ geht $\phi_n(z)\to\frac{z-1}{1-z}=-1$, und $|\phi_n|=1$. Also konvergiert $\phi_n\to-1$ in $L^2$. Weil $E(\phi_n)=1$ beschränkt ist, konvergiert $\phi_n$ auch schwach in $H^{1/2}$ gegen $-1$. Starke Konvergenz würde $E(\phi_n)\to E(-1)=0$ erzwingen.

Die ganze Energie sammelt sich im Punkt $z=1$. Das nennt man Bubbling.

## (b)
Seien $u_n\in H^{1/2}(\mathbb S^1;\mathbb S^1)$ mit $\deg u_n=1$ und $E(u_n)\to1$. Zeige: Es gibt Möbiusabbildungen $\Phi_n$, sodass eine Teilfolge von $u_n\circ\Phi_n$ stark in $H^{1/2}$ gegen eine Abbildung $cz$ plus eine Konstante konvergiert. Welche Konstante ist es?

### Tipp
Wende den Stabilitätssatz an und verschiebe die fast optimale Möbiusabbildung nach $z$.

### Ergebnis
Die Konstante ist $0$.

### Lösung
Wähle $\phi_n$ mit $E(u_n-\phi_n)\to0$ und $\Phi_n=\phi_n^{-1}$. Dann ist
$$E(u_n\circ\Phi_n-z)=E(u_n-\phi_n)\to0.$$
Die Mittelwerte von $u_n\circ\Phi_n$ sind beschränkt, also konvergiert eine Teilfolge gegen $z+b$ mit $b\in\mathbb C$. Der Grenzwert hat fast überall Betrag $1$. Aus $|z+b|=1$ für alle $z\in\mathbb S^1$ folgt $b=0$. Hier ist $c=1$, weil die Drehung schon in $\phi_n$ steckt.

Bis auf Möbiusabbildungen sind Minimalfolgen also kompakt.

## (c)
Seien $u_n,u\in H^{1/2}(\mathbb S^1;\mathbb S^1)$ mit $u_n\rightharpoonup u$ schwach in $H^{1/2}$ und $\deg u_n=d$ für alle $n$. Zeige
$$\liminf_{n\to\infty}E(u_n)\ge E(u)+|d-\deg u|.$$

### Tipp
Betrachte $E-\deg$ und $E+\deg$ getrennt.

### Lösung
Die beiden Größen
$$E(u)\mp\deg u=2\sum_{\pm k<0}|k|\,|\hat u_k|^2$$
sind Quadrate von Halbnormen, also schwach unterhalbstetig. Für das obere Vorzeichen heißt das
$$\liminf E(u_n)-d\ge E(u)-\deg u,$$
für das untere
$$\liminf E(u_n)+d\ge E(u)+\deg u.$$
Zusammen ist das die Behauptung. Jede Einheit Grad, die verloren geht, kostet also mindestens Energie $1$.

## (d)
Der halbharmonische Wärmefluss ist der $L^2$-Gradientenfluss von $E$ unter der Nebenbedingung $|u|=1$. Sei $u(t)$ für $t\in[0,T)$ eine glatte Lösung mit $\deg u(0)=1$. Benutzen darfst du: $E(u(t))$ fällt in $t$. Zeige:

- Für alle $t<T$ ist $\inf_\phi E(u(t)-\phi)\le C(E(u(0))-1)$.
- Ist $E(u(0))<3$ und $u(t_n)\rightharpoonup u$ schwach in $H^{1/2}$ für eine Folge $t_n\to T$, dann ist $\deg u\in\{0,1\}$.

### Tipp
Der Grad ist stetig in $t$. Für den zweiten Punkt: $\liminf E(u_n)\ge E(u)+|\deg u_n-\deg u|$.

### Lösung
Der Grad ist stetig in $t$ und ganzzahlig, also immer $1$. Der erste Punkt ist der Stabilitätssatz mit $E(u(t))\le E(u(0))$.

Für den zweiten ist
$$\begin{aligned}
3>E(u(0))&\ge\liminf E(u(t_n))\\[2pt]
&\ge E(u)+|1-\deg u|\\[2pt]
&\ge|\deg u|+|1-\deg u|.
\end{aligned}$$
Die rechte Seite ist $1$ für $\deg u\in\{0,1\}$ und sonst mindestens $3$.

**Was offen ist.** Ob der Fluss in endlicher Zeit überhaupt singulär werden kann, ist nicht bekannt. Sire, Wei und Zheng vermuten, dass das nur für $T=\infty$ passiert. Für Grad $2$ ist der Stabilitätssatz in dieser Form falsch ([Deng, Sun, Wei](https://arxiv.org/abs/2107.08521), Theorem 1.4).
