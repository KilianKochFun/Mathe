---
titel: Eine Ellipse mit Vorzeichenwechsel
reihe: Vierte Ordnung ohne Maximumprinzip
nummer: 3
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: mittel
---
Boggio (1901) und Hadamard (1908) vermuteten für ebene Gebiete: Aus $\Delta^2u\ge0$ mit $u=\partial_\nu u=0$ auf dem Rand folgt $u\ge0$. Für Kreisringe ist das falsch, siehe Aufgabe 4. Dass es auch für konvexe Gebiete falsch ist, zeigte Garabedian 1951 mit einer Ellipse. Der Weg über ein Polynom geht auf Shapiro und Tegmark (1994) zurück. Das Polynom hier ist eigens so gewählt, dass die Rechnung kurz wird.

Punkte in $\mathbb R^2$ heißen $(x,y)$. Sei
$$\begin{aligned}
E&=\{(x,y):x^2+25y^2<1\},\\[2pt]
w&=1-x^2-25y^2,
\end{aligned}$$
und $\nu$ die äußere Normale. Weiter sei
$$u_0=w^2\,(1-x)^2(7-6x).$$
Es ist $\Delta^2=\partial_x^4+2\partial_x^2\partial_y^2+\partial_y^4$. Mit $s=1-x$ ist $1-x^2=2s-s^2$ und $(1-x)^2(7-6x)=s^2+6s^3$.

## (a)
Zeige für jedes Polynom $p=p(x)$ vom Grad höchstens $3$
$$\begin{aligned}
\Delta^2(w^2p)={}&\big((1-x^2)^2p\big)''''\\[2pt]
&-200\big((1-x^2)p\big)''+15000\,p\\[2pt]
&+y^2\Big(15000\,p''\\[2pt]
&\qquad-50\big((1-x^2)p\big)''''\Big).
\end{aligned}$$
Die Striche sind Ableitungen nach $x$.

### Tipp
Entwickle $w^2$ nach Potenzen von $y$.

### Lösung
Es ist
$$\begin{aligned}
w^2p={}&(1-x^2)^2p-50(1-x^2)p\,y^2\\[2pt]
&+625\,p\,y^4.
\end{aligned}$$
$\partial_x^4$ gibt den ersten Term und $-50((1-x^2)p)''''y^2$, denn $p''''=0$. $2\partial_x^2\partial_y^2$ gibt $-200((1-x^2)p)''$ und $15000\,p''y^2$. $\partial_y^4$ gibt $15000\,p$.

## (b)
Zeige mit
$$\begin{aligned}
\Delta^2(w^2p)={}&\big((1-x^2)^2p\big)''''\\[2pt]
&-200\big((1-x^2)p\big)''+15000\,p\\[2pt]
&+y^2\Big(15000\,p''\\[2pt]
&\qquad-50\big((1-x^2)p\big)''''\Big)
\end{aligned}$$
für $u_0=w^2(s^2+6s^3)$, dass
$$\begin{aligned}
\Delta^2u_0={}&96\,(1-205s^2+1240s^3)\\[2pt]
&+2400\,y^2(7+240s)
\end{aligned}$$
und dass $\Delta^2u_0>0$ auf $\overline E$ ist.

### Tipp
Ableitungen nach $x$ gerader Ordnung sind Ableitungen nach $s$. Für die Positivität: AM-GM mit den drei Zahlen $1$, $620s^3$, $620s^3$.

### Lösung
Mit $p=s^2+6s^3$ ist
$$\begin{aligned}
(1-x^2)p&=2s^3+11s^4-6s^5,\\[2pt]
(1-x^2)^2p&=4s^4+20s^5-23s^6+6s^7.
\end{aligned}$$
Die Teile ohne $y^2$ sind
$$\begin{aligned}
&96+2400s-8280s^2+5040s^3,\\[2pt]
&-2400s-26400s^2+24000s^3,\\[2pt]
&15000s^2+90000s^3.
\end{aligned}$$
Der lineare Term fällt weg, und die Summe ist $96-19680s^2+119040s^3$. Der Faktor vor $y^2$ ist
$$\begin{aligned}
&15000(2+36s)-50(264-720s)\\[2pt]
&\ =16800+576000s.
\end{aligned}$$

