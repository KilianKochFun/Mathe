---
titel: Von $U$ zu den Ziffern
reihe: Benford
nummer: 1
studium: Bachelor
gebiet: Stochastik
thema: Wahrscheinlichkeitstheorie
umfang: kurz
---
$X$ ist eine Zufallsvariable mit Werten in $(0,\infty)$, und
$$U:=\log_{10}X \bmod 1\in[0,1).$$
$X$ heißt **Benford**, wenn $U$ auf $[0,1)$ gleichverteilt ist.

Ziffern werden von links gezählt: Die erste Ziffer ist die vorderste, die nicht 0 ist, die zweite steht direkt rechts daneben. Bei $37$, $3{,}7$ und $0{,}37$ ist die erste Ziffer 3 und die zweite 7.

## (a)
Zeige: Die erste Ziffer von $X$ ist genau dann $k$, wenn $U\in[\log_{10}k,\log_{10}(k+1))$. Folgere die Verteilung der ersten Ziffer für Benford-verteiltes $X$.

### Tipp
Schreibe $X=10^A\cdot10^U$ mit ganzzahligem $A$.

### Ergebnis
Die erste Ziffer ist $k$ mit Wahrscheinlichkeit $\log_{10}\big(1+\frac1k\big)$.

### Lösung
Jedes $x>0$ ist eindeutig $x=10^A\cdot10^U$ mit $A$ ganzzahlig und $10^U\in[1,10)$. $A$ sagt, wo das Komma steht, $U$ kennt alle Ziffern.

Die erste Ziffer ist die Stelle vor dem Komma von $10^U$. Sie ist $k$ genau dann, wenn $k\le10^U<k+1$, also wenn $U\in[\log_{10}k,\log_{10}(k+1))$. Ist $U$ gleichverteilt, dann ist die Wahrscheinlichkeit die Länge des Intervalls:
$$\log_{10}(k+1)-\log_{10}k=\log_{10}\Big(1+\frac1k\Big).$$

## (b)
Sei $X$ Benford. Mit welcher Wahrscheinlichkeit ist die zweite Ziffer gleich $j\in\{0,\dots,9\}$?

### Tipp
Lies die ersten beiden Ziffern zusammen als eine Zahl zwischen 10 und 99.

### Ergebnis
$$\sum_{k=1}^9\log_{10}\Big(1+\frac1{10k+j}\Big),$$
von $0{,}120$ für $j=0$ bis $0{,}085$ für $j=9$.

### Lösung
Die zweite Ziffer ist $j$ genau dann, wenn $10^U$ für ein $k\in\{1,\dots,9\}$ in $\big[k+\frac j{10},\,k+\frac{j+1}{10}\big)$ liegt. Diese neun Intervalle sind disjunkt, ihre Längen auf der Log-Skala addieren sich:
$$\begin{aligned}
&\sum_{k=1}^9\log_{10}\frac{10k+j+1}{10k+j}\\[4pt]
&\quad=\sum_{k=1}^9\log_{10}\Big(1+\frac1{10k+j}\Big).
\end{aligned}$$

## (c)
Finde ein $X$, dessen erste Ziffer genau die Verteilung aus (a) hat, das aber nicht Benford ist.

### Tipp
Wie viele Werte muss $X$ mindestens annehmen, damit jede erste Ziffer vorkommt?

### Ergebnis
Zum Beispiel $X=k$ mit Wahrscheinlichkeit $\log_{10}\big(1+\frac1k\big)$ für $k=1,\dots,9$.

### Lösung
Die erste Ziffer legt nur fest, wie viel Masse $U$ in jedem der neun Intervalle aus (a) hat, nicht die Verteilung innerhalb der Intervalle. Setzt man die ganze Masse jeweils auf den linken Rand, dann ist $X\in\{1,\dots,9\}$ mit den Wahrscheinlichkeiten aus (a). Hier nimmt $U$ nur neun Werte an und ist deshalb nicht gleichverteilt.

## (d)
Sei $X$ gleichverteilt auf $[1,10)$. Bestimme die Verteilung der ersten Ziffer von $X$ und von $2X$.

### Tipp
$2X$ ist gleichverteilt auf $[2,20)$. Welche Zahlen darin beginnen mit 1?

### Ergebnis
Bei $X$ hat jede Ziffer Wahrscheinlichkeit $\frac19$. Bei $2X$ hat die 1 Wahrscheinlichkeit $\frac59$, und jede Ziffer von 2 bis 9 hat $\frac1{18}$.

### Lösung
$[1,10)$ hat Länge $9$, und zur Ziffer $k$ gehört $[k,k+1)$ mit Länge $1$. Das gibt $\frac19$.

$2X$ ist gleichverteilt auf $[2,20)$ mit Länge $18$. Zur 1 gehört das ganze Stück $[10,20)$, also $\frac{10}{18}=\frac59$. Zu $k\ge2$ gehört nur $[k,k+1)$, also $\frac1{18}$.
