---
titel: Aufwickeln
reihe: Benford
nummer: 4
studium: Master
gebiet: Stochastik
thema: Wahrscheinlichkeitstheorie
umfang: lang
---
$X$ ist eine Zufallsvariable mit Werten in $(0,\infty)$ und $U:=\log_{10}X\bmod1\in[0,1)$. $\log_{10}X$ habe eine Dichte $f:\mathbb R\to[0,\infty)$ mit endlicher Totalvariation
$$\mathrm{TV}(f)=\sup\sum_{i}|f(x_{i+1})-f(x_i)|<\infty,$$
wobei das Supremum über alle endlichen Folgen $x_1<x_2<\dots$ läuft.

Die erste Ziffer von $X$ ist genau dann $k$, wenn $U\in[\log_{10}k,\log_{10}(k+1))$.

## (a)
Zeige, dass $U$ die Dichte
$$F(u)=\sum_{n\in\mathbb Z}f(u+n),\qquad u\in[0,1),$$
hat.

### Tipp
Für welche Werte von $\log_{10}X$ liegt $U$ in einer Menge $B\subset[0,1)$?

### Lösung
Für messbares $B\subset[0,1)$ ist $U\in B$ genau dann, wenn $\log_{10}X\in B+n$ für ein $n\in\mathbb Z$. Diese Mengen sind disjunkt, also
$$\begin{aligned}
\mathbb P(U\in B)&=\sum_{n\in\mathbb Z}\int_{B+n}f(x)\,dx\\[4pt]
&=\sum_{n\in\mathbb Z}\int_B f(u+n)\,du\\[4pt]
&=\int_B F(u)\,du.
\end{aligned}$$
Summe und Integral darf man vertauschen, weil $f\ge0$ ist.

## (b)
Zeige $|F(u)-F(v)|\le\mathrm{TV}(f)$ für alle $u,v\in[0,1)$ und folgere $|F-1|\le\mathrm{TV}(f)$.

### Tipp
Für $u<v$ überlappen sich die Intervalle $[u+n,v+n]$ nicht.

### Lösung
Sei $u<v$. Die Punkte $u+n<v+n<u+n+1<v+n+1<\dots$ sind geordnet, also ist
$$\sum_{n\in\mathbb Z}|f(v+n)-f(u+n)|\le\mathrm{TV}(f).$$

**$F$ ist überall endlich.** Wegen $\int_0^1F\,du=1$ ist $F$ in mindestens einem Punkt endlich. Nach der Abschätzung ist $F$ dann in jedem Punkt endlich, und $|F(u)-F(v)|\le\mathrm{TV}(f)$.

**Abstand zu 1.** Weil $\int_0^1F\,dv=1$ ist, gilt
$$\begin{aligned}
|F(u)-1|&=\Big|\int_0^1\big(F(u)-F(v)\big)\,dv\Big|\\[4pt]
&\le\mathrm{TV}(f).
\end{aligned}$$

## (c)
Verbessere (b) zu $|F(u)-F(v)|\le\frac12\mathrm{TV}(f)$ und zeige an einem Beispiel, dass $\frac12$ optimal ist.

### Tipp
Zwischen $v+n$ und $u+n+1$ passiert auch noch etwas.

### Ergebnis
Gleichheit gilt zum Beispiel für $f=2\cdot\mathbf 1_{[0,1/2)}$.

### Lösung
Sei $u<v$. Die Punkte aus (b) bilden eine einzige geordnete Folge
$$\dots<u+n<v+n<u+n+1<\dots$$
Ihre Schritte wechseln sich ab: von $u+n$ nach $v+n$, dann von $v+n$ nach $u+n+1$. Jeder Punkt beendet einen Schritt und beginnt den nächsten, aber jeder Schritt kommt nur einmal vor. In (b) wurde nur die erste Art benutzt. Mit beiden gilt
$$\begin{aligned}
&\sum_{n\in\mathbb Z}|f(v+n)-f(u+n)|\\[4pt]
&\;+\sum_{n\in\mathbb Z}|f(u+n+1)-f(v+n)|\\[4pt]
&\le\mathrm{TV}(f).
\end{aligned}$$
Für endlich viele Schritte ist das die Definition von $\mathrm{TV}(f)$. Alle Summanden sind $\ge0$, also gilt es auch im Grenzwert.

