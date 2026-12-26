---
titel: Wirtinger-Ungleichung
reihe: Isoperimetrie
nummer: 1
studium: Bachelor
gebiet: Differentialgleichungen
thema: Geometrische Flüsse
umfang: kurz
---
Sei $u\in H^1(\mathbb R/2\pi\mathbb Z)$ reellwertig.

## (a)
Zeige: Aus $\int_0^{2\pi}u\,dx=0$ folgt
$$\int_0^{2\pi}u^2\,dx\le\int_0^{2\pi}(u')^2\,dx.$$

### Tipp
Parseval.

### Lösung
Sei $\hat u(n)=\frac1{2\pi}\int_0^{2\pi}u\,e^{-inx}\,dx$. Dann ist $\widehat{u'}(n)=in\,\hat u(n)$, und Parseval gibt
$$\begin{aligned}
&\int_0^{2\pi}(u')^2\,dx-\int_0^{2\pi}u^2\,dx\\[4pt]
&\quad=2\pi\sum_{n\in\mathbb Z}(n^2-1)\,|\hat u(n)|^2.
\end{aligned}$$
Der einzige negative Faktor gehört zu $n=0$, und $\hat u(0)=0$, weil $u$ Mittelwert 0 hat. Also ist die Summe $\ge0$.

## (b)
Für welche $u$ mit $\int_0^{2\pi}u\,dx=0$ gilt Gleichheit in
$$\int_0^{2\pi}u^2\,dx\le\int_0^{2\pi}(u')^2\,dx\,?$$

### Tipp
Welche Fourierkoeffizienten dürfen übrig bleiben?

### Ergebnis
Genau für $u(x)=a\cos x+b\sin x$ mit $a,b\in\mathbb R$.

### Lösung
Die Differenz der beiden Seiten ist $2\pi\sum_n(n^2-1)|\hat u(n)|^2$ mit $\hat u(0)=0$. Alle Summanden sind $\ge0$, also ist sie genau dann 0, wenn $\hat u(n)=0$ für alle $|n|\ge2$ ist. Übrig bleiben $n=\pm1$, und das sind für reelles $u$ genau die Funktionen $a\cos x+b\sin x$.

## (c)
Wie lautet die Ungleichung aus (a) mit bester Konstante auf $\mathbb R/L\mathbb Z$ statt $\mathbb R/2\pi\mathbb Z$?

### Tipp
Skaliere auf Periode $2\pi$.

### Ergebnis
Für $\int_0^Lu\,dx=0$ gilt
$$\int_0^Lu^2\,dx\le\frac{L^2}{4\pi^2}\int_0^L(u')^2\,dx.$$

### Lösung
Die Funktion $x\mapsto u\big(\frac{L}{2\pi}x\big)$ hat Periode $2\pi$ und Mittelwert 0. Setzt man sie in (a) ein, dann gibt jede Ableitung einen Faktor $\frac L{2\pi}$, und die Substitution kürzt sich auf beiden Seiten. Das ist die Behauptung.

Die Konstante ist die beste, weil nach (b) für $u(x)=\cos\frac{2\pi x}L$ Gleichheit gilt.

## (d)
Ersetze die Bedingung $\int_0^{2\pi}u\,dx=0$ durch $u(0)=0$. Gilt
$$\int_0^{2\pi}u^2\,dx\le\int_0^{2\pi}(u')^2\,dx$$
dann immer noch? Was ist die beste Konstante?

### Tipp
Auf $(0,2\pi)$ mit $u(0)=u(2\pi)=0$ passt eine andere Basis als $e^{inx}$.

### Ergebnis
Nein. Die beste Konstante ist $4$, mit Gleichheit genau für Vielfache von $\sin\frac x2$.

### Lösung
Wegen der Periodizität ist $u(0)=u(2\pi)=0$. Auf $(0,2\pi)$ ist also die Basis aus Eigenfunktionen von $-\frac{d^2}{dx^2}$ mit Nullrandwerten passend, das sind $\sin\frac{nx}2$ mit Eigenwert $\frac{n^2}4$, $n\ge1$.

**Entwickeln.** Die $\sin\frac{nx}2$ mit $n\ge1$ sind eine Orthogonalbasis von $L^2(0,2\pi)$, ebenso $1$ und $\cos\frac{nx}2$ mit $n\ge1$. Die Sinus und die Kosinus haben alle Normquadrat $\pi$. Schreibe
$$u=\sum_{n\ge1}b_n\sin\frac{nx}2.$$
Partielle Integration gibt ohne Randterme, weil $u(0)=u(2\pi)=0$ ist,
$$\int_0^{2\pi}u'\cos\frac{nx}2\,dx=\frac n2\int_0^{2\pi}u\sin\frac{nx}2\,dx,$$
und $\int_0^{2\pi}u'\,dx=0$. Also ist $u'=\sum_{n\ge1}\frac n2\,b_n\cos\frac{nx}2$.

**Vergleichen.** Parseval in beiden Basen gibt
$$\begin{aligned}
\int_0^{2\pi}u^2\,dx&=\pi\sum_{n\ge1}b_n^2\\[4pt]
&\le4\pi\sum_{n\ge1}\frac{n^2}4\,b_n^2\\[4pt]
&=4\int_0^{2\pi}(u')^2\,dx.
\end{aligned}$$
Gleichheit gilt genau dann, wenn nur $b_1\neq0$ ist. $\sin\frac x2$ auf $[0,2\pi]$, periodisch fortgesetzt, ist stetig mit einem Knick bei $0$, liegt also in $H^1(\mathbb R/2\pi\mathbb Z)$. Mit Konstante 1 ist die Ungleichung deshalb falsch.
