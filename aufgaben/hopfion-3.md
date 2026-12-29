---
titel: Die obere Schranke
reihe: Hopfionen
nummer: 3
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: lang
---
Sei $e_3=(0,0,1)$, $\|\cdot\|$ die Norm in $L^2(\mathbb R^3)$ und $H>\frac14$ fest. Zulässig sind alle $m:\mathbb R^3\to\mathbb S^2$ mit $m-e_3\in H^2(\mathbb R^3)$, und
$$\begin{aligned}
E_H(m)=\frac12\Big(&\|\Delta m\|^2-\|\nabla m\|^2\\[2pt]
&+H\,\|m-e_3\|^2\Big).
\end{aligned}$$
Sei $I_k$ das Infimum von $E_H$ über alle zulässigen $m$ mit Hopf-Invariante $Q[m]=k$. Diese Aufgabe zeigt $I_k\le C|k|^{3/4}$. Die Idee stammt von Lin und Yang (2004). Benutzen darfst du:

- Um $I_k$ zu berechnen, reichen glatte $m$, die außerhalb einer Kugel gleich $e_3$ sind.
- Für $g:\mathbb S^2\to\mathbb S^2$ vom Grad $n$ ist $Q[g\circ m]=n^2Q[m]$.
- Sind $m$ und $m'$ außerhalb disjunkter Kugeln gleich $e_3$, dann hat die zusammengesetzte Abbildung die Hopf-Invariante $Q[m]+Q[m']$.

$C$ hängt nicht von $n$ und $k$ ab.

## (a)
Konstruiere für jedes $n\in\mathbb N$ eine glatte Abbildung $g_n:\mathbb S^2\to\mathbb S^2$ vom Grad $n$, die nahe $e_3$ konstant gleich $e_3$ ist und
$$|\nabla g_n|\le C\sqrt n,\qquad|\nabla^2g_n|\le Cn$$
erfüllt.

### Tipp
Wie viele disjunkte Scheiben vom Radius $r$ passen auf $\mathbb S^2$?

### Lösung
Außerhalb einer Umgebung von $e_3$ passen $n$ disjunkte Scheiben vom Radius $\frac c{\sqrt n}$ auf $\mathbb S^2$, denn ihre Gesamtfläche ist von der Ordnung $c^2$.

Sei $\psi:\mathbb R^2\to\mathbb S^2$ glatt mit Grad $1$ und $\psi=e_3$ außerhalb der Einheitskugel. Setze $g_n$ auf jede Scheibe als verkleinerte Kopie von $\psi$ und sonst gleich $e_3$. Jede Kopie trägt Grad $1$ bei, und jede Ableitung kostet einen Faktor $\frac{\sqrt n}c$.

## (b)
Sei $g_n:\mathbb S^2\to\mathbb S^2$ glatt vom Grad $n$ mit $g_n=e_3$ nahe $e_3$, $|\nabla g_n|\le C\sqrt n$ und $|\nabla^2g_n|\le Cn$. Sei $m$ glatt mit $Q[m]=1$ und $m=e_3$ außerhalb einer Kugel. Zeige für
$$m_n(x)=g_n\big(m(x/\sqrt n)\big),$$
dass $Q[m_n]=n^2$ und $E_H(m_n)\le Cn^{3/2}$ ist. Folgere $I_{n^2}\le C(n^2)^{3/4}$.

### Tipp
Zeige, dass alle Ableitungen von $m_n$ bis zur zweiten Ordnung beschränkt sind. Wie groß ist die Menge $\{m_n\neq e_3\}$?

### Lösung
Strecken ändert $Q$ nicht, also ist $Q[m_n]=n^2$. Mit der Kettenregel ist
$$\begin{aligned}
|\nabla m_n|&\le C\sqrt n\cdot\frac1{\sqrt n}\le C,\\[2pt]
|\nabla^2m_n|&\le Cn\cdot\frac1n+C\sqrt n\cdot\frac1n\le C.
\end{aligned}$$
Außerhalb einer Kugel vom Radius $C\sqrt n$ ist $m_n=e_3$. Diese Kugel hat Volumen $Cn^{3/2}$, und die Energiedichte ist beschränkt. Also ist $E_H(m_n)\le Cn^{3/2}=C(n^2)^{3/4}$.

## (c)
Zeige $I_{k+l}\le I_k+I_l$ für alle $k,l\in\mathbb Z$ und $I_{-k}=I_k$.

### Tipp
Für die zweite Aussage: $x\mapsto m(-x)$.

### Lösung
Nimm glatte Abbildungen mit $Q=k$ und $Q=l$, deren Energie höchstens $\varepsilon$ über $I_k$ und $I_l$ liegt und die außerhalb von Kugeln gleich $e_3$ sind. Verschiebe sie, bis die Kugeln disjunkt sind, und setze sie zusammen. Die Energien und die Hopf-Invarianten addieren sich.

Die Spiegelung $x\mapsto-x$ kehrt in $\mathbb R^3$ die Orientierung um. Sie ändert die Energie nicht und macht aus $Q$ das Negative.

## (d)
Benutze $I_{n^2}\le Cn^{3/2}$, $I_{k+l}\le I_k+I_l$ und $I_{-k}=I_k$ und zeige
$$I_k\le C|k|^{3/4}\qquad\text{für alle }k\neq0.$$

### Tipp
Liegt $k$ zwischen $n^2$ und $(n+1)^2$, wie groß ist dann der Rest $k-n^2$?

### Lösung
Es reicht $k>0$. Wähle $n\ge1$ mit $n^2\le k<(n+1)^2$. Der Rest ist höchstens $2n$, also
$$\begin{aligned}
I_k&\le I_{n^2}+(k-n^2)\,I_1\\[2pt]
&\le Cn^{3/2}+2n\,I_1\\[2pt]
&\le C'n^{3/2}\le C'k^{3/4}.
\end{aligned}$$
Zusammen mit der unteren Schranke wächst $I_k$ genau wie $|k|^{3/4}$, also langsamer als linear.