Nach (b) sind $F(u)$ und $F(v)$ endlich, man darf die Reihen also aufteilen. Nach der Dreiecksungleichung ist die erste Summe mindestens $|F(v)-F(u)|$. Die zweite auch, denn $\sum_n f(u+n+1)=F(u)$. Zusammen ist $2\,|F(v)-F(u)|\le\mathrm{TV}(f)$.

**Beispiel.** $f=2\cdot\mathbf 1_{[0,1/2)}$ springt einmal um 2 nach oben und einmal um 2 nach unten, also $\mathrm{TV}(f)=4$. Auf $[0,1)$ ist $F=f$, und $F(0)-F(\frac12)=2=\frac12\mathrm{TV}(f)$.

## (d)
Wie weit ist die Wahrscheinlichkeit für die erste Ziffer $k$ dann höchstens von $\log_{10}(1+\frac1k)$ entfernt?

### Tipp
Schreib die Differenz als Integral über $F-1$.

### Ergebnis
Höchstens $\frac12\mathrm{TV}(f)\cdot\log_{10}\big(1+\frac1k\big)$.

### Lösung
Wie in (b) folgt aus (c) auch $|F-1|\le\frac12\mathrm{TV}(f)$. Das Intervall $[\log_{10}k,\log_{10}(k+1))$ hat die Länge $\log_{10}(1+\frac1k)$. Die Differenz ist also höchstens
$$\begin{aligned}
&\int_{\log_{10}k}^{\log_{10}(k+1)}|F-1|\,du\\[4pt]
&\quad\le\frac12\mathrm{TV}(f)\,\log_{10}\Big(1+\frac1k\Big).
\end{aligned}$$

## (e)
Sei $\log_{10}X$ normalverteilt mit Standardabweichung $\sigma$. Vergleiche die Schranke aus (c) mit der Schranke, die du aus den Fourierkoeffizienten von $F$ bekommst. Was kommt für $\sigma=1$ heraus?

### Tipp
Der $n$-te Fourierkoeffizient von $F$ ist die Fouriertransformierte von $f$ an der Stelle $n$.

### Ergebnis
Aus (c): $|F-1|\le\frac1{\sigma\sqrt{2\pi}}$, für $\sigma=1$ also $0{,}399$. Aus den Fourierkoeffizienten: $|F-1|\le2\sum_{n\ge1}e^{-2\pi^2n^2\sigma^2}$, für $\sigma=1$ etwa $5{,}4\cdot10^{-9}$.

### Lösung
**Totalvariation.** $f$ steigt bis zum Maximum $\frac1{\sigma\sqrt{2\pi}}$ und fällt dann wieder, also ist $\mathrm{TV}(f)=\frac2{\sigma\sqrt{2\pi}}$ und
$$|F-1|\le\frac12\mathrm{TV}(f)=\frac1{\sigma\sqrt{2\pi}}.$$

**Fourierkoeffizienten.** Es ist
$$\begin{aligned}
&\int_0^1F(u)\,e^{-2\pi i n u}\,du\\[4pt]
&\quad=\int_{\mathbb R}f(x)\,e^{-2\pi i n x}\,dx,
\end{aligned}$$
und der Betrag davon ist $e^{-2\pi^2n^2\sigma^2}$. Diese Koeffizienten sind summierbar, und $F$ ist stetig. Also ist $F$ gleich seiner Fourierreihe. Der Term $n=0$ ist $1$, und die übrigen geben
$$|F-1|\le2\sum_{n\ge1}e^{-2\pi^2n^2\sigma^2}.$$

Für $\sigma=1$ steht $0{,}399$ gegen $2e^{-2\pi^2}\approx5{,}4\cdot10^{-9}$. Die erste Schranke benutzt nur die Totalvariation und fällt wie $\frac1\sigma$. Die zweite benutzt die Glattheit von $f$ und fällt wie $e^{-2\pi^2\sigma^2}$.
