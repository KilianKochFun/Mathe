---
titel: Die untere Schranke
reihe: Hopfionen
nummer: 2
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Sei $e_3=(0,0,1)$ und $\|\cdot\|$ die Norm in $L^2(\mathbb R^3)$. Zulässig sind alle $m:\mathbb R^3\to\mathbb S^2$ mit $m-e_3\in H^2(\mathbb R^3)$, und für $H>\frac14$ ist
$$\begin{aligned}
E_H(m)=\frac12\Big(&\|\Delta m\|^2-\|\nabla m\|^2\\[2pt]
&+H\,\|m-e_3\|^2\Big).
\end{aligned}$$
$Q[m]\in\mathbb Z$ ist die Hopf-Invariante, und $F$ ist das Vektorfeld mit den Komponenten $m\cdot(\partial_im\times\partial_jm)$. Benutzen darfst du aus der Reihe Hopf-Invariante
$$\begin{aligned}
&|F|\le\frac12|\nabla m|^2,\\[2pt]
&|Q[m]|\le C\,\|F\|_{L^1}^{2/3}\,\|F\|_{L^2}^{4/3}.
\end{aligned}$$
$C$ und $c$ sind positive Konstanten, die nicht von $m$ und $H$ abhängen.

## (a)
Zeige
$$\begin{aligned}
\|\nabla m\|^2&\le\|m-e_3\|\,\|\Delta m\|,\\[2pt]
|F|&\le\frac12|\Delta m|.
\end{aligned}$$

### Tipp
Leite $|m|^2=1$ zweimal ab.

### Lösung
Die erste Ungleichung ist partielle Integration, $\|\nabla m\|^2=-\langle m-e_3,\Delta m\rangle$, und Cauchy–Schwarz.

Aus $|m|^2=1$ folgt $m\cdot\Delta m=-|\nabla m|^2$, also $|\nabla m|^2\le|\Delta m|$. Mit $|F|\le\frac12|\nabla m|^2$ ist das die zweite.

## (b)
Zeige
$$|Q[m]|^{3/4}\le C\,\|m-e_3\|^{\frac12}\,\|\Delta m\|^{\frac32}.$$
Benutzen darfst du $\|\nabla m\|^2\le\|m-e_3\|\|\Delta m\|$ und $|F|\le\frac12|\Delta m|$.

### Tipp
Schätze $\|F\|_{L^1}$ mit $\nabla m$ ab und $\|F\|_{L^2}$ mit $\Delta m$.

### Lösung
Es ist $\|F\|_{L^1}\le\frac12\|\nabla m\|^2$ und $\|F\|_{L^2}\le\frac12\|\Delta m\|$, also
$$|Q[m]|\le C\big(\|\nabla m\|\,\|\Delta m\|\big)^{4/3}.$$
Hoch $\frac34$ und mit $\|\nabla m\|\le\|m-e_3\|^{1/2}\|\Delta m\|^{1/2}$ folgt die Behauptung.

Die rechte Seite ist skalierungsinvariant, wie es sein muss, weil $Q$ es auch ist.

## (c)
Sei $H\ge1$. Zeige
$$E_H(m)\ge c\,H^{\frac14}\,|Q[m]|^{\frac34}.$$
Benutzen darfst du
$$\begin{aligned}
&\|\nabla m\|^2\le\|m-e_3\|\,\|\Delta m\|,\\[2pt]
&|Q[m]|^{3/4}\le C\,\|m-e_3\|^{\frac12}\,\|\Delta m\|^{\frac32}.
\end{aligned}$$

### Tipp
Gewichtete Ungleichung zwischen arithmetischem und geometrischem Mittel, $\frac34a+\frac14b\ge a^{3/4}b^{1/4}$.

### Lösung
Mit $x=\|\Delta m\|$ und $y=\|m-e_3\|$ ist wegen $xy\le\frac12x^2+\frac12y^2$ und $H\ge1$
$$\begin{aligned}
E_H(m)&\ge\frac12\big(x^2-xy+Hy^2\big)\\[2pt]
&\ge\frac14\big(x^2+Hy^2\big)\\[2pt]
&\ge\frac14H^{\frac14}\,x^{\frac32}y^{\frac12}.
\end{aligned}$$
Für festes $H\in(\frac14,1)$ geht es genauso, nur mit einer Konstante, die von $H$ abhängt. Eine explizite Konstante hat Harland (2014).

## (d)
Sei $I_1(H)$ das Infimum von $E_H$ über alle zulässigen $m$ mit $Q[m]=1$. Zeige, dass es $0<c\le C$ gibt, sodass für alle $H\ge1$ gilt
$$c\,H^{\frac14}\le I_1(H)\le C\,H^{\frac14}.$$
Benutzen darfst du $E_H(m)\ge cH^{\frac14}|Q[m]|^{\frac34}$ und für $m_\lambda(x)=m(\lambda x)$
$$\begin{aligned}
&\inf_{\lambda>0}E_H(m_\lambda)\\[2pt]
&\quad\le\frac23(3H)^{\frac14}\,\|m-e_3\|^{\frac12}\,\|\Delta m\|^{\frac32}.
\end{aligned}$$

### Tipp
Für die obere Schranke reicht ein festes $m$.

### Lösung
Die untere Schranke ist die Ungleichung mit $Q=1$. Für die obere nimm irgendein zulässiges $m$ mit $Q[m]=1$, zum Beispiel eine geglättete Hopf-Abbildung. Alle $m_\lambda$ haben auch $Q=1$, und rechts steht eine feste Zahl mal $H^{1/4}$.

Bacho und Melcher zeigen mehr: Minimierer konzentrieren sich für $H\to\infty$ auf der Länge $H^{-1/4}$ und konvergieren nach Reskalierung (Theorem 2).
