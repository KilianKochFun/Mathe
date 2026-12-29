---
titel: Jede ganze Zahl kommt vor
reihe: Hopf-Invariante
nummer: 3
studium: Master
gebiet: Geometrie und Topologie
thema: Topologie
umfang: mittel
---
Sei $\omega$ die Flächenform auf $\mathbb S^2$ mit $\int_{\mathbb S^2}\omega=4\pi$. Für $m:\mathbb S^3\to\mathbb S^2$ und eine $1$-Form $\alpha$ mit $d\alpha=m^*\omega$ ist
$$Q[m]=\frac1{16\pi^2}\int_{\mathbb S^3}\alpha\wedge d\alpha$$
die Hopf-Invariante. Sie ändert sich unter Homotopien nicht. Die Formel gilt auch für Lipschitz-Abbildungen, das darfst du benutzen.

Auf $\mathbb S^3\subset\mathbb C^2$ nehmen wir Koordinaten
$$(z,w)=(\cos s\,e^{ia},\ \sin s\,e^{ib})$$
mit $s\in[0,\frac\pi2]$ und $a,b\in[0,2\pi)$. Die Orientierung von $\mathbb S^3$ als Rand der Kugel in $\mathbb C^2$ ist $-ds\wedge da\wedge db$. Auf $\mathbb S^2$ ist $\omega=\sin\vartheta\,d\vartheta\wedge d\chi$ in den Koordinaten $(\sin\vartheta\,e^{i\chi},\cos\vartheta)$.

## (a)
Sei $h(z,w)=(2z\bar w,|z|^2-|w|^2)$ die Hopf-Abbildung. Zeige
$$h^*\omega=-d(\cos2s)\wedge(da-db)$$
und dass $\alpha=-(1+\cos2s)\,da-(1-\cos2s)\,db$ eine glatte $1$-Form auf ganz $\mathbb S^3$ mit $d\alpha=h^*\omega$ ist.

### Tipp
Wo sind $da$ und $db$ nicht definiert? Drücke $|z|^2da$ durch $z$ aus.

### Lösung
Es ist $h=(\sin2s\,e^{i(a-b)},\cos2s)$, also $\vartheta=2s$ und $\chi=a-b$. Mit $\omega=-d(\cos\vartheta)\wedge d\chi$ folgt die erste Formel, und Ableiten von $\alpha$ gibt $d\alpha=h^*\omega$.

$da$ ist für $z=0$ nicht definiert und $db$ für $w=0$. Aber $1+\cos2s=2|z|^2$, $1-\cos2s=2|w|^2$ und $|z|^2da=\operatorname{Im}(\bar z\,dz)$. Also ist
$$\alpha=-2\operatorname{Im}\big(\bar z\,dz+\bar w\,dw\big)$$
überall glatt.

## (b)
Berechne $Q[h]$ für die Hopf-Abbildung $h$ mit
$$\begin{aligned}
\alpha&=-(1+\cos2s)\,da-(1-\cos2s)\,db,\\[2pt]
d\alpha&=-d(\cos2s)\wedge(da-db).
\end{aligned}$$

### Ergebnis
$$Q[h]=1.$$

### Lösung
Ausmultiplizieren gibt
$$\begin{aligned}
\alpha\wedge d\alpha&=2\,d(\cos2s)\wedge da\wedge db\\[2pt]
&=4\sin2s\;(-ds\wedge da\wedge db).
\end{aligned}$$
Das ist positiv orientiert, und
$$\begin{aligned}
\int_{\mathbb S^3}\alpha\wedge d\alpha&=4\pi^2\int_0^{\pi/2}4\sin2s\,ds\\[2pt]
&=16\pi^2.
\end{aligned}$$
Insbesondere ist $h$ nicht zusammenziehbar.

## (c)
Seien $p,q\in\mathbb Z$ und
$$m_{p,q}=\big(\sin2s\;e^{i(pa-qb)},\ \cos2s\big).$$
Zeige, dass $m_{p,q}$ auf $\mathbb S^3$ wohldefiniert und stetig ist, und berechne $Q[m_{p,q}]$.

### Tipp
Ändere $\alpha$ aus der Hopf-Abbildung: $p$ vor $da$ und $q$ vor $db$.

### Ergebnis
$$Q[m_{p,q}]=p\,q.$$

### Lösung
$e^{ia}$ fehlt nur bei $z=0$ und $e^{ib}$ nur bei $w=0$. Dort ist $\sin2s=0$, also ist $m_{p,q}$ stetig und sogar Lipschitz. Mit
$$\begin{aligned}
\alpha={}&-p(1+\cos2s)\,da\\[2pt]
&-q(1-\cos2s)\,db
\end{aligned}$$
ist $d\alpha=-d(\cos2s)\wedge(p\,da-q\,db)=m_{p,q}^*\omega$. Beim Ausmultiplizieren kommt aus beiden Summanden der Faktor $pq$ heraus:
$$\alpha\wedge d\alpha=2pq\;d(\cos2s)\wedge da\wedge db.$$
Der Rest ist die Rechnung für $p=q=1$.

## (d)
Benutze $Q[m_{p,q}]=pq$ und folgere, dass es zu jedem $k\in\mathbb Z$ eine Abbildung $\mathbb S^3\to\mathbb S^2$ mit $Q=k$ gibt. Schreibe außerdem $m_{n,n}$ als $g\circ h$ mit $g:\mathbb S^2\to\mathbb S^2$. Welchen Grad hat $g$, und welche allgemeine Regel für $Q[g\circ h]$ passt dazu?

### Ergebnis
$g$ hat Grad $n$, und die Regel ist $Q[g\circ h]=(\deg g)^2\,Q[h]$.

### Lösung
$m_{k,1}$ hat $Q=k$. Abbildungen mit verschiedenem $Q$ sind nicht homotop, es gibt also unendlich viele Homotopieklassen. Umgekehrt sind zwei Abbildungen mit gleichem $Q$ immer homotop, das heißt $\pi_3(\mathbb S^2)\cong\mathbb Z$.

Es ist $m_{n,n}=g\circ h$ mit $g(\sin\vartheta\,e^{i\chi},\cos\vartheta)=(\sin\vartheta\,e^{in\chi},\cos\vartheta)$. Diese Abbildung wickelt $\mathbb S^2$ genau $n$-mal um die Achse, hat also Grad $n$, und $Q[m_{n,n}]=n^2$.
