---
titel: Die Ungleichung von Gage
reihe: Isoperimetrie
nummer: 5
studium: Master
gebiet: Differentialgleichungen
thema: Geometrische Flüsse
umfang: lang
---
$\gamma:\mathbb R/L\mathbb Z\to\mathbb R^2$ ist eine glatte, einfach geschlossene Kurve mit Länge $L$, nach Bogenlänge parametrisiert und gegen den Uhrzeigersinn durchlaufen. Sie umschließt die Fläche $A$. $N$ ist die Drehung von $\gamma'$ um $90^\circ$ nach links, und $\gamma''=\kappa N$.

Die Kurve ist konvex ($\kappa\ge0$) und punktsymmetrisch zum Ursprung, also $\gamma(s+\frac L2)=-\gamma(s)$. Setze
$$h=-\gamma\cdot N.$$
Das ist der Abstand der Tangente in $\gamma(s)$ vom Ursprung.

Benutzen darfst du die Ungleichung von Bonnesen: Ist $r_-$ der Radius des größten einbeschriebenen und $r_+$ der Radius des kleinsten umschreibenden Kreises, dann gilt
$$rL\ge A+\pi r^2\qquad\text{für alle }r\in[r_-,r_+].$$

## (a)
Schreibe $A$ und $L$ als Integrale über $h$ und $\kappa h$.

### Tipp
Satz von Gauß für $x\mapsto x$, und $\kappa N=\gamma''$.

### Ergebnis
$$A=\frac12\int_0^Lh\,ds,\qquad L=\int_0^L\kappa h\,ds.$$

### Lösung
Die äußere Normale ist $-N$, und $x\mapsto x$ hat Divergenz 2. Der Satz von Gauß gibt $2A=\int_0^L\gamma\cdot(-N)\,ds=\int_0^Lh\,ds$.

Partielle Integration ohne Randterme gibt
$$\begin{aligned}
\int_0^L\kappa h\,ds&=-\int_0^L\gamma\cdot\gamma''\,ds\\[4pt]
&=\int_0^L|\gamma'|^2\,ds=L.
\end{aligned}$$

## (b)
Zeige $r_-\le h(s)\le r_+$ für alle $s$. Wo geht die Punktsymmetrie ein?

### Tipp
Liegt ein Kreis um $p$ in der Figur, dann auch der Kreis um $-p$ mit demselben Radius.

### Ergebnis
Die Punktsymmetrie sorgt dafür, dass man beide Kreise um den Ursprung legen kann.

### Lösung
Sei $K$ die abgeschlossene Figur, die $\gamma$ umrandet. Sie ist konvex, und $K=-K$.

**Untere Schranke.** Sei $p$ der Mittelpunkt eines einbeschriebenen Kreises mit Radius $r_-$. Für $|v|\le1$ liegen $p+r_-v$ und wegen der Symmetrie auch $-p+r_-v$ in $K$, also auch ihr Mittelpunkt $r_-v$. Der Kreis um $0$ mit Radius $r_-$ liegt also ganz in $K$.

Weil $K$ konvex ist, liegt $K$ auf einer Seite der Tangente:
$$(x-\gamma(s))\cdot N(s)\ge0\quad\text{für alle }x\in K.$$
Für $x=-r_-N(s)$ ist das $-r_-+h(s)\ge0$.

**Obere Schranke.** Sei $q$ der Mittelpunkt des umschreibenden Kreises mit Radius $r_+$. Für $x\in K$ ist auch $-x\in K$, also $|x-q|\le r_+$ und $|x+q|\le r_+$. Damit ist
$$|x|^2+|q|^2=\frac{|x-q|^2+|x+q|^2}2\le r_+^2,$$
also $|x|\le r_+$. Es folgt $h=-\gamma\cdot N\le|\gamma|\le r_+$.

## (c)
Folgere
$$\int_0^Lh^2\,ds\le\frac{LA}\pi.$$

### Tipp
Nach (b) darf man in der Ungleichung von Bonnesen $r=h(s)$ setzen.

### Lösung
Für jedes $s$ gibt Bonnesen mit $r=h(s)$
$$L\,h(s)\ge A+\pi\,h(s)^2.$$
Integriere über $s$ und benutze $\int_0^Lh\,ds=2A$ aus (a):
$$2AL\ge AL+\pi\int_0^Lh^2\,ds.$$
Umstellen gibt die Behauptung.

## (d)
Folgere die Ungleichung von Gage:
$$\int_0^L\kappa^2\,ds\ge\frac{\pi L}A.$$

### Tipp
Cauchy–Schwarz für $L=\int_0^L\kappa h\,ds$.

### Lösung
Mit (a), Cauchy–Schwarz und (c) ist
$$\begin{aligned}
L^2&=\Big(\int_0^L\kappa h\,ds\Big)^2\\[4pt]
&\le\int_0^L\kappa^2\,ds\int_0^Lh^2\,ds\\[4pt]
&\le\frac{LA}\pi\int_0^L\kappa^2\,ds.
\end{aligned}$$
Teilen durch $\frac{LA}\pi$ gibt die Behauptung.

## (e)
Zeige an einem Beispiel, dass $\int_0^L\kappa^2\,ds\ge\frac{\pi L}A$ ohne Konvexität falsch ist.

### Tipp
Womit kannst du $L$ groß machen, ohne $A$ und $\int\kappa^2\,ds$ groß zu machen?

### Ergebnis
Eine Hantel: zwei Kreise, verbunden durch einen langen, sehr dünnen Hals.

### Lösung
Gerade Stücke tragen nichts zu $\int\kappa^2\,ds$ bei, und ein dünner Hals hat fast keine Fläche. Ein langer Hals macht also nur $L$ groß.

**Die Kurve.** Nimm zwei Kreise mit Radius 1, verbunden durch zwei parallele Strecken der Länge $\ell$ mit Abstand $\delta$. Die vier Übergänge sind Kreisbögen mit Radius 1, die beide Teile tangential verbinden.

**Die Werte für $\delta\to0$.** Jeder der beiden großen Bögen hat dann den Winkel $\frac{5\pi}3$, jeder der vier Übergänge den Winkel $\frac\pi3$. Überall dort ist $|\kappa|=1$, also
$$\begin{aligned}
\int\kappa^2\,ds&\to2\cdot\frac{5\pi}3+4\cdot\frac\pi3\\[4pt]
&=\frac{14\pi}3\approx14{,}7,\\[4pt]
L&\to\frac{14\pi}3+2\ell,\\[4pt]
A&\to\pi+2\sqrt3\approx6{,}6.
\end{aligned}$$
Für $\ell=20$ ist $\frac{\pi L}A\to\frac{\pi\cdot54{,}7}{6{,}6}\approx26$, und das ist größer als $14{,}7$. Für kleines $\delta$ ist die Ungleichung also verletzt.

**Glätten.** An den Übergängen springt $\kappa$. Glättet man dort auf sehr kurzen Stücken, dann ändern sich alle drei Größen beliebig wenig, und das Beispiel bleibt bestehen.
