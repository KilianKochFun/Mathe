---
titel: Zweierpotenzen
reihe: Benford
nummer: 3
studium: Bachelor
gebiet: Stochastik
thema: Wahrscheinlichkeitstheorie
umfang: mittel
---
Für ein Wahrscheinlichkeitsmaß $\mu$ auf $\mathbb R/\mathbb Z$ sind die Fourierkoeffizienten
$$\hat\mu(n)=\int_{\mathbb R/\mathbb Z}e^{-2\pi i n u}\,\mu(du),\qquad n\in\mathbb Z.$$
Benutzen darfst du: $\mu_m\to\mu$ schwach genau dann, wenn $\hat\mu_m(n)\to\hat\mu(n)$ für jedes $n$.

Die erste Ziffer von $x>0$ ist genau dann $k$, wenn $\log_{10}x\bmod1\in[\log_{10}k,\log_{10}(k+1))$.

## (a)
Zeige, dass $\log_{10}2$ irrational ist.

### Tipp
Nimm an, $\log_{10}2=\frac pq$, und vergleiche Primfaktoren.

### Lösung
Angenommen, $\log_{10}2=\frac pq$ mit ganzen Zahlen $p,q$. Weil $\log_{10}2>0$ ist, kann man $p,q\ge1$ wählen. Dann ist
$$2^q=10^p=2^p\cdot5^p.$$
Die rechte Seite ist durch 5 teilbar, die linke nicht. Das ist ein Widerspruch.

## (b)
Sei $a$ irrational und $n\in\mathbb Z\setminus\{0\}$. Zeige
$$\frac1m\sum_{j=1}^m e^{2\pi i n j a}\longrightarrow0\qquad(m\to\infty).$$

### Tipp
Geometrische Summe. Wo geht ein, dass $a$ irrational ist?

### Lösung
Weil $a$ irrational und $n\neq0$ ist, ist $na$ nicht ganz, also $e^{2\pi i n a}\neq1$. Die geometrische Summe gibt
$$\begin{aligned}
\Big|\frac1m\sum_{j=1}^m e^{2\pi i n j a}\Big|&=\frac1m\,\Big|\frac{1-e^{2\pi i n m a}}{1-e^{2\pi i n a}}\Big|\\[4pt]
&\le\frac{2}{m\,|1-e^{2\pi i n a}|}\longrightarrow0.
\end{aligned}$$
Im ersten Schritt fällt der Faktor $e^{2\pi i n a}$ weg, weil er Betrag 1 hat.

## (c)
Folgere: Der Anteil der Zahlen $2^1,2^2,\dots,2^m$ mit erster Ziffer $k$ konvergiert gegen $\log_{10}(1+\frac1k)$.

### Tipp
Schwache Konvergenz gibt zuerst nur stetige Testfunktionen. Was fehlt für Intervalle?

### Lösung
Sei $\mu_m$ das Maß auf $\mathbb R/\mathbb Z$, das jedem der Punkte $j\log_{10}2$ mit $j=1,\dots,m$ die Masse $\frac1m$ gibt. Der Anteil mit erster Ziffer $k$ ist dann
$$\mu_m\big([\log_{10}k,\log_{10}(k+1))\big).$$

**Schwache Konvergenz.** Für $n\neq0$ ist $\hat\mu_m(n)=\frac1m\sum_{j=1}^m e^{-2\pi i n j\log_{10}2}\to0$ nach (a) und (b), und $\hat\mu_m(0)=1$. Das sind im Grenzwert die Koeffizienten des Lebesgue-Maßes, also konvergiert $\mu_m$ schwach gegen das Lebesgue-Maß.

**Vom Stetigen zum Intervall.** Zu $\varepsilon>0$ gibt es stetige Funktionen $g\le\mathbf 1_{[\log_{10}k,\log_{10}(k+1))}\le h$ auf $\mathbb R/\mathbb Z$ mit $\int(h-g)\,du\le\varepsilon$. Der Anteil liegt zwischen $\int g\,d\mu_m$ und $\int h\,d\mu_m$, und diese konvergieren gegen $\int g\,du$ und $\int h\,du$. Beide sind höchstens $\varepsilon$ von der Intervalllänge $\log_{10}(1+\frac1k)$ entfernt. Da $\varepsilon$ beliebig war, folgt die Behauptung.

## (d)
Beginnt eine Zweierpotenz mit der Ziffer 7? Wenn ja, wie viele? Finde die kleinste.

### Tipp
Es ist $2^{10}=1024$. Was macht ein Schritt von $j$ zu $j+10$ mit $j\log_{10}2\bmod1$?

### Ergebnis
Ja, unendlich viele. Die kleinste ist $2^{46}=70\,368\,744\,177\,664$.

### Lösung
Nach (c) hat die Ziffer 7 den Anteil $\log_{10}\frac87\approx0{,}058>0$. Gäbe es nur endlich viele solche Zweierpotenzen, wäre der Anteil im Grenzwert $0$. Es sind also unendlich viele.

**Die kleinste.** Gesucht ist das kleinste $j$ mit $j\log_{10}2\bmod1\in[0{,}8451;\,0{,}9031)$. Für $j=0,\dots,9$ sind die Werte
$$\begin{aligned}
&0;\ 0{,}301;\ 0{,}602;\ 0{,}903;\ 0{,}204;\\[4pt]
&0{,}505;\ 0{,}806;\ 0{,}107;\ 0{,}408;\ 0{,}709.
\end{aligned}$$
Zehn Schritte weiter wächst jeder Wert um $10\log_{10}2-3\approx0{,}0103$. Bis $j=49$ sind das höchstens vier solche Schritte, zusammen $0{,}0412$. Der Wert zu $j=3$ gehört zu $2^3=8$ und liegt schon am rechten Rand. In das Intervall kommt nur $0{,}806$, und zwar erst nach vier Schritten: $0{,}8062+0{,}0412=0{,}8474$. Das ist $j=6+40=46$. Die Kette ist
$$\begin{aligned}
2^{6}&=64\\[4pt]
2^{16}&=65\,536\\[4pt]
2^{26}&=67\,108\,864\\[4pt]
2^{36}&=68\,719\,476\,736\\[4pt]
2^{46}&=70\,368\,744\,177\,664.
\end{aligned}$$

## (e)
Sei $y(t)=y(0)\,e^{\lambda t}$ mit $\lambda>0$ und $y(0)>0$. Welchen Anteil der Zeit hat $y$ die erste Ziffer $k$, während es sich einmal verzehnfacht?

### Tipp
Wie hängt $\log_{10}y(t)$ von $t$ ab?

### Ergebnis
Genau $\log_{10}\big(1+\frac1k\big)$.

### Lösung
Es ist
$$\log_{10}y(t)=\log_{10}y(0)+\frac{\lambda}{\ln10}\,t,$$
also affin in $t$. Während $y$ sich verzehnfacht, wächst $\log_{10}y$ um genau $1$. Modulo 1 läuft es also mit konstanter Geschwindigkeit einmal um den Kreis $\mathbb R/\mathbb Z$. Der Anteil der Zeit in einem Intervall ist deshalb dessen Länge, und für $[\log_{10}k,\log_{10}(k+1))$ ist das $\log_{10}(1+\frac1k)$.
