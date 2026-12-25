---
titel: Skaleninvarianz
reihe: Benford
nummer: 2
studium: Bachelor
gebiet: Stochastik
thema: Wahrscheinlichkeitstheorie
umfang: mittel
---
$X$ ist eine Zufallsvariable mit Werten in $(0,\infty)$ und heißt **Benford**, wenn $\log_{10}X\bmod1$ auf $[0,1)$ gleichverteilt ist.

Für ein Wahrscheinlichkeitsmaß $\mu$ auf $\mathbb R/\mathbb Z$ sind die Fourierkoeffizienten
$$\hat\mu(n)=\int_{\mathbb R/\mathbb Z}e^{-2\pi i n u}\,\mu(du),\qquad n\in\mathbb Z.$$
Benutzen darfst du: $\mu$ ist durch seine Fourierkoeffizienten eindeutig bestimmt.

## (a)
Zeige: Es gibt kein Wahrscheinlichkeitsmaß auf $(0,\infty)$, das unter allen Abbildungen $x\mapsto cx$ mit $c>0$ invariant ist.

### Tipp
Welche Masse hat $(0,c]$, und was passiert für $c\to\infty$ und für $c\to0$?

### Lösung
Sei $\mu$ ein solches Maß. Invarianz gibt $\mu((0,c])=\mu((0,1])$ für alle $c>0$.

Für $c\to\infty$ wachsen die Mengen $(0,c]$ gegen $(0,\infty)$, also ist $\mu((0,1])=1$. Für $c\to0$ fallen sie gegen die leere Menge. Weil $\mu$ endlich ist, folgt $\mu((0,1])=0$. Das ist ein Widerspruch.

## (b)
Sei $\mu$ ein Wahrscheinlichkeitsmaß auf $\mathbb R/\mathbb Z$, das unter allen Verschiebungen invariant ist. Berechne $\hat\mu(n)$ für alle $n$ und folgere, dass $\mu$ das Lebesgue-Maß ist.

### Tipp
Was macht eine Verschiebung um $a$ mit $\hat\mu(n)$?

### Ergebnis
$\hat\mu(0)=1$ und $\hat\mu(n)=0$ für $n\neq0$.

### Lösung
Eine Verschiebung um $a$ multipliziert $\hat\mu(n)$ mit $e^{-2\pi i n a}$. Invarianz heißt also für alle $a$
$$\hat\mu(n)=e^{-2\pi i n a}\,\hat\mu(n).$$
Für $n\neq0$ wähle $a=\frac1{2n}$. Der Faktor ist dann $-1$, also $\hat\mu(n)=0$. Für $n=0$ ist $\hat\mu(0)=\mu(\mathbb R/\mathbb Z)=1$. Das sind die Fourierkoeffizienten des Lebesgue-Maßes, und sie bestimmen $\mu$ eindeutig.

## (c)
Folgere: $X$ ist genau dann Benford, wenn $\log_{10}(cX)\bmod 1$ für jedes $c>0$ dieselbe Verteilung hat.

### Tipp
$\log_{10}(cX)=\log_{10}X+\log_{10}c$.

### Lösung
Multiplizieren mit $c$ verschiebt $\log_{10}X\bmod1$ um $\log_{10}c$, und $\log_{10}c$ durchläuft für $c>0$ ganz $\mathbb R$.

Hat $\log_{10}(cX)\bmod1$ für jedes $c$ dieselbe Verteilung, dann ist diese unter allen Verschiebungen invariant, und nach (b) ist sie die Gleichverteilung. Umgekehrt ist die Gleichverteilung unter jeder Verschiebung invariant.

## (d)
Jetzt nur ein einziger Faktor: Angenommen, $\log_{10}(2X)\bmod1$ hat dieselbe Verteilung wie $\log_{10}X\bmod1$. Folgt schon, dass $X$ Benford ist? Und wie ist es mit $10X$ statt $2X$?

### Tipp
Schreib die Bedingung aus (b) für ein einziges $a$ hin. Für welche $n$ sagt sie etwas?

### Ergebnis
Bei $2X$ ja, weil $\log_{10}2$ irrational ist. Bei $10X$ nein, dort gilt die Bedingung für jedes $X$.

### Lösung
Sei $\mu$ die Verteilung von $\log_{10}X\bmod1$. Ein einzelner Faktor $c$ gibt
$$\hat\mu(n)=e^{-2\pi i n\log_{10}c}\,\hat\mu(n)\qquad\text{für alle }n.$$

Für $c=2$ ist der Faktor nur dann $1$, wenn $n\log_{10}2$ ganz ist. Weil $\log_{10}2$ irrational ist, geht das nur für $n=0$. Also ist $\hat\mu(n)=0$ für alle $n\neq0$, und $X$ ist Benford.

Für $c=10$ ist der Faktor $e^{-2\pi i n}=1$ für jedes $n$. Die Bedingung sagt dann nichts: $\log_{10}(10X)$ und $\log_{10}X$ sind modulo 1 immer gleich.
