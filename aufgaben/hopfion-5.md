---
titel: Unendlich viele Hopfionen
reihe: Hopfionen
nummer: 5
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Für $k\in\mathbb Z$ sei $I_k$ das Infimum der Energie über alle Abbildungen $\mathbb R^3\to\mathbb S^2$ mit Hopf-Invariante $k$ im Modell von Bacho und Melcher ([arXiv:2610.13883](https://arxiv.org/abs/2610.13883)), bei festem $H>\frac14$. Für diese Aufgabe braucht man nur zwei Dinge. Es gibt $c,C>0$ mit
$$c\,|k|^{3/4}\le I_k\le C\,|k|^{3/4}$$
für alle $k\neq0$, und es gilt der Existenzsatz: Zu jedem $k$ in
$$\begin{aligned}
\Sigma=\big\{k\neq0:\ &I_k<I_l+I_{k-l}\\[2pt]
&\text{für alle }l\in\mathbb Z\setminus\{0,k\}\big\}
\end{aligned}$$
gibt es eine Abbildung mit $Q=k$ und Energie $I_k$, ein *Hopfion*.

Das Argument geht auf Lin und Yang (2004) zurück und benutzt keine Analysis mehr.

## (a)
Zeige: Jedes $k\neq0$ ist eine Summe $k=d_1+\dots+d_J$ mit $d_1,\dots,d_J\in\Sigma$ und
$$I_k\ge I_{d_1}+\dots+I_{d_J}.$$

### Tipp
Ist $k\notin\Sigma$, dann zerlege $k$. Warum hört das Verfahren auf?

### Lösung
Ist $k\in\Sigma$, dann ist $J=1$. Sonst gibt es $l\neq0,k$ mit $I_k\ge I_l+I_{k-l}$. Ersetze $k$ durch die Summanden $l$ und $k-l$ und mache mit jedem Summanden, der nicht in $\Sigma$ liegt, genauso weiter. Alle Summanden bleiben ungleich null.

In jedem Schritt wächst die Zahl der Summanden um eins. Hat man $J$ Summanden, dann ist $I_k\ge I_{d_1}+\dots+I_{d_J}\ge cJ$, also $J\le\frac{I_k}c$. Das Verfahren endet daher nach endlich vielen Schritten, und dann liegen alle Summanden in $\Sigma$.

## (b)
Zeige, dass $\Sigma$ unendlich ist. Folgere: Für unendlich viele $k$ gibt es ein Hopfion mit $Q=k$.

Benutzen darfst du: Jedes $k\neq0$ ist eine Summe von $d_1,\dots,d_J\in\Sigma$ mit $I_k\ge I_{d_1}+\dots+I_{d_J}$.

### Tipp
Angenommen, $|d|\le K$ für alle $d\in\Sigma$. Vergleiche $|k|$ mit $I_k$.

### Lösung
Angenommen, $\Sigma$ ist endlich und $K$ ist das Maximum von $|d|$ über $d\in\Sigma$. Für jedes $k\neq0$ ist dann
$$\begin{aligned}
|k|&\le\sum_{i=1}^J|d_i|\le KJ,\\[2pt]
cJ&\le I_k\le C|k|^{3/4}.
\end{aligned}$$
Zusammen ist $|k|\le\frac{KC}c|k|^{3/4}$, und das ist für große $|k|$ falsch. Also ist $\Sigma$ unendlich, und der Existenzsatz gibt die Hopfionen.

## (c)
Welche Eigenschaften von $I_k$ hat der Beweis wirklich benutzt? Zeige, dass statt der beiden Schranken mit $|k|^{3/4}$ schon reicht:
$$\inf_{k\neq0}I_k>0\quad\text{und}\quad\frac{I_k}{|k|}\to0\ \text{ für }|k|\to\infty.$$
Zeige mit einem Beispiel, dass die zweite Bedingung nicht wegfallen darf.

### Tipp
Für das Beispiel: Wann lohnt sich Zerlegen immer?

### Lösung
Sei $c=\inf_{k\neq0}I_k>0$. Die Zerlegung in (a) braucht nur $I_d\ge c$. Wäre $|d|\le K$ für alle $d\in\Sigma$, dann wäre wieder $|k|\le KJ\le\frac Kc\,I_k$ für alle $k\neq0$, und das widerspricht $\frac{I_k}{|k|}\to0$.

Für $I_k=|k|$ ist $\Sigma=\{-1,1\}$, denn für $|k|\ge2$ kann man ohne Verlust eine $\pm1$ abspalten.

**Was offen bleibt.** Das Argument sagt nicht, welche $k$ in $\Sigma$ liegen. Für $k=\pm1$ zeigen Bacho und Melcher die Existenz für große $H$ (Theorem 1), mit einer konkreten Vergleichsabbildung aus der Hopf-Abbildung.
