---
titel: Der Stabilitätssatz
reihe: Halbharmonische Abbildungen
nummer: 4
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: lang
---
Für $u:\mathbb S^1\to\mathbb C$ mit Fourier-Koeffizienten $\hat u_k$ sei $E(u)=\sum_k|k||\hat u_k|^2$. Ist $E(u)<\infty$ und $|u|=1$ fast überall, dann ist $\deg u=\sum_kk|\hat u_k|^2\in\mathbb Z$ und $E(u)\ge|\deg u|$.

Möbiusabbildungen sind hier die Abbildungen
$$\phi(z)=c\,\frac{z+a}{1+\bar az},\qquad|a|<1,\ |c|=1.$$
Sie haben Grad $1$ und Energie $1$. Diese Aufgabe zeigt: Hat $u$ Grad $1$ und fast Energie $1$, dann liegt $u$ nahe an einer Möbiusabbildung. Der Satz stammt von Deng, Sun und Wei ([arXiv:2107.08521](https://arxiv.org/abs/2107.08521), Theorem 1.3). Das Gegenstück für $\mathbb S^2$ ist von Bernand-Mantel, Muratov und Simon ([arXiv:1912.09854](https://arxiv.org/abs/1912.09854)).

## (a)
Sei $w:\mathbb S^1\to\mathbb S^1$ mit $\deg w=1$, $\hat w_0=0$ und $E(w)=1+\delta$. Zeige
$$\sum_{k<0}|k||\hat w_k|^2=\frac\delta2,\qquad\sum_{k\ge2}k|\hat w_k|^2\le2\delta.$$

### Tipp
Für die zweite Ungleichung: Vergleiche $\sum_{k>0}k|\hat w_k|^2$ mit $\sum_{k>0}|\hat w_k|^2$.

### Lösung
Aus $E(w)-\deg w=2\sum_{k<0}|k||\hat w_k|^2$ folgt die erste Formel, und aus $E(w)+\deg w$ genauso
$$\sum_{k>0}k|\hat w_k|^2=1+\frac\delta2.$$
Sei $N=\sum_{k<0}|\hat w_k|^2\le\frac\delta2$. Wegen $|w|=1$ und $\hat w_0=0$ ist $\sum_{k>0}|\hat w_k|^2=1-N$. Die Differenz ist
$$\sum_{k\ge2}(k-1)|\hat w_k|^2=\frac\delta2+N\le\delta.$$
Für $k\ge2$ ist $k\le2(k-1)$.

## (b)
Sei $w:\mathbb S^1\to\mathbb S^1$ mit $\deg w=1$, $\hat w_0=0$ und $E(w)=1+\delta$. Finde eine Konstante $C$, die nicht von $w$ abhängt, sodass es immer ein $|c|=1$ gibt mit
$$E(w-cz)\le C\delta.$$

Benutzen darfst du
$$\begin{aligned}
&\sum_{k<0}|k||\hat w_k|^2=\frac\delta2,\\[2pt]
&\sum_{k\ge2}(k-1)|\hat w_k|^2\le\delta,\quad\sum_{k\ge2}k|\hat w_k|^2\le2\delta.
\end{aligned}$$

### Tipp
Wähle $c$ in Richtung von $\hat w_1$. Wie weit ist $|\hat w_1|$ von $1$ entfernt?

### Ergebnis
Zum Beispiel $C=4$.

### Lösung
Für jedes $c$ ist
$$\begin{aligned}
E(w-cz)={}&\sum_{k\neq0,1}|k||\hat w_k|^2+|\hat w_1-c|^2\\[2pt]
\le{}&\frac52\,\delta+|\hat w_1-c|^2.
\end{aligned}$$
Wähle $|c|=1$ mit $\hat w_1=|\hat w_1|c$. Aus $\sum_k|\hat w_k|^2=1$ folgt
$$\begin{aligned}
|\hat w_1-c|^2&=(1-|\hat w_1|)^2\le1-|\hat w_1|^2\\[2pt]
&=\sum_{k\neq0,1}|\hat w_k|^2\le\frac\delta2+\delta.
\end{aligned}$$
Zusammen sind das $4\delta$.

**Zur Konstante.** Bei Deng, Sun und Wei steht im fertigen Satz $C=36$. Dieser Beweis kommt mit $C=4$ aus.

## (c)
Sei $u:\mathbb S^1\to\mathbb S^1$ glatt mit $\deg u=1$. Zeige: Es gibt eine Möbiusabbildung $\phi$ mit
$$E(u-\phi)\le C\,\big(E(u)-1\big),$$
wobei $C$ nicht von $u$ abhängt.

Benutzen darfst du:

- Es gibt eine Möbiusabbildung $\Phi$, für die $u\circ\Phi$ Mittelwert $0$ hat.
- $E(v\circ\Phi)=E(v)$ für alle $v:\mathbb S^1\to\mathbb C$, und $\deg(u\circ\Phi)=\deg u$.
- Für $\deg w=1$ und $\hat w_0=0$ gibt es $|c|=1$ mit $E(w-cz)\le C(E(w)-1)$, und $C$ hängt nicht von $w$ ab.

### Tipp
Setze $w=u\circ\Phi$ und gehe am Ende zurück.

### Lösung
Für $w=u\circ\Phi$ ist $\hat w_0=0$, $\deg w=1$ und $E(w)=E(u)$. Also gibt es $c$ mit $E(w-cz)\le C(E(u)-1)$. Mit $\phi=c\,\Phi^{-1}$ ist $w-cz=(u-\phi)\circ\Phi$, und die Invarianz gibt
$$E(u-\phi)=E(w-cz)\le C\,(E(u)-1).$$
Auch $c\,\Phi^{-1}$ ist eine Möbiusabbildung. Es ist dasselbe $C$ wie für Mittelwert $0$, also geht $C=4$ (bei Deng, Sun und Wei $36$).

## (d)
Zeige für alle $u\in H^{1/2}(\mathbb S^1;\mathbb S^1)$ mit $\deg u=1$
$$\inf_\phi E(u-\phi)\le C\,\big(E(u)-1\big),$$
wobei $\phi$ über alle Möbiusabbildungen läuft und $C$ nicht von $u$ abhängt.

Benutzen darfst du: Für glatte $u$ gilt das. Glatte Abbildungen liegen dicht, und $\deg$ ist stetig in $H^{1/2}(\mathbb S^1;\mathbb S^1)$.

### Tipp
$\sqrt{E(\cdot)}$ ist eine Halbnorm.

### Lösung
Seien $u_n$ glatt mit $E(u_n-u)\to0$. Der Grad ist stetig und ganzzahlig, also $\deg u_n=1$ für große $n$. Es gibt $\phi_n$ mit $E(u_n-\phi_n)\le C(E(u_n)-1)+\frac1n$, und
$$\begin{aligned}
&\sqrt{E(u-\phi_n)}\\[2pt]
&\ \le\sqrt{E(u-u_n)}\\[2pt]
&\quad\ +\sqrt{C(E(u_n)-1)+\tfrac1n}.
\end{aligned}$$
Die rechte Seite geht gegen $\sqrt{C(E(u)-1)}$. Die Konstante bleibt also dieselbe.

## (e)
Zeige, dass die Ungleichung $\inf_\phi E(u-\phi)\le C\,(E(u)-1)$ für $\deg u=1$ mit einer Konstante $C<2$ falsch ist.

### Tipp
$u(e^{i\varphi})=e^{i\varphi}e^{i\varepsilon\cos2\varphi}$. Welche Frequenzen haben Möbiusabbildungen nahe $z$ in erster Ordnung?

### Lösung
Es ist
$$u=z+\frac{i\varepsilon}2\big(z^3+z^{-1}\big)+O(\varepsilon^2),$$
und mit $E(u)-1=2\sum_{k<0}|k||\hat u_k|^2$ folgt
$$E(u)-1=\frac{\varepsilon^2}2+O(\varepsilon^3).$$

**Der Abstand.** Sei $\phi=\frac{cz+a}{1+\bar acz}$ mit $E(u-\phi)\le2\varepsilon^2$, andere $\phi$ sind uninteressant. Es ist $\hat\phi_1=(1-|a|^2)c$ und $\hat\phi_2=-(1-|a|^2)\bar ac^2$. Aus $\hat u_1=1+O(\varepsilon^2)$ und $\hat u_2=0$ folgt $|a|\le C\varepsilon$. Damit ist $\hat\phi_3=(1-|a|^2)\bar a^2c^3=O(\varepsilon^2)$, und $\hat\phi_{-1}=0$ gilt immer. Also ist
$$\begin{aligned}
E(u-\phi)&\ge3\,|\hat u_3-\hat\phi_3|^2+|\hat u_{-1}|^2\\[2pt]
&=\varepsilon^2+O(\varepsilon^3).
\end{aligned}$$
Der Quotient geht für $\varepsilon\to0$ gegen mindestens $2$. Mit $C=4$ aus dem Stabilitätssatz liegt die beste Konstante also zwischen $2$ und $4$.
