---
titel: Das Whitehead-Integral
reihe: Hopf-Invariante
nummer: 2
studium: Master
gebiet: Geometrie und Topologie
thema: Topologie
umfang: mittel
---
Sei $\omega$ die Flächenform auf $\mathbb S^2$, also $\omega_p(v,w)=p\cdot(v\times w)$ und $\int_{\mathbb S^2}\omega=4\pi$. Benutzen darfst du: Auf $\mathbb S^3$ ist jede geschlossene $1$-Form und jede geschlossene $2$-Form exakt.

Für glattes $m:\mathbb S^3\to\mathbb S^2$ ist $m^*\omega$ geschlossen, also $m^*\omega=d\alpha$ mit einer $1$-Form $\alpha$. Die Hopf-Invariante ist nach Whitehead (1947)
$$Q[m]=\frac1{16\pi^2}\int_{\mathbb S^3}\alpha\wedge d\alpha.$$

## (a)
Zeige, dass $Q[m]$ nicht davon abhängt, welches $\alpha$ mit $d\alpha=m^*\omega$ man nimmt.

### Tipp
Die Differenz zweier solcher $\alpha$ ist geschlossen.

### Lösung
Ist $d\alpha=d\alpha'$, dann ist $\alpha'-\alpha=d\psi$ für eine Funktion $\psi$. Also ist
$$\begin{aligned}
&\alpha'\wedge d\alpha'-\alpha\wedge d\alpha\\[2pt]
&\qquad=d\psi\wedge d\alpha=d(\psi\,d\alpha),
\end{aligned}$$
und das Integral davon über $\mathbb S^3$ ist nach Stokes null.

## (b)
Zeige, dass $Q$ sich unter glatten Homotopien nicht ändert.

### Tipp
Fasse die Homotopie als Abbildung $M:[0,1]\times\mathbb S^3\to\mathbb S^2$ auf. Was ist $\omega\wedge\omega$?

### Lösung
Auch auf $[0,1]\times\mathbb S^3$ ist $M^*\omega$ exakt, $M^*\omega=d\alpha$. Die Einschränkung von $\alpha$ auf $\{t\}\times\mathbb S^3$ gehört zu $m_t=M(t,\cdot)$. Stokes gibt
$$\begin{aligned}
&16\pi^2\big(Q[m_1]-Q[m_0]\big)\\[2pt]
&\quad=\int_{[0,1]\times\mathbb S^3}d\alpha\wedge d\alpha\\[2pt]
&\quad=\int_{[0,1]\times\mathbb S^3}M^*(\omega\wedge\omega)=0,
\end{aligned}$$
denn $\omega\wedge\omega$ ist eine $4$-Form auf der zweidimensionalen $\mathbb S^2$.

## (c)
Sei $m:\mathbb S^3\to\mathbb S^2$ glatt. Zeige:

- $Q[m\circ f]=n\,Q[m]$ für $f:\mathbb S^3\to\mathbb S^3$ vom Grad $n$,
- $Q[g\circ m]=n^2\,Q[m]$ für $g:\mathbb S^2\to\mathbb S^2$ vom Grad $n$.

### Tipp
Für den zweiten Punkt: $g^*\omega$ und $n\,\omega$ haben dasselbe Integral, unterscheiden sich also um eine exakte Form.

### Lösung
**Erster Punkt.** Zu $m\circ f$ gehört $f^*\alpha$, und $\int f^*(\alpha\wedge d\alpha)=n\int\alpha\wedge d\alpha$.

**Zweiter Punkt.** Es ist $g^*\omega=n\,\omega+d\beta$ mit einer $1$-Form $\beta$ auf $\mathbb S^2$. Zu $g\circ m$ gehört also $n\,\alpha+m^*\beta$. Im Produkt mit der Ableitung davon steht $n^2\,\alpha\wedge d\alpha$ und dazu:

- $m^*\beta\wedge m^*\omega$ und $m^*\beta\wedge m^*d\beta$. Beide sind null, weil sie von $3$-Formen auf $\mathbb S^2$ kommen.
- $\alpha\wedge d(m^*\beta)$. Das ist bis auf eine exakte Form $d\alpha\wedge m^*\beta=m^*(\omega\wedge\beta)=0$.

## (d)
Sei $m:\mathbb R^3\to\mathbb S^2$ glatt und außerhalb einer Kugel konstant. Dann gibt $m$ über die stereographische Projektion eine glatte Abbildung auf $\mathbb S^3$. Setze
$$F=\begin{pmatrix}m\cdot(\partial_2m\times\partial_3m)\\m\cdot(\partial_3m\times\partial_1m)\\m\cdot(\partial_1m\times\partial_2m)\end{pmatrix}.$$
Zeige $\operatorname{div}F=0$ und
$$Q[m]=\frac1{16\pi^2}\int_{\mathbb R^3}A\cdot F\,dx,$$
wenn $\alpha=A_1dx_1+A_2dx_2+A_3dx_3$ auf $\mathbb R^3$ ist.

### Tipp
Schreibe $m^*\omega$ in den Koordinaten $dx_i\wedge dx_j$.

### Lösung
Nach Definition von $\omega$ ist
$$\begin{aligned}
m^*\omega={}&F_1\,dx_2\wedge dx_3+F_2\,dx_3\wedge dx_1\\[2pt]
&+F_3\,dx_1\wedge dx_2.
\end{aligned}$$
Diese Form ist geschlossen, und das heißt $\operatorname{div}F=0$. Außerdem ist $d\alpha=m^*\omega$ dasselbe wie $\operatorname{rot}A=F$, und
$$\alpha\wedge d\alpha=A\cdot F\;dx_1\wedge dx_2\wedge dx_3.$$
Der Punkt $\infty$ ist eine Nullmenge. In dieser Form ist $Q$ eine Helizität, wie bei Vektorfeldern in der Hydrodynamik.
