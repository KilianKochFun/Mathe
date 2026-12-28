---
titel: Der Rest auf der Kugel
reihe: Hardy-Ungleichung
nummer: 4
studium: Master
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: lang
---
Alle Funktionen sind reellwertig, und es ist $n\ge3$. $B_R\subset\mathbb R^n$ ist die offene Kugel mit Radius $R$ um $0$. Sei $\lambda_1$ der erste Dirichlet-Eigenwert von $-\Delta$ auf der Einheitskreisscheibe in $\mathbb R^2$ (nicht in $\mathbb R^n$!). Ziel ist für $u\in H^1_0(B_R)$
$$\begin{aligned}
\int_{B_R}|\nabla u|^2\,dx\ge{}&\frac{(n-2)^2}4\int_{B_R}\frac{u^2}{|x|^2}\,dx\\[4pt]
&+\frac{\lambda_1}{R^2}\int_{B_R}u^2\,dx.
\end{aligned}\tag{*}$$

Benutzen darfst du:

- $C_c^\infty(B_R\setminus\{0\})$ liegt dicht in $H^1_0(B_R)$, auch in Dimension 2.
- Die Hardy-Ungleichung, und dass ihre Konstante $\frac{(n-2)^2}4$ auf $C_c^\infty(\mathbb R^n\setminus\{0\})$ die beste ist.

Außerdem gilt für $u=|x|^{-\frac{n-2}2}v$ mit $v\in C_c^\infty(\mathbb R^n\setminus\{0\})$
$$\begin{aligned}
&\int|\nabla u|^2\,dx-\frac{(n-2)^2}4\int\frac{u^2}{|x|^2}\,dx\\[4pt]
&\qquad=\int|x|^{2-n}|\nabla v|^2\,dx.
\end{aligned}$$

## (a)
Sei $u\in C_c^\infty(B_R\setminus\{0\})$ und $u=|x|^{-\frac{n-2}2}v$. Schreibe
$$\int_{B_R}|\nabla u|^2\,dx-\frac{(n-2)^2}4\int_{B_R}\frac{u^2}{|x|^2}\,dx$$
und $\int_{B_R}u^2\,dx$ in Polarkoordinaten als Integrale über $v$. Welche Dimension siehst du in den Gewichten?

### Tipp
$dx=r^{n-1}\,dr\,d\theta$ mit $\theta\in S^{n-1}$.

### Ergebnis
$$\int_{S^{n-1}}\int_0^R|\nabla v|^2\,r\,dr\,d\theta$$
und
$$\int_{S^{n-1}}\int_0^Rv^2\,r\,dr\,d\theta.$$
Das Gewicht $r\,dr$ gehört zu Dimension 2.

### Lösung
Das erste Integral ist nach der Formel aus der Einleitung $\int|x|^{2-n}|\nabla v|^2\,dx$, und $r^{2-n}\,r^{n-1}=r$. Beim zweiten ist $u^2=r^{2-n}v^2$, also bleibt wieder $r$ übrig.

Dabei ist $|\nabla v|^2=(\partial_rv)^2+\frac1{r^2}|\nabla_{S^{n-1}}v|^2$.

## (b)
Folgere $(*)$ für alle $u\in H^1_0(B_R)$.

### Tipp
Halte die Richtung $\theta=\frac x{|x|}$ fest und fasse $v$ als radiale Funktion auf einer Kreisscheibe auf.

### Lösung
Sei zuerst $u\in C_c^\infty(B_R\setminus\{0\})$. Für festes $\theta$ ist $y\mapsto v(|y|\theta)$ eine glatte radiale Funktion auf der Kreisscheibe in $\mathbb R^2$ mit Radius $R$, die am Rand verschwindet. Deren erster Eigenwert ist $\frac{\lambda_1}{R^2}$, also
$$\int_0^R(\partial_rv)^2\,r\,dr\ge\frac{\lambda_1}{R^2}\int_0^Rv^2\,r\,dr.$$
Wegen $|\nabla v|\ge|\partial_rv|$ folgt $(*)$ aus (a), wenn man über $\theta$ integriert.

Für $u\in H^1_0(B_R)$ nimmt man die Dichtheit. Alle drei Terme sind stetig in $H^1$, der mittlere wegen der Hardy-Ungleichung.

