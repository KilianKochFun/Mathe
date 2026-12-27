---
titel: Fredholm-Alternative
reihe: Kompakte Operatoren
nummer: 5
studium: Master
gebiet: Analysis
thema: Funktionalanalysis
umfang: lang
---
Sei $H$ ein unendlichdimensionaler Hilbertraum und $T:H\to H$ kompakt. Riesz–Schauder darfst du hier **nicht** benutzen, denn (c) ist gerade der Kern davon.

Benutzen darfst du: Der Lösungsoperator $S:f\mapsto u$ von $-u''=f$ in $(0,1)$ mit $u(0)=u(1)=0$ ist auf $L^2(0,1)$ kompakt und selbstadjungiert, und $Sf\in H^1_0(0,1)$.

## (a)
Zeige, dass $\ker(1-T)$ endlichdimensional ist.

### Tipp
Was macht $T$ auf diesem Raum?

### Lösung
Auf $\ker(1-T)$ ist $Tx=x$. Wäre der Raum unendlichdimensional, dann gäbe es darin eine unendliche orthonormale Folge $(e_n)$. Sie ist beschränkt, und
$$\|Te_n-Te_m\|=\|e_n-e_m\|=\sqrt2$$
für $n\neq m$. $(Te_n)$ hätte also keine konvergente Teilfolge. Das widerspricht der Kompaktheit.

## (b)
Zeige: Es gibt ein $c>0$ mit
$$\|x-Tx\|\ge c\,\|x\|$$
für alle $x\perp\ker(1-T)$. Folgere, dass das Bild von $1-T$ abgeschlossen ist.

### Tipp
Widerspruch: Nimm $\|x_n\|=1$, $x_n\perp\ker(1-T)$ und $x_n-Tx_n\to0$.

### Lösung
**Abschätzung.** Angenommen, es gibt kein solches $c$. Dann gibt es $x_n\perp\ker(1-T)$ mit $\|x_n\|=1$ und $x_n-Tx_n\to0$. Weil $T$ kompakt ist, konvergiert $Tx_n$ entlang einer Teilfolge gegen ein $x$, und damit auch
$$x_n=(x_n-Tx_n)+Tx_n\to x.$$
Dann ist $\|x\|=1$ und $x\perp\ker(1-T)$, aber auch $x-Tx=0$, also $x\in\ker(1-T)$. Das geht nur für $x=0$, ein Widerspruch.

**Abgeschlossenes Bild.** Sei $x_n-Tx_n\to y$. Zieht man von $x_n$ den Anteil in $\ker(1-T)$ ab, ändert sich $x_n-Tx_n$ nicht. Man darf also $x_n\perp\ker(1-T)$ annehmen. Die Abschätzung für $x_n-x_m$ zeigt, dass $(x_n)$ eine Cauchyfolge ist. Für den Grenzwert $x$ gilt $x-Tx=y$.

## (c)
Zeige: Ist $1-T$ injektiv, dann ist $1-T$ surjektiv.

### Tipp
Angenommen, nicht. Dann sind die Bilder von $(1-T)^n$ eine echt absteigende Kette abgeschlossener Räume. Wähle in jedem einen Einheitsvektor senkrecht auf dem nächsten.

### Lösung
Angenommen, $1-T$ ist injektiv, aber nicht surjektiv. Sei $H_n$ das Bild von $(1-T)^n$, mit $H_0=H$.

**$H_n$ ist abgeschlossen.** Ausmultiplizieren gibt $(1-T)^n=1-\text{(kompakt)}$, also gilt (b).

**Die Kette fällt echt.** Es ist $H_{n+1}\subset H_n$. Wäre $H_{n+1}=H_n$, dann gäbe es zu jedem $x\in H$ ein $y$ mit $(1-T)^nx=(1-T)^{n+1}y$. Weil $1-T$ injektiv ist, folgt $x=(1-T)y$, also wäre $1-T$ surjektiv.