Auf $\overline E$ ist $s\in[0,2]$. AM-GM gibt
$$1+1240s^3\ge3\cdot620^{2/3}s^2\ge210s^2,$$
weil $620^2=384400\ge343000=70^3$ ist. Also ist $1-205s^2+1240s^3\ge5s^2$. Bei $s=0$ steht dort $1$. Damit ist $\Delta^2u_0$ überall positiv.

## (c)
Es sei $\Delta^2u_0>0$ auf $\overline E$ für $u_0=w^2(1-x)^2(7-6x)$. Zeige: Es gibt $u\in C^\infty(\overline E)$ mit $\Delta^2u>0$ auf $\overline E$ und $u=\partial_\nu u=0$ auf $\partial E$, das in $E$ das Vorzeichen wechselt.

### Tipp
$u_0$ ist in $E$ positiv, verschwindet aber an einer Stelle des Randes schneller als nötig. Ziehe etwas Kleines ab.

### Lösung
Setze $u=u_0-\varepsilon w^2$ mit $\varepsilon>0$. Es ist $\Delta^2w^2=24+400+15000=15424$. Weil $\Delta^2u_0$ auf dem Kompaktum $\overline E$ ein positives Minimum hat, ist $\Delta^2u>0$ für kleines $\varepsilon$. Die Randbedingungen gelten wegen des Faktors $w^2$. Es ist
$$u=w^2\big((1-x)^2(7-6x)-\varepsilon\big).$$
Im Punkt $(0,0)$ ist das positiv für $\varepsilon<7$, und nahe der Spitze $(1,0)$ ist es negativ.

## (d)
Sei $G_E$ die Green-Funktion von $\Delta^2$ auf $E$ mit $u=\partial_\nu u=0$, also
$$u(z)=\int_EG_E(z,z')\,\Delta^2u(z')\,dz'$$
für alle $u\in C^4(\overline E)$ mit diesen Randbedingungen. Benutze, dass es so ein $u$ mit $\Delta^2u>0$ gibt, das in $E$ das Vorzeichen wechselt. Zeige, dass $G_E$ das Vorzeichen wechselt.

### Lösung
Sei $u(z)<0$. Wäre $G_E(z,\cdot)\ge0$, dann wäre das Integral rechts nicht negativ. Also ist $G_E(z,z')<0$ für gewisse $z'$. Genauso gibt ein Punkt mit $u(z)>0$ positive Werte.

Ganz schlimm wird es nicht: Auf glatten Gebieten ist die Green-Funktion höchstens um $C\,d(z)^2d(z')^2$ negativ, wobei $d$ der Abstand zum Rand ist (Dall'Acqua, Meister und Sweers für $n=2$, Grunau und Robert für $n\ge3$, [arXiv:0705.3301](https://arxiv.org/abs/0705.3301)).

## (e)
Warum funktioniert das Argument nicht auf der Kreisscheibe $B$? Zeige: Ist $u\in C^4(\overline B)$ mit $\Delta^2u>0$ und $u=\partial_\nu u=0$ auf $\partial B$, dann kann $\frac u{(1-|z|^2)^2}$ in keinem Randpunkt gegen $0$ gehen. Benutzen darfst du
$$u(z)\ge c\,(1-|z|^2)^2$$
mit $c=\frac1{128\pi}\int_B\Delta^2u(z')\,(1-|z'|^2)^2dz'$.

### Lösung
Wegen $\Delta^2u>0$ ist $c>0$, also ist $\frac u{(1-|z|^2)^2}$ von unten durch eine positive Konstante beschränkt.

Auf der Ellipse ist dagegen $\frac{u_0}{w^2}=(1-x)^2(7-6x)$, und das ist in $(1,0)$ null. An dieser Stelle versagt auf $E$ schon das Gegenstück zum Lemma von Hopf, und deshalb genügt danach eine kleine Störung.