## (c)
Zeige ohne Besselfunktionen $4\le\lambda_1\le6$.

### Tipp
Beide Schranken kommen aus $1-|x|^2$. Für die untere: Schreibe $u=(1-|x|^2)\,w$ und teste $-\Delta(1-|x|^2)=4$ mit $(1-|x|^2)\,w^2$.

### Lösung
**Nach oben.** Die Testfunktion $1-|x|^2$ gibt
$$\lambda_1\le\frac{2\pi\int_0^14r^2\,r\,dr}{2\pi\int_0^1(1-r^2)^2\,r\,dr}=\frac{1}{1/6}=6.$$

**Nach unten.** Sei $u$ glatt mit kompaktem Träger in der Einheitskreisscheibe und $u=(1-|x|^2)\,w$. Wie immer beim Einsetzen eines Produkts ist
$$\begin{aligned}
|\nabla u|^2={}&\nabla(1-|x|^2)\cdot\nabla\big((1-|x|^2)w^2\big)\\[4pt]
&+(1-|x|^2)^2|\nabla w|^2.
\end{aligned}$$
Der zweite Term ist $\ge0$. Den ersten integriert man partiell mit $-\Delta(1-|x|^2)=4$:
$$\begin{aligned}
\int|\nabla u|^2\,dx&\ge4\int(1-|x|^2)\,w^2\,dx\\[4pt]
&\ge4\int(1-|x|^2)^2w^2\,dx\\[4pt]
&=4\int u^2\,dx.
\end{aligned}$$
Zum Vergleich: Der genaue Wert ist $\lambda_1\approx5{,}783$.

## (d)
Zeige, dass $\frac{\lambda_1}{R^2}$ in $(*)$ nicht durch eine größere Konstante ersetzt werden kann.

### Tipp
Fang mit der ersten Eigenfunktion der Kreisscheibe an. Punkte sind in $\mathbb R^2$ für $H^1$ unsichtbar.

### Lösung
Die erste Eigenfunktion der Kreisscheibe mit Radius $R$ in $\mathbb R^2$ ist radial. Man kann sie in $H^1$ durch glatte Funktionen $v_k$ approximieren, deren Träger kompakt ist und die $0$ nicht enthält. Nach Mitteln über alle Drehungen sind auch die $v_k$ radial. Also gilt
$$\frac{\int_0^R(v_k')^2\,r\,dr}{\int_0^Rv_k^2\,r\,dr}\to\frac{\lambda_1}{R^2}.$$
Setze jetzt $u_k(x)=|x|^{-\frac{n-2}2}\,v_k(|x|)$ auf $B_R\subset\mathbb R^n$. Das liegt in $C_c^\infty(B_R\setminus\{0\})$, und nach (a) ist
$$\frac{\int|\nabla u_k|^2dx-\frac{(n-2)^2}4\int\frac{u_k^2}{|x|^2}dx}{\int u_k^2\,dx}\to\frac{\lambda_1}{R^2}.$$

## (e)
Kann man in $(*)$ statt $\int u^2\,dx$ auch $\varepsilon\int|\nabla u|^2\,dx$ mit einem $\varepsilon>0$ hinzugewinnen?

### Tipp
Wie verhalten sich $\int|\nabla u|^2dx$ und $\int\frac{u^2}{|x|^2}dx$ beim Skalieren?

### Ergebnis
Nein, für kein $\varepsilon>0$.

### Lösung
Sonst wäre für alle $u\in C_c^\infty(B_R\setminus\{0\})$
$$\begin{aligned}
&(1-\varepsilon)\int|\nabla u|^2\,dx\\[4pt]
&\qquad\ge\frac{(n-2)^2}4\int\frac{u^2}{|x|^2}\,dx.
\end{aligned}$$
Beide Seiten skalieren unter $u\mapsto u(\lambda\,\cdot)$ mit demselben Faktor, und jedes $u\in C_c^\infty(\mathbb R^n\setminus\{0\})$ passt für großes $\lambda$ in $B_R$. Die Ungleichung würde also auf ganz $\mathbb R^n\setminus\{0\}$ gelten, mit einer besseren Konstante als $\frac{(n-2)^2}4$. Die gibt es nicht.
