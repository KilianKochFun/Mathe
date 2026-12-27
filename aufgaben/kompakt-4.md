---
titel: Der Volterra-Operator
reihe: Kompakte Operatoren
nummer: 4
studium: Master
gebiet: Analysis
thema: Funktionalanalysis
umfang: lang
---
Auf $L^2(0,1)$ sei
$$(Vf)(x)=\int_0^xf(y)\,dy.$$

Das Spektrum zerfällt in $\sigma_p$ (nicht injektiv), $\sigma_c$ (injektiv, Bild dicht, aber nicht alles) und $\sigma_r$ (injektiv, Bild nicht dicht).

Benutzen darfst du für Operatoren $K$ mit Kern $k\in L^2((0,1)^2)$, also $(Kf)(x)=\int_0^1k(x,y)f(y)\,dy$:

- $K$ ist kompakt, und für jede Orthonormalbasis $(e_n)$ ist $\sum_n\|Ke_n\|^2=\|k\|_{L^2((0,1)^2)}^2$.
- Ist $k$ reell und symmetrisch, dann ist $\sum_n\mu_n^2=\|k\|_{L^2((0,1)^2)}^2$ für die Eigenwerte $\mu_n$ mit Vielfachheit.

## (a)
Zeige, dass $V$ kompakt und injektiv ist und dichtes Bild hat.

### Tipp
Welche glatten Funktionen sind von der Form $Vf$?

### Lösung
**Kompakt:** $V$ hat den Kern $\mathbf 1_{\{y<x\}}\in L^2((0,1)^2)$.

**Injektiv:** $Vf$ ist fast überall differenzierbar mit $(Vf)'=f$. Aus $Vf=0$ folgt also $f=0$.

