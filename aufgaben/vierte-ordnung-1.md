---
titel: Was verloren geht
reihe: Vierte Ordnung ohne Maximumprinzip
nummer: 1
studium: Forschung
gebiet: Differentialgleichungen
thema: Partielle Differentialgleichungen
umfang: kurz
---
Für $-\Delta u=f$ mit Nullrandwerten folgt aus $f\ge0$ immer $u\ge0$. Diese Reihe untersucht dieselbe Frage für $\Delta^2u=f$. Die Antwort hängt dort vom Gebiet ab. Ein Überblick steht im Buch von Gazzola, Grunau und Sweers, *Polyharmonic Boundary Value Problems* (2010). Aufgabe 4 führt zu einem Ergebnis von Müller vom Dezember 2026 ([arXiv:2612.05636](https://arxiv.org/abs/2612.05636)).

$\Omega\subset\mathbb R^n$ ist ein beschränktes glattes Gebiet mit äußerer Normale $\nu$, und alle Funktionen sind reellwertig. Bei vierter Ordnung braucht man zwei Randbedingungen:

- **Dirichlet:** $u=\partial_\nu u=0$ auf $\partial\Omega$.
- **Navier:** $u=\Delta u=0$ auf $\partial\Omega$.

## (a)
Sei $B$ die offene Einheitskugel. Finde $u\in C^\infty(\overline B)$ mit $\Delta^2u=0$ in $B$, $u=0$ auf $\partial B$ und $u>0$ in $B$. Warum gibt es das bei $\Delta u=0$ nicht?

### Ergebnis
$u(x)=1-|x|^2$.

### Lösung
$\Delta u=-2n$ ist konstant, also ist $\Delta^2u=0$. Die Funktion hat ein striktes Maximum im Inneren. Eine harmonische Funktion mit Nullrandwerten ist nach dem Maximumprinzip null.

## (b)
Sei $u\in C^4(\overline\Omega)$ mit $\Delta^2u\ge0$ in $\Omega$. Zeige: Mit Navier-Randbedingungen $u=\Delta u=0$ ist $u\ge0$. Zeige weiter: Mit Dirichlet-Randbedingungen $u=\partial_\nu u=0$ ist $\int_\Omega\Delta u\,dx=0$. Warum lässt sich der erste Beweis dann nicht übertragen?

### Tipp
Schreibe die Gleichung als zwei Gleichungen zweiter Ordnung.

### Lösung
Navier: Sei $w=-\Delta u$. Dann ist $-\Delta w\ge0$ und $w=0$ auf $\partial\Omega$, also $w\ge0$. Das heißt $-\Delta u\ge0$ mit $u=0$ auf $\partial\Omega$, also $u\ge0$.

Dirichlet: Nach dem Satz von Gauß ist $\int_\Omega\Delta u=\int_{\partial\Omega}\partial_\nu u=0$. Ist $u$ nicht null, dann wechselt $\Delta u$ das Vorzeichen. Der Schritt $w\ge0$ ist also immer falsch, und über die Randwerte von $w$ weiß man nichts.

## (c)
In Dimension $1$ geht es auch mit Dirichlet-Randbedingungen gut. Sei $u\in C^4([-1,1])$ mit
$$u''''\ge0,\qquad u(\pm1)=u'(\pm1)=0.$$
Zeige $u\ge0$.

### Tipp
$u''$ ist konvex. Zeige $\int u''=\int xu''=0$ und lies daraus ab, wie oft $u''$ das Vorzeichen wechselt.

### Lösung
Partielle Integration gibt $\int_{-1}^1u''dx=0$ und $\int_{-1}^1xu''dx=0$. Ist $u''=0$, dann ist $u=0$. Sonst nimmt $u''$ beide Vorzeichen an.

Weil $u''$ konvex ist, ist $\{u''<0\}$ ein Intervall. Würde $u''$ nur einmal das Vorzeichen wechseln, etwa in $a$, dann hätte $(x-a)u''$ ein festes Vorzeichen und $\int(x-a)u''=0$. Das ist unmöglich. Also ist $u''$ erst positiv, dann negativ, dann wieder positiv.

Damit steigt $u'$ zuerst von $0$ aus, fällt dann und steigt am Ende wieder auf $0$. $u'$ ist also erst $\ge0$ und danach $\le0$. Folglich steigt $u$ von $0$ aus und fällt dann auf $0$ zurück.

## (d)
Auch der Fluss hat kein Maximumprinzip. Die Lösung von $\partial_tv+\Delta^2v=0$ auf $\mathbb R^n$ mit $v(0)=v_0$ ist $v(t)=K_t*v_0$, wobei $K_t$ die Fourier-Transformierte
$$\int_{\mathbb R^n}K_t(x)\,e^{-ix\cdot\xi}\,dx=e^{-t|\xi|^4}$$
hat. Zeige, dass $K_t$ für jedes $t>0$ das Vorzeichen wechselt.

### Tipp
Was sagt $\Delta_\xi$ bei $\xi=0$ über $K_t$?

### Lösung
$K_t$ ist eine reelle Schwartz-Funktion, weil $e^{-t|\xi|^4}$ eine gerade Schwartz-Funktion ist. Leitet man zweimal nach $\xi$ ab und setzt $\xi=0$, dann folgt
$$-\int_{\mathbb R^n}|x|^2K_t(x)\,dx=\Delta_\xi e^{-t|\xi|^4}\Big|_{\xi=0}=0.$$
Außerdem ist $\int K_t=1$. Eine Funktion mit festem Vorzeichen und $\int|x|^2K_t=0$ wäre null.

Beim Wärmeleitungskern steht $e^{-t|\xi|^2}$, und das zweite Moment ist $2nt>0$.

## (e)
Für $-\Delta u=f\ge0$ kann man $u\ge0$ durch Testen mit dem Negativteil $u^-=\max(-u,0)$ zeigen. Zeige, dass das bei $\Delta^2$ nicht geht: Finde $u\in C_c^\infty(\mathbb R^n)$ mit $u^-\notin W^{2,2}(\mathbb R^n)$.

### Tipp
Was ist die zweite Ableitung von $\max(-x_1,0)$?

### Lösung
Nimm $u=x_1\eta$ mit $\eta\in C_c^\infty(\mathbb R^n)$ und $\eta=1$ auf $B$. Dort ist $u^-=\max(-x_1,0)$. Die zweite Ableitung nach $x_1$ ist das Flächenmaß auf der Hyperebene $\{x_1=0\}$ und keine Funktion.

In $W^{1,2}$ darf man abschneiden, in $W^{2,2}$ nicht. Aufgabe 5 zeigt, was man stattdessen nehmen kann.
