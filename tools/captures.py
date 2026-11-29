"""Refait les visuels du portail.

  py -3.13 tools/captures.py          captures des sites (src/assets/captures) et jaquettes (src/assets/jeux)
  py -3.13 tools/captures.py apivolt  capture de ces seuls sites (sans les jaquettes)
  py -3.13 tools/captures.py --apercu image d'aperçu public/og.jpg (1200 × 630, thème sombre), à partir du site
                                      servi en local sur http://localhost:4321 (npm run build puis npm run preview)

Il faut Microsoft Edge (ou Chrome : variable NAVIGATEUR) et Pillow. Les captures se font en 1440 × 900, densité 2.
Les jaquettes sont découpées dans la page des jeux : si sa mise en page change, ajuster JAQUETTES.
"""
import os
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

RACINE = Path(__file__).resolve().parent.parent
NAVIGATEUR = os.environ.get('NAVIGATEUR', r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe')
SITES = ['apivolt', 'architectures', 'drangit', 'drangohtsgames', 'huffmanweb']
# Page capturée quand l'accueil du site montre mal ce qu'on y fait (défaut : /).
PAGES = {'apivolt': '/p/catapi/get-images-search'}
# (nom du fichier, x à gauche en px CSS) ; toutes les jaquettes : y = 869, 261 × 207 px CSS.
JAQUETTES = [('glassbloom', 165), ('snake-snack', 447), ('smily-volley', 730), ('money-survivor', 1013)]


def capturer(url: str, sortie: Path, hauteur: int = 900) -> None:
    subprocess.run(
        [NAVIGATEUR, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=10000',
         f'--window-size=1440,{hauteur}', '--force-device-scale-factor=2', f'--screenshot={sortie}', url],
        check=True, capture_output=True)


def apercu() -> None:
    # Une image par langue : public/og.jpg (français, /) et public/og-en.jpg (anglais, /en/).
    for chemin, fichier in (('/', 'og.jpg'), ('/en/', 'og-en.jpg')):
        with tempfile.TemporaryDirectory() as dossier:
            png = Path(dossier) / 'og.png'
            # Budget court : le titre a fini son entrée mais n'a pas encore changé de site.
            subprocess.run(
                [NAVIGATEUR, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-dark-mode',
                 '--virtual-time-budget=2500', '--window-size=1200,630', '--force-device-scale-factor=1',
                 f'--screenshot={png}', f'http://localhost:4321{chemin}'],
                check=True, capture_output=True)
            Image.open(png).convert('RGB').save(RACINE / 'public' / fichier, quality=86, optimize=True, progressive=True)
        print('aperçu : public/' + fichier)


def main() -> None:
    if '--apercu' in sys.argv:
        apercu()
        return
    captures = RACINE / 'src' / 'assets' / 'captures'
    seuls = [s for s in sys.argv[1:] if not s.startswith('--')]
    for site in seuls or SITES:
        capturer(f'https://{site}.thognard.net{PAGES.get(site, "/")}', captures / f'{site}.png')
        print('capture :', site)
    if seuls:
        return

    with tempfile.TemporaryDirectory() as dossier:
        page = Path(dossier) / 'jeux.png'
        capturer('https://drangohtsgames.thognard.net/fr/', page, hauteur=1700)
        image = Image.open(page)
        for nom, x in JAQUETTES:
            image.crop((x * 2, 869 * 2, (x + 261) * 2, (869 + 207) * 2)).save(RACINE / 'src' / 'assets' / 'jeux' / f'{nom}.png')
            print('jaquette :', nom)


if __name__ == '__main__':
    main()
