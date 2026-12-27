---
titel: Schwach wird stark
reihe: Kompakte Operatoren
nummer: 2
studium: Bachelor
gebiet: Analysis
thema: Funktionalanalysis
umfang: mittel
---
Sei $H$ ein separabler, unendlichdimensionaler Hilbertraum und $T:H\to H$ linear und beschränkt. $T$ heißt kompakt, wenn $T$ beschränkte Mengen auf relativ kompakte Mengen abbildet. $x_n\rightharpoonup x$ heißt $\langle x_n,y\rangle\to\langle x,y\rangle$ für alle $y\in H$.

Benutzen darfst du: Jede beschränkte Folge in $H$ hat eine schwach konvergente Teilfolge, und schwach konvergente Folgen sind beschränkt.

## (a)
Sei $T$ kompakt und $x_n\rightharpoonup x$. Zeige $Tx_n\to Tx$ in Norm.

### Tipp
Jede Teilfolge von $(Tx_n)$ hat eine konvergente Teilfolge. Welchen Grenzwert kann sie nur haben?

### Lösung
Es ist $\langle Tx_n,y\rangle=\langle x_n,T^*y\rangle\to\langle x,T^*y\rangle=\langle Tx,y\rangle$, also $Tx_n\rightharpoonup Tx$.

Angenommen, $Tx_n\not\to Tx$. Dann gibt es ein $\varepsilon>0$ und eine Teilfolge mit $\|Tx_n-Tx\|\ge\varepsilon$. Die $x_n$ sind beschränkt und $T$ ist kompakt, also konvergiert eine weitere Teilfolge der $Tx_n$ in Norm. Ihr Grenzwert ist auch ihr schwacher Grenzwert, also $Tx$. Das widerspricht $\|Tx_n-Tx\|\ge\varepsilon$.

## (b)
Zeige die Umkehrung: Folgt aus $x_n\rightharpoonup x$ immer $Tx_n\to Tx$ in Norm, dann ist $T$ kompakt.

### Tipp
Relativ kompakt heißt: Jede Folge in der Menge hat eine konvergente Teilfolge.

### Lösung
Sei $(x_n)$ eine beschränkte Folge. Eine Teilfolge konvergiert schwach gegen ein $x\in H$. Nach Voraussetzung konvergiert $Tx_n$ entlang dieser Teilfolge in Norm.

Jede Folge im Bild einer beschränkten Menge hat also eine konvergente Teilfolge. Das ist die Kompaktheit von $T$.

## (c)
Sei $T$ kompakt. Zeige, dass $T$ seine Norm annimmt: Es gibt ein $x$ mit $\|x\|=1$ und $\|Tx\|=\|T\|$.

### Tipp
Nimm eine Folge mit $\|x_n\|=1$ und $\|Tx_n\|\to\|T\|$.

### Lösung
Für $T=0$ ist nichts zu tun. Sei also $\|T\|>0$ und $\|x_n\|=1$ mit $\|Tx_n\|\to\|T\|$. Eine Teilfolge konvergiert schwach gegen ein $x$, und es ist $\|x\|\le1$, weil
$$\|x\|^2=\lim_n\langle x_n,x\rangle\le\|x\|.$$
Nach (a) ist $\|Tx\|=\lim_n\|Tx_n\|=\|T\|$. Aus
$$\|T\|=\|Tx\|\le\|T\|\,\|x\|$$
folgt $\|x\|\ge1$, also $\|x\|=1$.

Ohne Kompaktheit ist das falsch, zum Beispiel für $(Dx)_k=(1-\frac1k)\,x_k$ auf $\ell^2$.

## (d)
Zeige: $T$ ist genau dann kompakt, wenn $T^*$ kompakt ist.

### Tipp
$\|T^*x\|^2=\langle TT^*x,x\rangle$.

### Lösung
Sei $T$ kompakt und $x_n\rightharpoonup x$. Ersetzt man $x_n$ durch $x_n-x$, darf man $x=0$ annehmen. Dann ist auch $TT^*$ kompakt, und nach (a) gilt $TT^*x_n\to0$. Weil $(x_n)$ beschränkt ist, folgt
$$\begin{aligned}
\|T^*x_n\|^2&=\langle TT^*x_n,x_n\rangle\\[4pt]
&\le\|TT^*x_n\|\,\|x_n\|\to0.
\end{aligned}$$
Nach (b) ist $T^*$ kompakt. Die Umkehrung ist dieselbe Aussage für $T^*$, denn $(T^*)^*=T$.

## (e)
Sei $T$ kompakt. Zeige $\|Te_k\|\to0$ für jede Orthonormalbasis $(e_k)$. Reicht es umgekehrt, wenn $\|Te_k\|\to0$ für **eine** Orthonormalbasis gilt?

### Tipp
Für die Umkehrung: Teile die Basis in Blöcke der Länge $1,2,3,\dots$ und suche eine Projektion.

### Ergebnis
Nein, eine Orthonormalbasis reicht nicht.

### Lösung
Für jedes $y\in H$ ist $\sum_k|\langle e_k,y\rangle|^2=\|y\|^2<\infty$, also $\langle e_k,y\rangle\to0$. Das heißt $e_k\rightharpoonup0$, und (a) gibt $Te_k\to0$.

**Gegenbeispiel.** Teile die Basis in aufeinanderfolgende Blöcke, der $m$-te mit $m$ Vektoren, und setze
$$v_m=\frac1{\sqrt m}\sum_{e_k\text{ in Block }m}e_k.$$
Die $v_m$ sind ein Orthonormalsystem. Sei $P$ die orthogonale Projektion auf den Abschluss ihres Spanns. Liegt $e_k$ in Block $m$, dann ist
$$Pe_k=\langle e_k,v_m\rangle\,v_m=\frac1{\sqrt m}\,v_m.$$
Also ist $\|Pe_k\|=\frac1{\sqrt m}\to0$ für $k\to\infty$. Trotzdem ist $P$ nicht kompakt: Es ist $Pv_m=v_m$, und die orthonormalen $v_m$ haben keine konvergente Teilfolge.
