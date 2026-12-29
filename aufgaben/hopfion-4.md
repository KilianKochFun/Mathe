---
titel: Wann zerfällt eine Minimalfolge?
reihe: Hopfionen
nummer: 4
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Sei $e_3=(0,0,1)$ und $H>\frac14$ fest. Zulässig sind alle $m:\mathbb R^3\to\mathbb S^2$ mit $m-e_3\in H^2(\mathbb R^3)$. Mit der Norm in $L^2(\mathbb R^3)$ ist
$$\begin{aligned}
E_H(m)=\frac12\Big(&\|\Delta m\|^2-\|\nabla m\|^2\\[2pt]
&+H\,\|m-e_3\|^2\Big),
\end{aligned}$$
und $I_k$ ist das Infimum von $E_H$ über alle zulässigen $m$ mit Hopf-Invariante $Q[m]=k$. Benutzen darfst du mit Konstanten $c,C>0$:

- $E_H(m)\ge c\,\|m-e_3\|_{H^2}^2$ und $E_H(m)\ge c\,|Q[m]|^{3/4}$.
- $I_k\le C|k|^{3/4}$ und $I_{k+l}\le I_k+I_l$.
- **Der Existenzsatz** (Bacho und Melcher, Proposition 1): Ist $I_k<I_l+I_{k-l}$ für alle $l\in\mathbb Z\setminus\{0,k\}$, dann gibt es einen Minimierer zu $I_k$.

Der Existenzsatz beruht auf dem Konzentrations-Kompaktheits-Prinzip von Lions (1984).

## (a)
Sei $I_k=I_l+I_{k-l}$ für ein $l\in\mathbb Z\setminus\{0,k\}$. Konstruiere eine Minimalfolge für $I_k$, die auch nach Verschiebungen keine stark in $H^2$ konvergente Teilfolge hat.

Benutzen darfst du: Für $I_l$ und $I_{k-l}$ gibt es Minimalfolgen aus glatten Abbildungen, die jeweils außerhalb einer Kugel gleich $e_3$ sind.

### Tipp
Setze zwei Abbildungen in wachsendem Abstand zusammen.

### Lösung
Setze das $n$-te Glied der beiden Minimalfolgen so zusammen, dass die Kugeln Abstand mindestens $n$ haben. Das Ergebnis $m_n$ hat $Q=k$, und die Energie geht gegen $I_l+I_{k-l}=I_k$.

Angenommen, $m_n(\cdot+y_n)$ konvergiert für eine Teilfolge stark. Dann liegt bis auf einen beliebig kleinen Rest die ganze $H^2$-Norm von $m_n-e_3$ in einer Kugel mit festem Radius $R$ um $y_n$. Für $n>2R$ trifft diese Kugel nur eines der beiden Stücke. Das andere hätte also beliebig kleine $H^2$-Norm und damit beliebig kleine Energie. Aber beide Stücke haben $Q\neq0$ und damit Energie mindestens $c$.

## (b)
Zeige: Es gibt ein $k_0\neq0$ mit $I_{k_0}\le I_k$ für alle $k\neq0$, und zu $I_{k_0}$ gibt es einen Minimierer.

### Tipp
$c|k|^{3/4}\le I_k$ geht gegen unendlich. Danach der Existenzsatz.

### Lösung
Wegen $I_k\ge c|k|^{3/4}$ ist $I_k>I_1$ für große $|k|$. Das Minimum läuft also nur über endlich viele $k$ und wird bei einem $k_0$ angenommen. Es ist $I_{k_0}\ge c>0$. Für $l\neq0,k_0$ sind $l$ und $k_0-l$ nicht null, also
$$I_{k_0}<2I_{k_0}\le I_l+I_{k_0-l}.$$
Der Existenzsatz gibt den Minimierer.

## (c)
Zum Verständnis zwei erfundene Folgen: Für welche $k\neq0$ ist $I_k<I_l+I_{k-l}$ für alle $l\in\mathbb Z\setminus\{0,k\}$ erfüllt, wenn

- $I_k=|k|^{3/4}$ für alle $k$ ist,
- $I_k=|k|$ für alle $k$ ist?

### Ergebnis
Im ersten Fall für alle $k\neq0$, im zweiten nur für $k=\pm1$.

### Lösung
**Erster Fall.** $t\mapsto t^{3/4}$ wächst, und für $s,t>0$ ist $(s+t)^{3/4}<s^{3/4}+t^{3/4}$. Mit $|k|\le|l|+|k-l|$ folgt
$$\begin{aligned}
|k|^{3/4}&\le(|l|+|k-l|)^{3/4}\\[2pt]
&<|l|^{3/4}+|k-l|^{3/4}.
\end{aligned}$$

**Zweiter Fall.** Für $k\ge2$ gibt $l=1$ Gleichheit, für $k\le-2$ genauso $l=-1$. Für $k=1$ ist $l\ge2$ oder $l\le-1$, und dann ist $|l|+|1-l|\ge3>1$.

Bekannt ist nur, dass $I_k$ zwischen $c|k|^{3/4}$ und $C|k|^{3/4}$ liegt. Das reicht nicht für jedes einzelne $k$, aber für unendlich viele.