**Widerspruch.** Wähle $x_n\in H_n$ mit $\|x_n\|=1$ und $x_n\perp H_{n+1}$. Für $m>n$ ist
$$\begin{aligned}
Tx_n-Tx_m=x_n-\big[&(1-T)x_n+x_m\\
&-(1-T)x_m\big].
\end{aligned}$$
Die eckige Klammer liegt in $H_{n+1}$, und $x_n$ steht senkrecht darauf. Nach Pythagoras ist $\|Tx_n-Tx_m\|\ge1$. Also hat $(Tx_n)$ keine konvergente Teilfolge, obwohl $(x_n)$ beschränkt ist.

## (d)
Sei $q\in L^\infty(0,1)$ reell. Zeige: Das Randwertproblem
$$\begin{aligned}
&-u''+q\,u=f\ \text{ in }(0,1),\\
&u(0)=u(1)=0
\end{aligned}$$
hat genau dann für jedes $f\in L^2(0,1)$ genau eine schwache Lösung $u\in H^1_0(0,1)$, wenn es für $f=0$ nur die Lösung $u=0$ gibt.

### Tipp
Bring $q\,u$ auf die rechte Seite und wende $S$ an.

### Lösung
Eine Richtung ist klar: Gibt es für jedes $f$ genau eine Lösung, dann für $f=0$ nur $u=0$.

**Umformen.** $u\in H^1_0(0,1)$ ist genau dann schwache Lösung, wenn $u=S(f-qu)$ ist, also
$$u-Tu=Sf\qquad\text{mit }Tu=-S(qu).$$
Umgekehrt liegt jedes $u\in L^2(0,1)$, das diese Gleichung erfüllt, automatisch in $H^1_0(0,1)$, weil $S$ dorthin abbildet. $T$ ist kompakt auf $L^2(0,1)$, denn $u\mapsto qu$ ist beschränkt und $S$ kompakt.

**Alternative.** Gibt es für $f=0$ nur $u=0$, dann ist $1-T$ injektiv. Nach (c) ist $1-T$ auch surjektiv, also hat $u-Tu=Sf$ für jedes $f$ genau eine Lösung.

Aus der Eindeutigkeit folgt hier also die Existenz.

## (e)
Finde eine Konstante $q$, für die
$$\begin{aligned}
&-u''+q\,u=f\ \text{ in }(0,1),\\
&u(0)=u(1)=0
\end{aligned}$$
nicht für jedes $f\in L^2(0,1)$ lösbar ist. Für genau welche $f$ gibt es trotzdem eine Lösung?

### Tipp
Für welches $q$ hat die Gleichung mit $f=0$ eine Lösung $u\neq0$? Danach: Das Bild von $1-T$ ist abgeschlossen, und $T$ ist für konstantes $q$ selbstadjungiert.

### Ergebnis
Zum Beispiel $q=-\pi^2$. Lösbar ist die Gleichung dann genau für
$$\int_0^1f(x)\sin(\pi x)\,dx=0.$$

### Lösung
Für $q=-\pi^2$ löst $\sin(\pi x)$ die Gleichung mit $f=0$, und alle Lösungen davon sind Vielfache. Mit $T=\pi^2S$ ist also $\ker(1-T)$ der Spann von $\sin(\pi x)$.

$T$ ist selbstadjungiert, und nach (b) ist das Bild von $1-T$ abgeschlossen. Also ist
$$\operatorname{Bild}(1-T)=\ker(1-T)^\perp.$$
Die Gleichung $u-Tu=Sf$ ist genau dann lösbar, wenn $Sf$ senkrecht auf $\sin(\pi x)$ steht. Wegen $S\sin(\pi x)=\frac1{\pi^2}\sin(\pi x)$ ist
$$\begin{aligned}
\langle Sf,\sin(\pi x)\rangle&=\langle f,S\sin(\pi x)\rangle\\[4pt]
&=\frac1{\pi^2}\int_0^1f(x)\sin(\pi x)\,dx.
\end{aligned}$$

Genauso geht es für $q=-n^2\pi^2$ mit $\sin(n\pi x)$, und für andere Konstanten ist die Gleichung immer eindeutig lösbar.
