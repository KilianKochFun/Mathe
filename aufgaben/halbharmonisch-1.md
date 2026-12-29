---
titel: Energie und Grad
reihe: Halbharmonische Abbildungen
nummer: 1
studium: Forschung
gebiet: Differentialgleichungen
thema: Variationsrechnung
umfang: kurz
---
Diese Reihe handelt von Abbildungen $\mathbb S^1\to\mathbb S^1$ mit möglichst kleiner $\dot H^{1/2}$-Energie. Kritische Punkte heißen halbharmonisch (Da Lio und Rivière 2011). Der Zielpunkt ist der Stabilitätssatz von Deng, Sun und Wei ([arXiv:2107.08521](https://arxiv.org/abs/2107.08521)). Der zugehörige Fluss ist Thema bei Koch und Melcher ([arXiv:2504.06933](https://arxiv.org/abs/2504.06933)).

Für $u:\mathbb S^1\to\mathbb C$ mit $u(e^{i\varphi})=\sum_{k\in\mathbb Z}\hat u_ke^{ik\varphi}$ sei
$$E(u)=\sum_{k\in\mathbb Z}|k|\,|\hat u_k|^2.$$
$H^{1/2}(\mathbb S^1;\mathbb S^1)$ besteht aus allen $u$ mit $E(u)<\infty$ und $|u|=1$ fast überall. Ein glattes $u:\mathbb S^1\to\mathbb S^1$ schreibt man als $u(e^{i\varphi})=e^{i\alpha(\varphi)}$ mit glattem $\alpha:[0,2\pi]\to\mathbb R$. Der Grad ist $\deg u=\frac{\alpha(2\pi)-\alpha(0)}{2\pi}$.

## (a)
Zeige für glattes $u:\mathbb S^1\to\mathbb S^1$
$$\deg u=\sum_{k\in\mathbb Z}k\,|\hat u_k|^2.$$

### Tipp
Berechne $\bar u\,\partial_\varphi u$.

### Lösung
Es ist $\bar u\,\partial_\varphi u=i\alpha'$, also mit Parseval
$$\begin{aligned}
\deg u&=\frac1{2\pi i}\int_0^{2\pi}\bar u\,\partial_\varphi u\,d\varphi\\[2pt]
&=\sum_{k\in\mathbb Z}k\,|\hat u_k|^2.
\end{aligned}$$

## (b)
Benutze $\deg u=\sum_kk|\hat u_k|^2$ und zeige
$$E(u)-\deg u=2\sum_{k<0}|k|\,|\hat u_k|^2.$$
Folgere $E(u)\ge|\deg u|$.

### Tipp
Was ist $|k|-k$?

### Lösung
$|k|-k$ ist $0$ für $k\ge0$ und $2|k|$ für $k<0$. Das ist die Formel, und sie gibt $E(u)\ge\deg u$. Genauso ist $E(u)+\deg u=2\sum_{k>0}k|\hat u_k|^2\ge0$.

## (c)
Für $u\in H^{1/2}(\mathbb S^1;\mathbb S^1)$ definiert man $\deg u=\sum_kk|\hat u_k|^2$. Zeige, dass auch das immer eine ganze Zahl ist.

Benutzen darfst du: Glatte Abbildungen $\mathbb S^1\to\mathbb S^1$ liegen dicht in $H^{1/2}(\mathbb S^1;\mathbb S^1)$.

### Tipp
Zeige, dass der Grad in der $H^{1/2}$-Norm stetig ist.

### Lösung
Mit Cauchy–Schwarz ist
$$\begin{aligned}
&|\deg u-\deg v|\\[2pt]
&\ \le\sum_k|k|\,|\hat u_k-\hat v_k|\,\big(|\hat u_k|+|\hat v_k|\big)\\[2pt]
&\ \le\sqrt{E(u-v)}\,\big(\sqrt{E(u)}+\sqrt{E(v)}\big).
\end{aligned}$$
Ist $u$ Grenzwert glatter $u_n$, dann ist $\deg u$ also Grenzwert ganzer Zahlen und damit ganz.

Diese Idee geht viel weiter: Brezis und Nirenberg (1995) erklären den Grad sogar für Abbildungen in VMO.

## (d)
Zeige
$$\begin{aligned}
&4\pi^2\,E(u)\\[2pt]
&=\int_0^{2\pi}\!\!\int_0^{2\pi}\frac{|u(e^{i\varphi})-u(e^{i\psi})|^2}{|e^{i\varphi}-e^{i\psi}|^2}\,d\varphi\,d\psi.
\end{aligned}$$

### Tipp
Setze $\varphi=\psi+h$ und integriere zuerst über $\psi$. Dann hilft $\frac{e^{ikh}-1}{e^{ih}-1}=\sum_{j=0}^{k-1}e^{ijh}$.

### Lösung
Parseval in $\psi$ gibt für festes $h$
$$\begin{aligned}
&\int_0^{2\pi}|u(e^{i(\psi+h)})-u(e^{i\psi})|^2\,d\psi\\[2pt]
&\qquad=2\pi\sum_k|e^{ikh}-1|^2\,|\hat u_k|^2.
\end{aligned}$$
Für $k>0$ ist nach dem Tipp und noch einmal Parseval
$$\int_0^{2\pi}\Big|\frac{e^{ikh}-1}{e^{ih}-1}\Big|^2dh=2\pi k,$$
und für $k<0$ kommt $2\pi|k|$ heraus. Zusammen ist das Doppelintegral $4\pi^2E(u)$.
