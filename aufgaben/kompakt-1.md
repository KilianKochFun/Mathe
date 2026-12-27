---
titel: Diagonaloperatoren und ein Shift
reihe: Kompakte Operatoren
nummer: 1
studium: Bachelor
gebiet: Analysis
thema: Funktionalanalysis
umfang: kurz
---
Sei $(e_k)_{k\ge1}$ die Standardbasis von $\ell^2$, $(\mu_k)_{k\ge1}$ eine beschränkte Folge und
$$D:\ell^2\to\ell^2,\qquad(Dx)_k=\mu_kx_k.$$

Das Spektrum zerfällt in $\sigma_p$ (nicht injektiv), $\sigma_c$ (injektiv, Bild dicht, aber nicht alles) und $\sigma_r$ (injektiv, Bild nicht dicht).

Benutzen darfst du:

- Operatoren mit endlichdimensionalem Bild sind kompakt, ebenso Grenzwerte kompakter Operatoren in der Operatornorm.
- Riesz–Schauder: Bei kompakten Operatoren ist jedes $\lambda\neq0$ im Spektrum ein Eigenwert.

## (a)
Zeige $\|D\|=\sup_k|\mu_k|$. Wann wird die Norm angenommen, also $\|Dx\|=\|D\|$ für ein $x$ mit $\|x\|=1$?

### Tipp
Was ist $\|De_k\|$?

### Ergebnis
Die Norm wird genau dann angenommen, wenn $|\mu_k|=\sup_j|\mu_j|$ für ein $k$ ist.

### Lösung
Es ist
$$\begin{aligned}
\|Dx\|^2&=\sum_k|\mu_k|^2|x_k|^2\\[4pt]
&\le\big(\sup_j|\mu_j|\big)^2\|x\|^2,
\end{aligned}$$
und $\|De_k\|=|\mu_k|$. Zusammen gibt das $\|D\|=\sup_k|\mu_k|$.

Ist $|\mu_k|=\|D\|$ für ein $k$, dann wird die Norm bei $e_k$ angenommen. Ist $|\mu_k|<\|D\|$ für alle $k$, dann ist die Abschätzung oben für jedes $x\neq0$ strikt, weil mindestens ein $x_k\neq0$ ist.

## (b)
Zeige: $D$ ist genau dann kompakt, wenn $\mu_k\to0$.

### Tipp
Für „kompakt $\Rightarrow\mu_k\to0$“: Was macht $D$ mit den $e_k$, für die $|\mu_k|\ge\varepsilon$ ist?

### Lösung
**Ist $\mu_k\to0$:** Sei $D_n$ der Operator, der nur die ersten $n$ Einträge von $Dx$ behält. Er hat endlichdimensionales Bild, und nach (a) ist
$$\|D-D_n\|=\sup_{k>n}|\mu_k|\to0.$$
Also ist $D$ kompakt.

**Ist $\mu_k\not\to0$:** Dann gibt es ein $\varepsilon>0$ und unendlich viele $k$ mit $|\mu_k|\ge\varepsilon$. Für zwei verschiedene davon ist
$$\|De_k-De_j\|^2=|\mu_k|^2+|\mu_j|^2\ge2\varepsilon^2.$$
Diese $e_k$ sind beschränkt, aber die $De_k$ haben keine konvergente Teilfolge. Also ist $D$ nicht kompakt.

## (c)
Sei $D$ kompakt. In welchem Teil des Spektrums liegt die $0$, abhängig von den $\mu_k$?

### Tipp
Wann ist $D$ injektiv? Welche Folgen liegen dann sicher im Bild?

### Ergebnis
In $\sigma_p$, falls ein $\mu_k=0$ ist, sonst in $\sigma_c$. Nie in $\sigma_r$.

### Lösung
Ist $\mu_k=0$ für ein $k$, dann ist $De_k=0$, also $0\in\sigma_p$.

Sind alle $\mu_k\neq0$, dann ist $D$ injektiv. Das Bild enthält jedes $e_k=D\big(\tfrac1{\mu_k}e_k\big)$, also alle endlichen Folgen, und die sind dicht. Alles ist es nicht: Sonst wäre $D^{-1}$ beschränkt, aber
$$\|D^{-1}e_k\|=\frac1{|\mu_k|}\to\infty,$$
weil nach (b) $\mu_k\to0$ gilt. Also ist $0\in\sigma_c$.

## (d)
Sei $D$ kompakt. Zeige: Das Bild von $D$ ist genau dann abgeschlossen, wenn nur endlich viele $\mu_k\neq0$ sind.

### Tipp
Satz von der stetigen Inversen, auf $(\ker D)^\perp$.

### Lösung
Sind nur endlich viele $\mu_k\neq0$, dann ist das Bild endlichdimensional, also abgeschlossen.

Umgekehrt sei das Bild abgeschlossen. Dann ist
$$D:(\ker D)^\perp\to\operatorname{Bild}D$$
eine beschränkte Bijektion zwischen Hilberträumen. Nach dem Satz von der stetigen Inversen gibt es ein $c>0$ mit $\|Dx\|\ge c\|x\|$ für alle $x\perp\ker D$. Ist $\mu_k\neq0$, dann steht $e_k$ senkrecht auf $\ker D$, also $|\mu_k|=\|De_k\|\ge c$. Wegen $\mu_k\to0$ geht das nur für endlich viele $k$.

## (e)
Sei $S:\ell^2\to\ell^2$ mit $Se_k=\frac1k\,e_{k+1}$ für $k\ge1$. Zeige, dass $S$ kompakt ist, und bestimme $\sigma(S)$ mit allen drei Teilen.

### Tipp
Schreibe $S$ als Verkettung. Für die Eigenwerte: Vergleiche die Einträge von $Sx=\lambda x$ der Reihe nach.

### Ergebnis
$\sigma(S)=\sigma_r(S)=\{0\}$, und $\sigma_p(S)=\sigma_c(S)=\emptyset$.

### Lösung
**Kompakt.** $S$ ist erst der Diagonaloperator mit $\mu_k=\frac1k$ und dann der Shift $e_k\mapsto e_{k+1}$. Der erste ist nach (b) kompakt, der zweite beschränkt, also ist $S$ kompakt.

**Keine Eigenwerte.** $Sx=\lambda x$ heißt
$$0=\lambda x_1,\qquad\frac{x_k}k=\lambda x_{k+1}\quad(k\ge1).$$
Für $\lambda=0$ folgt sofort $x=0$. Für $\lambda\neq0$ ist $x_1=0$, dann $x_2=0$ und so weiter, also auch $x=0$.

**Spektrum.** Nach Riesz–Schauder ist damit $\sigma(S)\subset\{0\}$. $S$ ist injektiv, aber das Bild steht senkrecht auf $e_1$ und ist deshalb nicht dicht. Also ist $0\in\sigma_r(S)$.
