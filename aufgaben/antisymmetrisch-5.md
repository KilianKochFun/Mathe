---
titel: Wenn Antisymmetrie nicht reicht
reihe: Antisymmetrische Potentiale
nummer: 5
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: lang
---
Kritische Punkte der Energie $\int|\nabla u|^n$ für Abbildungen $u:\mathbb R^n\supset B\to\mathcal N\subset\mathbb R^N$ in eine Mannigfaltigkeit lösen ein System der Form
$$-\operatorname{div}\big(|\nabla u|^{n-2}\nabla u_i\big)=\sum_{j=1}^N\Omega_{ij}\cdot|\nabla u|^{n-2}\nabla u_j$$
mit $\Omega_{ij}=-\Omega_{ji}\in L^n(B;\mathbb R^n)$. Für $n=2$ sind Lösungen immer stetig. Rivière fragte, ob das auch für $n\ge3$ stimmt. Martino und Schikorra zeigten 2026: nein ([arXiv:2608.23105](https://arxiv.org/abs/2608.23105), Theorem 1.2). Die Abbildung $u$ unten ist aus dem Paper. Das Potential $\Omega$ wird hier anders gebaut als dort, nämlich mit dem Lemma aus (a).

Sei $n\ge3$, $B\subset\mathbb R^n$ die offene Einheitskugel und $x\in B\setminus\{0\}$. Schreibe
$$r=|x|,\qquad\theta=\frac x{|x|},\qquad t=\log\frac er\ge1.$$
Das Gegenbeispiel ist $u:B\setminus\{0\}\to\mathbb R^{n+2}$,
$$u(x)=\Big(\cos(2\sqrt t),\ \sin(2\sqrt t),\ \frac1t\,\theta\Big).$$
$\partial_tu$ ist die Ableitung nach $t$ bei festem $\theta$, und $\nabla'$ ist der Anteil des Gradienten senkrecht zu $\theta$. Weil $\partial_rt=-\frac1r$ ist, gilt
$$\nabla u_i=-\frac1r\,\partial_tu_i\,\theta+\nabla'u_i.$$
Benutzen darfst du $\sum_{k=1}^n|\nabla'\theta_k|^2=\frac{n-1}{r^2}$. $C$ hängt nur von $n$ ab.

## (a)
Seien $F\in\mathbb R^N$ und $X_i,Y_i\in\mathbb R^n$ für $1\le i\le N$ mit
$$\begin{aligned}
\sum_jX_j\cdot Y_j&=1,\\[2pt]
Y_i\cdot\sum_jF_jX_j&=0\quad\text{für alle }i.
\end{aligned}$$
Zeige: $\Omega_{ij}=F_iY_j-F_jY_i$ ist antisymmetrisch, und es ist
$$\sum_j\Omega_{ij}\cdot X_j=F_i,\qquad|\Omega|\le\sqrt2\,|F|\,|Y|.$$

### Lösung
Die Antisymmetrie sieht man direkt. Einsetzen gibt
$$\begin{aligned}
\sum_j\Omega_{ij}\cdot X_j={}&F_i\sum_jY_j\cdot X_j\\[2pt]
&-Y_i\cdot\sum_jF_jX_j=F_i.
\end{aligned}$$
Außerdem ist
$$\begin{aligned}
|\Omega|^2&=2|F|^2|Y|^2-2\,\Big|\sum_iF_iY_i\Big|^2\\[2pt]
&\le2|F|^2|Y|^2.
\end{aligned}$$

Beispiel: Für $|u|=1$, $F=|\nabla u|^2u$, $X_i=\nabla u_i$ und $Y_i=\frac{\nabla u_i}{|\nabla u|^2}$ ist das die Formel $\Omega_{ij}=u_i\nabla u_j-u_j\nabla u_i$ aus Aufgabe 1.

## (b)
Zeige: $u$ ist beschränkt, lässt sich nicht stetig in $0$ fortsetzen, und es ist
$$|\nabla u|^2=\frac1{r^2}\Big(\frac1t+\frac{n-1}{t^2}+\frac1{t^4}\Big).$$
Zeige weiter $u\in W^{1,n}(B)$. Was passiert für $n=2$?

### Tipp
Mit $dx=r^{n-1}\,dr\,d\theta$ und $dt=-\frac{dr}r$ wird aus $\int_Br^{-n}(\dots)\,dx$ ein Integral über $t\in(1,\infty)$.

### Ergebnis
Für $n=2$ ist $\int_B|\nabla u|^2=\infty$.

### Lösung
Es ist $|u|^2=1+\frac1{t^2}\le2$. Für $x\to0$ geht $2\sqrt t\to\infty$, also läuft $(u_1,u_2)$ unendlich oft um den Einheitskreis und hat keinen Grenzwert.

Aus
$$\partial_tu=\Big(-\frac{\sin(2\sqrt t)}{\sqrt t},\ \frac{\cos(2\sqrt t)}{\sqrt t},\ -\frac\theta{t^2}\Big)$$
folgt $|\partial_tu|^2=\frac1t+\frac1{t^4}$. Der Anteil senkrecht zu $\theta$ kommt nur von $\frac1t\theta$ und gibt $\frac{n-1}{r^2t^2}$. Damit ist
$$\int_B|\nabla u|^n\le C\int_1^\infty t^{-\frac n2}\,dt,$$
und das ist für $n\ge3$ endlich. Der Punkt $0$ hat $n$-Kapazität null, also ist der klassische Gradient auch der schwache. Für $n=2$ divergiert das Integral, weil $|\nabla u|^2\ge\frac1{r^2t}$ ist.

## (c)
Auf $B\setminus\{0\}$ sei $F$ definiert durch
$$-\operatorname{div}\big(|\nabla u|^{n-2}\nabla u\big)=|\nabla u|^{n-2}F.$$
Setze $G(t)=\frac1t+\frac{n-1}{t^2}+\frac1{t^4}$, also $|\nabla u|^2=\frac{G(t)}{r^2}$. Zeige
$$\begin{aligned}
F=-\frac1{r^2}\Big(&\partial_t^2u+\frac{n-2}2\,\frac{G'}G\,\partial_tu\\[2pt]
&-(n-1)\Big(0,0,\frac\theta t\Big)\Big).
\end{aligned}$$

### Tipp
Die Funktionen $\theta_k$ sind Kugelflächenfunktionen: $\Delta\theta_k=-\frac{n-1}{r^2}\theta_k$. Der Fluss in Richtung $\theta$ ist $-r^{1-n}G^{\frac{n-2}2}\,\partial_tu$.

### Lösung
Es ist $|\nabla u|^{n-2}=r^{2-n}G^{\frac{n-2}2}$. In Richtung $\theta$ hat $|\nabla u|^{n-2}\nabla u$ die Komponente $-r^{1-n}G^{\frac{n-2}2}\partial_tu$. Mit $\partial_r=-\frac1r\partial_t$ trägt sie zur Divergenz bei:
$$\begin{aligned}
&\frac1{r^{n-1}}\,\partial_r\Big(-G^{\frac{n-2}2}\,\partial_tu\Big)\\[2pt]
&\ =r^{-n}\,\partial_t\Big(G^{\frac{n-2}2}\,\partial_tu\Big)\\[2pt]
&\ =\frac{|\nabla u|^{n-2}}{r^2}\Big(\partial_t^2u+\frac{n-2}2\frac{G'}G\,\partial_tu\Big).
\end{aligned}$$
Der Anteil senkrecht zu $\theta$ gibt $|\nabla u|^{n-2}\cdot\frac1t\Delta\theta_k$ in den letzten $n$ Komponenten, weil der Vorfaktor nur von $r$ abhängt. Das Minus vor der Divergenz macht daraus die Formel für $F$.

## (d)
Es sei
$$\begin{aligned}
F=-\frac1{r^2}\Big(&\partial_t^2u+\frac{n-2}2\,\frac{G'}G\,\partial_tu\\[2pt]
&-(n-1)\Big(0,0,\frac\theta t\Big)\Big)
\end{aligned}$$
mit $G(t)=\frac1t+\frac{n-1}{t^2}+\frac1{t^4}$, und $e=\frac{\partial_tu}{|\partial_tu|}$. Zeige
$$|F|\le\frac C{r^2\,t},\qquad|F\cdot e|\le\frac C{r^2\,t^{3/2}}.$$

### Tipp
$\partial_t^2u\cdot e=\partial_t|\partial_tu|$. Für eine Summe von Termen $t^{-k}$ mit $k\le4$ und positiven Koeffizienten ist die Ableitung höchstens $\frac4t$ mal die Summe.

### Lösung
Nach dem Tipp ist $|\frac{G'}G|\le\frac4t$, und wegen $|\partial_tu|^2=\frac1t+\frac1{t^4}$ genauso
$$\big|\partial_t|\partial_tu|\big|\le\frac2t\,|\partial_tu|\le\frac C{t^{3/2}}.$$

Zu $|F|$: Beim zweiten Ableiten von $(\cos(2\sqrt t),\sin(2\sqrt t))$ entsteht $-\frac1t(\cos(2\sqrt t),\sin(2\sqrt t))$ und ein Term der Größe $t^{-3/2}$. Alle übrigen Terme sind höchstens $\frac Ct$.

Zu $F\cdot e$: Der große Term $-\frac1t(\cos,\sin)$ steht senkrecht auf $e$. Es bleiben
$$\partial_t|\partial_tu|\quad\text{und}\quad\frac{n-2}2\frac{G'}G\,|\partial_tu|,$$
beide höchstens $Ct^{-3/2}$, und
$$\Big(0,0,\frac\theta t\Big)\cdot e=-\frac1{t^3\,|\partial_tu|},$$
was höchstens $t^{-5/2}$ ist.

## (e)
Es sei $-\operatorname{div}(|\nabla u|^{n-2}\nabla u)=|\nabla u|^{n-2}F$ auf $B\setminus\{0\}$ mit
$$|F|\le\frac C{r^2\,t},\qquad|F\cdot e|\le\frac C{r^2\,t^{3/2}}$$
und $e=\frac{\partial_tu}{|\partial_tu|}$.
Die letzten $n$ Komponenten von $F$ und $e$ sind Vielfache von $\theta$. Konstruiere ein antisymmetrisches $\Omega\in L^n(B)$ mit
$$\begin{aligned}
&-\operatorname{div}\big(|\nabla u|^{n-2}\nabla u_i\big)\\[2pt]
&\ =\sum_j\Omega_{ij}\cdot|\nabla u|^{n-2}\nabla u_j
\end{aligned}$$
auf ganz $B$ im Distributionssinn. Benutzen darfst du das Lemma aus (a): Ist $\sum_jX_j\cdot Y_j=1$ und $Y_i\cdot\sum_jF_jX_j=0$, dann löst $\Omega_{ij}=F_iY_j-F_jY_i$ die Gleichung $\sum_j\Omega_{ij}\cdot X_j=F_i$, und $|\Omega|\le\sqrt2|F||Y|$.

### Tipp
Zerlege $F$ in $(F\cdot e)e$ und den Rest. Nimm für den Rest $Y=\frac{\nabla u}{|\nabla u|^2}$ und für $(F\cdot e)e$ ein $Y$, das nur $\nabla'u$ enthält.

### Ergebnis
$|\Omega|\le\frac C{|x|\sqrt{\log(e/|x|)}}$. Das liegt in $L^n(B)$ genau für $n\ge3$.

### Lösung
Setze $X_i=\nabla u_i=-\frac1r\partial_tu_i\,\theta+\nabla'u_i$. Sind die letzten $n$ Komponenten eines Vektors $V\in\mathbb R^{n+2}$ ein Vielfaches von $\theta$, dann ist $\sum_iV_i\nabla'u_i=0$, denn $\sum_k\theta_k\nabla'\theta_k=\frac12\nabla'|\theta|^2=0$.

**Rest** $F-(F\cdot e)e$. Er steht senkrecht auf $\partial_tu$, also ist hier sogar $\sum_jF_jX_j=0$. Mit $Y_i=\frac{\nabla u_i}{|\nabla u|^2}$ ist $|Y|=\frac1{|\nabla u|}\le r\sqrt t$.

**Anteil** $(F\cdot e)e$. Hier ist $\sum_jF_jX_j$ ein Vielfaches von $\theta$. Mit $Y_i=\frac{\nabla'u_i}{|\nabla'u|^2}$ steht jedes $Y_i$ senkrecht darauf, und $|Y|=\frac1{|\nabla'u|}=\frac{r\,t}{\sqrt{n-1}}$.

Die Summe $\Omega$ der beiden Potentiale ist antisymmetrisch und löst die Gleichung in $B\setminus\{0\}$. Nach dem Lemma ist
$$|\Omega|\le\frac C{r^2t}\,r\sqrt t+\frac C{r^2t^{3/2}}\,r\,t\le\frac C{r\sqrt t},$$
und wie in (b) ist $\int_B(r\sqrt t)^{-n}dx=C\int_1^\infty t^{-\frac n2}dt<\infty$.

**Die Gleichung über $0$ hinweg.** Beim partiellen Integrieren auf $B\setminus B_\delta(0)$ bleibt ein Randterm, der höchstens
$$C\,\|\varphi\|_\infty\,\delta^{n-1}\big(\delta\sqrt{\log(e/\delta)}\,\big)^{1-n}\to0$$
ist. Beide Seiten der Gleichung sind integrierbar, weil $\nabla u,\Omega\in L^n(B)$ sind.

Damit ist $u\in W^{1,n}\cap L^\infty$ eine unstetige Lösung mit antisymmetrischem $\Omega\in L^n$. Für $n=2$ liegen $\nabla u$ und $\Omega$ gerade nicht mehr in $L^2$, wie es nach Aufgabe 4 sein muss.
