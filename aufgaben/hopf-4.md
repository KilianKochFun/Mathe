---
titel: Q zählt Verschlingungen
reihe: Hopf-Invariante
nummer: 4
studium: Master
gebiet: Geometrie und Topologie
thema: Topologie
umfang: lang
---
Sei $m:\mathbb S^3\to\mathbb S^2$ glatt und $\omega$ die Flächenform auf $\mathbb S^2$ mit $\int_{\mathbb S^2}\omega=4\pi$. Für eine $1$-Form $\alpha$ mit $d\alpha=m^*\omega$ ist
$$Q[m]=\frac1{16\pi^2}\int_{\mathbb S^3}\alpha\wedge d\alpha.$$

Seien $p\neq q$ reguläre Werte von $m$. Dann sind $K_p=m^{-1}(p)$ und $K_q=m^{-1}(q)$ disjunkte Vereinigungen geschlossener Kurven, orientiert durch $m$ und die Orientierungen von $\mathbb S^3$ und $\mathbb S^2$. Diese Aufgabe zeigt, dass $Q[m]$ die Verschlingungszahl von $K_p$ und $K_q$ ist. So hat Hopf die Zahl 1931 eingeführt.

## (a)
Seien $\omega_1,\omega_2$ zwei $2$-Formen auf $\mathbb S^2$ mit Integral $4\pi$ und $d\alpha_1=m^*\omega_1$. Zeige
$$Q[m]=\frac1{16\pi^2}\int_{\mathbb S^3}\alpha_1\wedge m^*\omega_2.$$

### Tipp
$\omega_i=\omega+d\beta_i$ mit $1$-Formen $\beta_i$ auf $\mathbb S^2$. Jede $3$-Form auf $\mathbb S^2$ ist null.

### Lösung
Welches $\alpha_1$ man nimmt, ist egal, denn $\int d\psi\wedge m^*\omega_2=\int d(\psi\,m^*\omega_2)=0$. Wähle $\alpha_1=\alpha+m^*\beta_1$. Dann ist
$$\begin{aligned}
\alpha_1\wedge m^*\omega_2={}&\alpha\wedge d\alpha+\alpha\wedge d(m^*\beta_2)\\[2pt]
&+m^*(\beta_1\wedge\omega_2).
\end{aligned}$$
Der letzte Term ist null. Der mittlere ist bis auf eine exakte Form $d\alpha\wedge m^*\beta_2=m^*(\omega\wedge\beta_2)=0$.

## (b)
Sei $\omega_1$ eine $2$-Form mit Integral $4\pi$, die nahe $q$ verschwindet, und $d\alpha_1=m^*\omega_1$. Zeige
$$Q[m]=\frac1{4\pi}\int_{K_q}\alpha_1.$$

Benutzen darfst du $Q[m]=\frac1{16\pi^2}\int\alpha_1\wedge m^*\omega_2$ für jede $2$-Form $\omega_2$ mit Integral $4\pi$.

### Tipp
Nimm $\omega_2$ mit Träger in einer kleinen Scheibe um $q$. Darüber sieht $\mathbb S^3$ aus wie $K_q$ mal Scheibe.

### Lösung
Sei $B$ eine kleine Scheibe um $q$, auf der $\omega_1=0$ ist, und $\omega_2$ mit Träger in $B$. Weil $q$ regulär ist, ist $m^{-1}(B)\cong K_q\times B$, und Fubini gibt
$$\int_{\mathbb S^3}\alpha_1\wedge m^*\omega_2=\int_{y\in B}\Big(\int_{m^{-1}(y)}\alpha_1\Big)\,\omega_2.$$
Über $B$ ist $d\alpha_1=m^*\omega_1=0$. Nach Stokes ist das innere Integral also für alle $y\in B$ gleich, und es bleibt
$$\int_{\mathbb S^3}\alpha_1\wedge m^*\omega_2=4\pi\int_{K_q}\alpha_1.$$

## (c)
Sei $S\subset\mathbb S^3$ eine orientierte Fläche mit Rand $K_q$, die $K_p$ transversal schneidet. Zeige, dass $Q[m]$ die Anzahl der Schnittpunkte von $S$ mit $K_p$ ist, mit Vorzeichen gezählt.

Benutzen darfst du $Q[m]=\frac1{4\pi}\int_{K_q}\alpha_1$ für jedes $\alpha_1$ mit $d\alpha_1=m^*\omega_1$, wenn $\omega_1$ Integral $4\pi$ hat und nahe $q$ verschwindet.

### Tipp
Stokes auf $S$, und dann $\omega_1$ um $p$ konzentrieren.

### Lösung
Nach Stokes ist
$$Q[m]=\frac1{4\pi}\int_{K_q}\alpha_1=\frac1{4\pi}\int_Sm^*\omega_1.$$
Nimm $\omega_1$ mit Träger in einer kleinen Scheibe um $p$. Die Punkte von $S\cap K_p$ sind die Urbilder von $p$ unter $m|_S$. Weil der Schnitt transversal ist, ist $m|_S$ nahe jedem davon ein lokaler Diffeomorphismus. Jeder Schnittpunkt trägt also $\pm4\pi$ zum Integral bei.

Die Zahl auf der rechten Seite ist genau die Verschlingungszahl von $K_p$ und $K_q$. Damit ist $Q[m]$ auch ohne Rechnung eine ganze Zahl.

## (d)
Bestimme damit $|Q[h]|$ für die Hopf-Abbildung $h(z,w)=(2z\bar w,|z|^2-|w|^2)$. Nach stereographischer Projektion auf $\mathbb R^3\cup\{\infty\}$ ist die Faser über $(0,0,1)$ der Einheitskreis in der $x_1x_2$-Ebene und die Faser über $(0,0,-1)$ die $x_3$-Achse mit $\infty$.

### Ergebnis
$$|Q[h]|=1.$$

### Lösung
Nimm als $S$ die Einheitskreisscheibe in der $x_1x_2$-Ebene. Ihr Rand ist die erste Faser, und die $x_3$-Achse schneidet sie genau einmal und senkrecht. Das passt zum Whitehead-Integral, das $Q[h]=1$ gibt.