**Dichtes Bild:** Für $u\in C_c^\infty(0,1)$ ist $u=V(u')$. Das Bild enthält also $C_c^\infty(0,1)$, und das ist dicht in $L^2(0,1)$.

## (b)
Sei $\lambda\neq0$ und $g\in L^2(0,1)$. Löse $\lambda f-Vf=g$ explizit nach $f$ auf. Bestimme damit $\sigma(V)$ mit allen drei Teilen.

### Tipp
Schreib die Gleichung als Differentialgleichung für $u=Vf$.

### Ergebnis
$$f(x)=\frac{g(x)}\lambda+\frac1{\lambda^2}\int_0^xe^{(x-y)/\lambda}\,g(y)\,dy.$$
$\sigma(V)=\sigma_c(V)=\{0\}$, und $\sigma_p(V)=\sigma_r(V)=\emptyset$.

### Lösung
Für $u=Vf$ ist $u'=f$ und $u(0)=0$. Die Gleichung wird zu
$$\lambda u'-u=g,\qquad u(0)=0.$$
Das hat genau eine Lösung,
$$u(x)=\frac1\lambda\int_0^xe^{(x-y)/\lambda}\,g(y)\,dy,$$
und $f=u'=\frac{g+u}\lambda$ ist die Formel oben.

Für jedes $\lambda\neq0$ ist $\lambda-V$ also bijektiv, und $\lambda$ liegt nicht im Spektrum. Das Spektrum ist nicht leer, also ist $\sigma(V)=\{0\}$. Nach (a) ist $V$ injektiv mit dichtem Bild. Alles ist das Bild nicht, denn jedes $Vf$ ist stetig. Also ist $0\in\sigma_c(V)$.

$V$ ist damit ein kompakter Operator ohne einen einzigen Eigenwert. Selbstadjungiert ginge das nicht.

## (c)
Berechne $V^*$. Welcher einfache Operator ist $V+V^*$?

### Tipp
Fubini auf dem Dreieck $y<x$.

### Ergebnis
$(V^*g)(x)=\int_x^1g(y)\,dy$, und $V+V^*$ ist die orthogonale Projektion auf die konstanten Funktionen.

### Lösung
Fubini gibt
$$\begin{aligned}
\langle Vf,g\rangle&=\int_0^1\!\!\int_0^xf(y)\,dy\;\overline{g(x)}\,dx\\[4pt]
&=\int_0^1f(y)\,\overline{\int_y^1g(x)\,dx}\;dy,
\end{aligned}$$
also $(V^*g)(y)=\int_y^1g(x)\,dx$. Damit ist
$$(V+V^*)f=\int_0^1f(y)\,dy,$$
eine konstante Funktion. Das ist $\langle f,1\rangle\,1$, und $1$ hat Norm 1 in $L^2(0,1)$.

## (d)
Bestimme alle Eigenwerte von $V^*V$ und daraus $\|V\|$.

### Tipp
Mach aus $V^*Vu=\mu u$ eine Differentialgleichung zweiter Ordnung. Welche Randwerte bekommst du geschenkt?

### Ergebnis
$$\mu_n=\frac4{(2n-1)^2\pi^2}\ \ (n\ge1)$$
und $\|V\|=\frac2\pi$.

### Lösung
Es ist $\langle V^*Vu,u\rangle=\|Vu\|^2>0$ für $u\neq0$, also sind alle Eigenwerte positiv. Die Gleichung $V^*Vu=\mu u$ lautet
$$\mu\,u(x)=\int_x^1(Vu)(y)\,dy.$$
Die rechte Seite ist stetig differenzierbar, also auch $u$. Man liest ab:

- $u(1)=0$
- $\mu u'=-Vu$, also $u'(0)=0$
- $\mu u''=-u$

Aus $u'(0)=0$ und $u''=-\frac u\mu$ folgt $u(x)=c\cos\frac x{\sqrt\mu}$. Dann heißt $u(1)=0$, dass $\frac1{\sqrt\mu}=\frac{(2n-1)\pi}2$ für ein $n\ge1$ ist. Umgekehrt führt zweimaliges Integrieren von diesen $u$ zurück zu $V^*Vu=\mu u$.

**Norm.** $V^*V$ ist kompakt und selbstadjungiert, seine Norm ist also der größte Eigenwert. Damit ist
$$\|V\|^2=\|V^*V\|=\mu_1=\frac4{\pi^2}.$$

## (e)
$VV^*$ hat dieselben Eigenwerte wie $V^*V$ (warum?). Berechne den Kern von $VV^*$ und folgere den Wert von
$$\sum_{n\ge1}\frac1{(2n-1)^2}\quad\text{und}\quad\sum_{n\ge1}\frac1{(2n-1)^4}.$$

### Tipp
Die erste Summe kommt aus $\sum_n\|Ve_n\|^2$, die zweite aus den Eigenwerten von $VV^*$.

### Ergebnis
Der Kern ist $\min(x,y)$, und die Summen sind $\frac{\pi^2}8$ und $\frac{\pi^4}{96}$.

### Lösung
**Gleiche Eigenwerte.** Aus $V^*Vu=\mu u$ folgt $VV^*(Vu)=\mu\,Vu$, und $Vu\neq0$. $V$ bildet also jeden Eigenraum von $V^*V$ injektiv in den von $VV^*$ ab. Genauso geht es mit $V^*$ zurück, das ebenfalls injektiv ist. Also stimmen auch die Vielfachheiten.

**Kern.** Es ist
$$\begin{aligned}
(VV^*f)(x)&=\int_0^x\!\!\int_z^1f(y)\,dy\,dz\\[4pt]
&=\int_0^1\min(x,y)\,f(y)\,dy,
\end{aligned}$$
denn bei festem $y$ läuft $z$ von $0$ bis $\min(x,y)$.

**Erste Summe.** Nimm die Orthonormalbasis $(e_n)$ aus Eigenfunktionen von $V^*V$. Dann ist $\|Ve_n\|^2=\langle V^*Ve_n,e_n\rangle=\mu_n$, also
$$\sum_n\mu_n=\int_0^1\!\!\int_0^1\mathbf 1_{\{y<x\}}\,dy\,dx=\frac12.$$
Mit $\mu_n=\frac4{(2n-1)^2\pi^2}$ gibt das $\sum_n\frac1{(2n-1)^2}=\frac{\pi^2}8$.

**Zweite Summe.** Für den symmetrischen Kern $\min(x,y)$ ist
$$\begin{aligned}
\sum_n\mu_n^2&=\int_0^1\!\!\int_0^1\min(x,y)^2\,dy\,dx\\[4pt]
&=2\int_0^1\!\!\int_0^xy^2\,dy\,dx=\frac16.
\end{aligned}$$
Mit $\mu_n^2=\frac{16}{(2n-1)^4\pi^4}$ gibt das $\sum_n\frac1{(2n-1)^4}=\frac{\pi^4}{96}$.
