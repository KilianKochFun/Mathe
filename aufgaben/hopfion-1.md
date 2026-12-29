---
titel: Energie und Skalierung
reihe: Hopfionen
nummer: 1
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: mittel
---
Diese Reihe folgt Bacho und Melcher, *Existence and large-field asymptotics of Hopfions in a continuum model of frustrated magnets* ([arXiv:2610.13883](https://arxiv.org/abs/2610.13883)). Die Frage: Gibt es zu jeder Hopf-Invariante $Q=k$ eine Abbildung $\mathbb R^3\to\mathbb S^2$ mit kleinster Energie? Was $Q$ ist, steht in der Reihe Hopf-Invariante. Hier braucht man nur, dass $Q$ ganzzahlig ist und sich unter Homotopien nicht ändert.

Sei $e_3=(0,0,1)$ und $\|\cdot\|$ die Norm in $L^2(\mathbb R^3)$. Zulässig sind alle $m:\mathbb R^3\to\mathbb S^2$ mit $m-e_3\in H^2(\mathbb R^3)$. Für $H>0$ ist die Energie
$$\begin{aligned}
E_H(m)=\frac12\Big(&\|\Delta m\|^2-\|\nabla m\|^2\\[2pt]
&+H\,\|m-e_3\|^2\Big).
\end{aligned}$$

## (a)
Der Gradiententerm ist negativ. Zeige trotzdem
$$\begin{aligned}
E_H(m)=\frac12\Big(&\big\|\Delta m+\tfrac12(m-e_3)\big\|^2\\[2pt]
&+\big(H-\tfrac14\big)\|m-e_3\|^2\Big).
\end{aligned}$$
Folgere für $H>\frac14$: Es gibt $c(H)>0$ mit $E_H(m)\ge c(H)\big(\|\Delta m\|^2+\|m-e_3\|^2\big)$.

### Tipp
$\|\nabla m\|^2=-\langle\Delta m,m-e_3\rangle$.

### Lösung
Ausmultiplizieren gibt $\|\Delta m\|^2+\langle\Delta m,m-e_3\rangle+\frac14\|m-e_3\|^2$, und der mittlere Term ist $-\|\nabla m\|^2$.

Für die Folgerung schreibe $x=\|\Delta m\|$ und $y=\|m-e_3\|$. Dann ist $\|\nabla m\|^2\le xy$, also
$$E_H(m)\ge\frac12\big(x^2-xy+Hy^2\big).$$
Diese quadratische Form ist genau für $H>\frac14$ positiv definit.

## (b)
Sei $0<H<\frac14$. Zeige, dass $E_H$ nicht nach unten beschränkt ist, sogar unter Abbildungen, die sich in $e_3$ zusammenziehen lassen.

### Tipp
Nimm $m=(\varepsilon\varphi,0,\sqrt{1-\varepsilon^2\varphi^2})$ und lass $\varphi$ mit $|\xi|^2=\frac12$ schwingen.

### Lösung
Für $\varphi\in C_c^\infty(\mathbb R^3)$ und das $m$ aus dem Tipp ist
$$\begin{aligned}
E_H(m)=\frac{\varepsilon^2}2\big(&\|\Delta\varphi\|^2-\|\nabla\varphi\|^2\\[2pt]
&+H\|\varphi\|^2\big)+O(\varepsilon^4).
\end{aligned}$$
Auf der Fourier-Seite steht in der Klammer der Faktor $|\xi|^4-|\xi|^2+H$. Bei $|\xi|^2=\frac12$ ist er $H-\frac14<0$. Für $\varphi(x)=\eta(\frac xR)\cos\frac{x_1}{\sqrt2}$ mit $\eta\in C_c^\infty(\mathbb R^3)$, $\eta\neq0$, und großem $R$ ist die Klammer also negativ. Für kleines $\varepsilon$ ist damit $E_H(m)<0$.

Setzt man $N$ solche Störungen weit auseinander, ist die Energie $N$-mal so groß. Für $N\to\infty$ geht sie gegen $-\infty$. Mit $\varepsilon\to0$ zieht sich alles auf $e_3$ zusammen.

## (c)
Sei $m_\lambda(x)=m(\lambda x)$. Berechne $E_H(m_\lambda)$ und folgere: Für jeden Minimierer $m$ von $E_H$ in einer Homotopieklasse gilt
$$\|\Delta m\|^2+\|\nabla m\|^2=3H\,\|m-e_3\|^2.$$

### Tipp
Welche Potenz von $\lambda$ bekommt jeder Term in drei Dimensionen?

### Lösung
Jede Ableitung gibt einen Faktor $\lambda$, das Volumen $\lambda^{-3}$. Also ist
$$\begin{aligned}
E_H(m_\lambda)=\frac12\Big(&\lambda\,\|\Delta m\|^2-\frac1\lambda\,\|\nabla m\|^2\\[2pt]
&+\frac H{\lambda^3}\,\|m-e_3\|^2\Big).
\end{aligned}$$
$m_\lambda$ ist zu $m$ homotop. Für einen Minimierer ist die Ableitung in $\lambda=1$ null, und das ist die Behauptung. Dasselbe Argument von Derrick und Pohozaev zeigt bei Néel-Wänden $\|\theta_0'\|=\|\cos\theta_0\|$.

## (d)
Zeige für jedes zulässige $m$
$$\begin{aligned}
&\inf_{\lambda>0}E_H(m_\lambda)\\[2pt]
&\quad\le\frac23(3H)^{\frac14}\,\|m-e_3\|^{\frac12}\,\|\Delta m\|^{\frac32}.
\end{aligned}$$
Benutzen darfst du
$$E_H(m_\lambda)\le\frac\lambda2\|\Delta m\|^2+\frac H{2\lambda^3}\|m-e_3\|^2.$$

### Tipp
Minimiere die rechte Seite in $\lambda$.

### Lösung
Die rechte Seite ist minimal für $\lambda^4=3H\,\frac{\|m-e_3\|^2}{\|\Delta m\|^2}$. Dort ist der zweite Term ein Drittel des ersten, die Summe also
$$\begin{aligned}
&\frac43\cdot\frac\lambda2\,\|\Delta m\|^2\\[2pt]
&\quad=\frac23(3H)^{\frac14}\,\|m-e_3\|^{\frac12}\,\|\Delta m\|^{\frac32}.
\end{aligned}$$
Das Produkt rechts ändert sich nicht, wenn man $m$ durch $m_\lambda$ ersetzt.
