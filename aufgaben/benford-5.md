---
titel: Produkte
reihe: Benford
nummer: 5
studium: Master
gebiet: Stochastik
thema: Wahrscheinlichkeitstheorie
umfang: lang
---
$X_1,X_2,\dots$ seien unabhängig und identisch verteilt mit Werten in $(0,\infty)$. Setze
$$\varphi(n)=\mathbb E\,e^{-2\pi i n\log_{10}X_1},\qquad n\in\mathbb Z.$$
Die Fourierkoeffizienten einer Verteilung $\mu$ auf $\mathbb R/\mathbb Z$ sind $\hat\mu(n)=\int e^{-2\pi i n u}\,\mu(du)$. Benutzen darfst du: $\mu_m\to\mu$ schwach genau dann, wenn $\hat\mu_m(n)\to\hat\mu(n)$ für jedes $n$.

## (a)
Bestimme die Fourierkoeffizienten der Verteilung von $\log_{10}(X_1\cdots X_m)\bmod 1$.

### Tipp
Der Logarithmus macht aus dem Produkt eine Summe.

### Ergebnis
$\varphi(n)^m$.

### Lösung
Die Funktion $e^{-2\pi i n u}$ hängt nur von $u$ modulo 1 ab. Mit $\log_{10}(X_1\cdots X_m)=\sum_{j=1}^m\log_{10}X_j$ und der Unabhängigkeit ist
$$\begin{aligned}
&\mathbb E\,e^{-2\pi i n\log_{10}(X_1\cdots X_m)}\\[4pt]
&\quad=\prod_{j=1}^m\mathbb E\,e^{-2\pi i n\log_{10}X_j}\\[4pt]
&\quad=\varphi(n)^m.
\end{aligned}$$

## (b)
Sei $n\ne0$. Zeige: $|\varphi(n)|=1$ genau dann, wenn $n\log_{10}X_1\bmod 1$ fast sicher konstant ist.

### Tipp
Wann gilt $|\mathbb E Y|=\mathbb E|Y|$ für eine komplexe Zufallsvariable $Y$?

### Lösung
Sei $Y=e^{-2\pi i n\log_{10}X_1}$. Dann ist $|Y|=1$ und $\mathbb EY=\varphi(n)$.

Ist $n\log_{10}X_1\bmod1$ fast sicher konstant, dann auch $Y$, und $|\varphi(n)|=|Y|=1$.

Sei umgekehrt $|\varphi(n)|=1$. Dann ist
$$\begin{aligned}
\mathbb E\big|Y-\varphi(n)\big|^2&=\mathbb E|Y|^2-|\varphi(n)|^2\\[4pt]
&=1-1=0,
\end{aligned}$$
also $Y=\varphi(n)$ fast sicher. Weil $e^{-2\pi i u}$ den Wert $u\bmod1$ festlegt, ist $n\log_{10}X_1\bmod1$ fast sicher konstant.

## (c)
Folgere: $\log_{10}(X_1\cdots X_m)\bmod 1$ konvergiert genau dann in Verteilung gegen die Gleichverteilung, wenn $|\varphi(n)|<1$ für alle $n\ne0$ gilt.

### Tipp
Welche Fourierkoeffizienten hat die Gleichverteilung?

### Lösung
Die Gleichverteilung hat die Koeffizienten $1$ für $n=0$ und $0$ für $n\neq0$. Nach (a) gilt die Konvergenz also genau dann, wenn $\varphi(n)^m\to0$ für alle $n\neq0$. Weil immer $|\varphi(n)|\le1$ ist, heißt das genau $|\varphi(n)|<1$ für alle $n\neq0$.

## (d)
Entscheide, ob das für folgende $X_1$ gilt:

- eine beliebige Dichte auf $(0,\infty)$
- Werte $1$ und $2$ mit Wahrscheinlichkeit je $\frac12$
- Werte $1$ und $10$ mit je $\frac12$
- Werte $2$ und $20$ mit je $\frac12$

### Tipp
Benutze (b): Ist $n\log_{10}X_1\bmod1$ für ein $n\neq0$ fast sicher konstant?

### Ergebnis
Dichte: ja. $\{1,2\}$: ja. $\{1,10\}$: nein. $\{2,20\}$: nein.

### Lösung
Nach (b) und (c) gilt die Konvergenz genau dann, wenn $n\log_{10}X_1\bmod1$ für kein $n\neq0$ fast sicher konstant ist.

**Dichte: ja.** Zu festem $n\neq0$ und festem Wert modulo 1 gibt es nur abzählbar viele Möglichkeiten für $X_1$. Eine abzählbare Menge hat unter einer Dichte Wahrscheinlichkeit 0.

**$\{1,2\}$: ja.** Die beiden Werte sind $0$ und $n\log_{10}2$. Sie sind modulo 1 nur gleich, wenn $n\log_{10}2$ ganz ist. Das geht für $n\neq0$ nicht, weil $\log_{10}2$ irrational ist.

**$\{1,10\}$: nein.** Die beiden Werte sind $0$ und $n$, modulo 1 also gleich. Das Produkt ist immer eine Zehnerpotenz, und $\log_{10}$ davon ist modulo 1 immer $0$.

**$\{2,20\}$: nein.** Die beiden Werte sind $n\log_{10}2$ und $n\log_{10}2+n$, modulo 1 also gleich. Der Wert $\log_{10}(X_1\cdots X_m)\bmod1$ ist nicht zufällig, er ist immer $m\log_{10}2\bmod1$.

## (e)
Sei $X_1$ gleichverteilt auf $(0,1)$. Berechne $|\varphi(n)|$ und schätze ab, wie weit die Dichte von $\log_{10}(X_1\cdots X_5)\bmod 1$ höchstens von 1 entfernt ist.

### Tipp
$e^{-2\pi i n\log_{10}x}$ ist eine Potenz von $x$ mit imaginärem Exponenten.

### Ergebnis
$|\varphi(n)|=\Big(1+\big(\frac{2\pi n}{\ln10}\big)^2\Big)^{-1/2}$, und die Dichte ist höchstens etwa $0{,}0101$ von 1 entfernt.

### Lösung
Mit $\log_{10}x=\frac{\ln x}{\ln10}$ ist
$$\begin{aligned}
\varphi(n)&=\int_0^1x^{-2\pi i n/\ln10}\,dx=\frac1{1-\frac{2\pi i n}{\ln10}},\\[4pt]
|\varphi(n)|&=\Big(1+\Big(\frac{2\pi n}{\ln10}\Big)^2\Big)^{-1/2}.
\end{aligned}$$

Nach (a) hat $\log_{10}(X_1\cdots X_5)\bmod1$ die Fourierkoeffizienten $\varphi(n)^5$. Sie sind summierbar, also ist die Dichte gleich ihrer Fourierreihe, und der Abstand zu 1 ist höchstens
$$\begin{aligned}
&2\sum_{n\ge1}|\varphi(n)|^5\\[4pt]
&\;=2\sum_{n\ge1}\Big(1+\Big(\frac{2\pi n}{\ln10}\Big)^2\Big)^{-5/2}\\[4pt]
&\;\approx0{,}0101.
\end{aligned}$$
Fast alles kommt vom ersten Term: $|\varphi(1)|\approx0{,}344$ und $2\,|\varphi(1)|^5\approx0{,}0096$.
