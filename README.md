# Cabinet dentaire du Pont de l’Arc

Ouvrir [index.html](index.html) dans un navigateur. Les photos, les polices et
les sections sont disponibles hors ligne. Conserver les dossiers à côté du fichier.

## Modifier la page

- Dans `pages/`, modifier le fichier HTML de la section concernée. Les chemins
  des images et les liens sont relatifs à la racine du site.
- Dans `index.html`, conserver les commentaires `include` et `endinclude`. Ils
  indiquent à quel endroit insérer chaque section. L’en-tête du document contient
  les métadonnées et les coordonnées destinées aux moteurs de recherche.
- Lancer `node script/build.mjs` après toute modification des sections ou de
  `static/cabinet.vcf`. Versionner le fichier `index.html` résultant avec les sources.
  La commande `node script/build.mjs --check` vérifie la synchronisation.

L’assemblage évite de charger des fragments avec `fetch` depuis une URL `file://`.
Il ne demande aucun paquet npm. Ni Node ni un serveur ne sont nécessaires pour
consulter la page. GitHub Pages peut publier directement la racine du dépôt avec
le domaine défini dans `CNAME`.

### Mettre à jour la fiche de contact

La fiche téléchargeable et le code QR contiennent les mêmes coordonnées. Après
une modification de `static/cabinet.vcf`, régénérer aussi `image/contact.svg`
avec `node script/qr.cjs`. Seule cette commande supplémentaire utilise le paquet
`qrcode-terminal`. Si npm le fournit déjà, on peut passer son chemin en argument.
Par exemple, sous Windows avec une installation standard de Node, utiliser
`node script/qr.cjs "C:/Program Files/nodejs/node_modules/npm/node_modules/qrcode-terminal"`.

## Repères

| Ancre existante | Fichier |
| --- | --- |
| `#entrance` | [Accueil, horaires et diaporama](pages/accueil.html) |
| `#offices` | [Cabinet et galerie](pages/cabinet.html) |
| `#presentation` | [Équipe](pages/equipe.html) |
| `#services` | [Soins](pages/soins.html) |
| `#retrouver` | [Accès et parkings](pages/acces.html) |
| `#contact` | [Contact et préférences](pages/contact.html) |

Les couleurs, les marges, les grilles, le cadrage et les animations se règlent
dans [static/site.css](static/site.css). Les fichiers de polices et leurs licences
se trouvent dans `static/fonts/`. Les photos affichées sont dans `image/`.
Les fichiers de travail dans `image/originaux/` ne sont pas chargés par le site.

Le menu et les galeries utilisent [script/site.js](script/site.js). La carte
Leaflet avec les repères OpenStreetMap se charge sur demande via
[script/map.js](script/map.js). Le plan de stationnement local reste accessible
sans réseau. Les services externes (Doctolib, Google Maps, Instagram et YouTube)
nécessitent une connexion. Le téléphone et l’e-mail ouvrent l’application du visiteur.

Sur HTTPS, le bouton « Mesure d’audience » du pied de page permet d’activer ou
de désactiver Google Analytics. La mesure est désactivée par défaut.

Les [horaires et le lien de prise de rendez-vous](https://www.doctolib.fr/dentiste/aix-en-provence/victoir-rochet)
proviennent de la fiche du Dr Rochet. Les horaires sont recopiés dans la section
Accueil et ne se synchronisent pas automatiquement avec Doctolib.
