import json, os, re, unicodedata, colorsys

SAIDA_IMG = os.path.join(os.path.dirname(__file__), '..', 'demo', 'uploads', 'produtos')
SAIDA_JS = os.path.join(os.path.dirname(__file__), '..', 'demo', 'motor', 'seed-produtos.js')

PRODUTOS = [
    ("Arroz Tipo 1 5kg", "Alimentos", "pacote", "#f2c14e", 1, 40, 6, 2, 0),
    ("Feijão Carioca 1kg", "Alimentos", "pacote", "#b5651d", 1, 60, 9, 3, 0),
    ("Leite Integral 1L", "Laticínios", "caixa", "#4aa3df", 3, 80, 3, 4, 1),
    ("Iogurte Natural 170g", "Laticínios", "pote", "#8fd3c8", 3, 50, 2, 6, 0),
    ("Pão Francês (10 un.)", "Padaria", "pao", "#d9a066", 1, 30, 0, 2, 0),
    ("Pão de Forma 500g", "Padaria", "saco", "#e0b27a", 4, 25, 1, 2, 2),
    ("Banana Prata 1kg", "Hortifruti", "fruta", "#f7d154", 6, 35, 1, 2, 0),
    ("Tomate 1kg", "Hortifruti", "fruta", "#e5533d", 6, 40, 2, 2, 0),
    ("Macarrão Espaguete 500g", "Alimentos", "pacote", "#f0c75e", 4, 70, 14, 5, 0),
    ("Óleo de Soja 900ml", "Alimentos", "garrafa", "#f3d34a", 1, 45, 12, 2, 1),
    ("Suco de Laranja 1L", "Bebidas", "caixa", "#f39c34", 4, 36, 7, 3, 0),
    ("Água Mineral 1,5L", "Bebidas", "garrafa", "#7fc8f8", 3, 90, 20, 6, 0),
    ("Biscoito Cream Cracker", "Alimentos", "pacote", "#c9a66b", 1, 55, 8, 4, 0),
    ("Queijo Mussarela 500g", "Laticínios", "pacote", "#f6e08f", 4, 20, 4, 1, 2),
    ("Sabão em Pó 1kg", "Limpeza", "caixa", "#5aa9e6", 3, 28, 25, 2, 0),
    ("Detergente Líquido 500ml", "Limpeza", "frasco", "#5fd4a0", 1, 60, 30, 3, 0),
    ("Papel Higiênico 12 rolos", "Higiene", "pacote", "#b8c4ff", 4, 32, 35, 2, 1),
    ("Sabonete 90g (6 un.)", "Higiene", "caixa", "#ffb3c1", 6, 48, 18, 2, 0),
    ("Café Torrado 500g", "Alimentos", "pacote", "#8d5a3b", 1, 26, 16, 2, 2),
    ("Açúcar Refinado 1kg", "Alimentos", "pacote", "#f5f0e1", 3, 70, 22, 3, 0),
    ("Farinha de Trigo 1kg", "Alimentos", "pacote", "#efe3c2", 4, 44, 27, 3, 0),
    ("Molho de Tomate 340g", "Alimentos", "lata", "#d8432f", 6, 80, 11, 5, 0),
    ("Sardinha em Lata", "Alimentos", "lata", "#7b9bb8", 1, 38, 15, 4, 0),
    ("Mamão Papaia 1kg", "Hortifruti", "fruta", "#f59a45", 6, 22, 5, 2, 0),
    ("Dipirona 500mg (10 comp.)", "Medicamentos", "cartela", "#7ad0c4", 2, 40, 9, 2, 0),
    ("Paracetamol 750mg", "Medicamentos", "cartela", "#8ecae6", 5, 36, 12, 2, 1),
    ("Vitamina C 1g efervescente", "Vitaminas", "tubo", "#ffb74d", 2, 30, 8, 3, 0),
    ("Protetor Solar FPS 50", "Dermocosméticos", "tubo", "#ffe08a", 7, 18, 20, 1, 0),
    ("Soro Fisiológico 500ml", "Medicamentos", "frasco", "#9ad0f5", 2, 60, 6, 4, 0),
    ("Shampoo Anticaspa 200ml", "Higiene", "frasco", "#6ec3ff", 5, 25, 24, 2, 0),
    ("Pomada Cicatrizante", "Dermocosméticos", "tubo", "#f4a6b7", 7, 22, 15, 2, 2),
    ("Álcool em Gel 500ml", "Higiene", "frasco", "#b6e3ff", 2, 50, 28, 3, 0),
    ("Complexo B", "Vitaminas", "frasco", "#ffd166", 5, 24, 13, 2, 0),
    ("Fralda Descartável M", "Higiene Infantil", "pacote", "#bde0fe", 7, 28, 19, 1, 2),
    ("Xarope Expectorante 120ml", "Medicamentos", "frasco", "#c77dff", 2, 20, 7, 1, 0),
    ("Termômetro Digital", "Saúde", "caixa", "#a0d8ef", 5, 15, 40, 1, 0),
    ("Curativo Adesivo (40 un.)", "Saúde", "caixa", "#ffcfd2", 7, 35, 26, 2, 0),
    ("Antisséptico Bucal 250ml", "Higiene", "frasco", "#7bdff2", 2, 30, 10, 2, 0),
]

def slug(t):
    t = unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode()
    return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')

def ajustar(hexa, fator):
    r, g, b = [int(hexa[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    l = max(0, min(1, l * fator))
    r, g, b = colorsys.hls_to_rgb(h, l, s)
    return '#%02x%02x%02x' % (int(r * 255), int(g * 255), int(b * 255))

def desenho(tipo, cor):
    claro = ajustar(cor, 1.25)
    escuro = ajustar(cor, 0.72)
    branco = '#ffffff'
    formas = {
        'pacote': f'<path d="M205 120 Q300 95 395 120 L410 340 Q300 365 190 340 Z" fill="{cor}"/><path d="M205 120 Q300 95 395 120 L397 150 Q300 128 203 150 Z" fill="{claro}"/><rect x="225" y="205" width="150" height="85" rx="12" fill="{branco}" opacity=".92"/><rect x="245" y="228" width="110" height="12" rx="6" fill="{escuro}"/><rect x="255" y="252" width="90" height="10" rx="5" fill="{escuro}" opacity=".6"/>',
        'caixa': f'<rect x="200" y="85" width="200" height="265" rx="14" fill="{cor}"/><rect x="200" y="85" width="200" height="50" rx="14" fill="{claro}"/><rect x="225" y="185" width="150" height="100" rx="12" fill="{branco}" opacity=".92"/><rect x="245" y="212" width="110" height="12" rx="6" fill="{escuro}"/><rect x="255" y="238" width="90" height="10" rx="5" fill="{escuro}" opacity=".6"/>',
        'pote': f'<path d="M215 150 L385 150 L370 335 Q300 355 230 335 Z" fill="{cor}"/><rect x="205" y="120" width="190" height="40" rx="12" fill="{claro}"/><rect x="235" y="205" width="130" height="85" rx="12" fill="{branco}" opacity=".92"/><rect x="252" y="228" width="96" height="12" rx="6" fill="{escuro}"/>',
        'pao': f'<ellipse cx="300" cy="255" rx="170" ry="82" fill="{cor}"/><ellipse cx="300" cy="230" rx="150" ry="62" fill="{claro}"/><path d="M215 215 Q235 190 255 215 M285 205 Q305 180 325 205 M355 215 Q375 190 395 215" stroke="{escuro}" stroke-width="12" fill="none" stroke-linecap="round"/>',
        'saco': f'<path d="M215 110 L385 110 L400 335 Q300 360 200 335 Z" fill="{cor}"/><rect x="215" y="95" width="170" height="30" rx="8" fill="{escuro}"/><rect x="235" y="190" width="130" height="95" rx="12" fill="{branco}" opacity=".92"/><rect x="252" y="215" width="96" height="12" rx="6" fill="{escuro}"/>',
        'fruta': f'<circle cx="300" cy="250" r="115" fill="{cor}"/><circle cx="262" cy="212" r="34" fill="{claro}" opacity=".7"/><path d="M300 135 Q285 95 325 80 Q335 120 300 135Z" fill="#4caf50"/><rect x="294" y="115" width="12" height="35" rx="6" fill="#6d4c41"/>',
        'garrafa': f'<rect x="272" y="70" width="56" height="60" rx="10" fill="{escuro}"/><path d="M272 125 Q215 160 215 215 L215 330 Q215 355 240 355 L360 355 Q385 355 385 330 L385 215 Q385 160 328 125 Z" fill="{cor}"/><rect x="235" y="205" width="130" height="95" rx="12" fill="{branco}" opacity=".92"/><rect x="252" y="230" width="96" height="12" rx="6" fill="{escuro}"/>',
        'frasco': f'<rect x="260" y="75" width="80" height="48" rx="10" fill="{escuro}"/><rect x="215" y="118" width="170" height="238" rx="30" fill="{cor}"/><rect x="235" y="190" width="130" height="110" rx="14" fill="{branco}" opacity=".92"/><rect x="252" y="215" width="96" height="12" rx="6" fill="{escuro}"/><rect x="262" y="241" width="76" height="10" rx="5" fill="{escuro}" opacity=".6"/>',
        'lata': f'<rect x="225" y="95" width="150" height="260" rx="22" fill="{cor}"/><rect x="225" y="95" width="150" height="32" rx="16" fill="{claro}"/><rect x="225" y="323" width="150" height="32" rx="16" fill="{escuro}"/><rect x="240" y="170" width="120" height="100" rx="12" fill="{branco}" opacity=".92"/><rect x="258" y="196" width="84" height="12" rx="6" fill="{escuro}"/>',
        'tubo': f'<path d="M225 120 L375 120 L355 330 L245 330 Z" fill="{cor}"/><rect x="245" y="326" width="110" height="26" rx="6" fill="{escuro}"/><rect x="262" y="88" width="76" height="40" rx="10" fill="{claro}"/><rect x="250" y="190" width="100" height="80" rx="12" fill="{branco}" opacity=".92"/><rect x="266" y="212" width="68" height="12" rx="6" fill="{escuro}"/>',
        'cartela': f'<rect x="170" y="130" width="260" height="190" rx="22" fill="{branco}" opacity=".95"/><rect x="170" y="130" width="260" height="190" rx="22" fill="none" stroke="{escuro}" stroke-width="6"/>' + ''.join(f'<ellipse cx="{x}" cy="{y}" rx="26" ry="18" fill="{cor}"/>' for x in (225, 300, 375) for y in (180, 270)),
    }
    return formas[tipo]

def svg(tipo, cor):
    topo = ajustar(cor, 1.45)
    base = ajustar(cor, 1.05)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><defs><linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{topo}"/><stop offset="1" stop-color="{base}"/></linearGradient></defs><rect width="600" height="450" fill="url(#f)"/><circle cx="520" cy="70" r="90" fill="#fff" opacity=".12"/><circle cx="70" cy="400" r="110" fill="#fff" opacity=".1"/><ellipse cx="300" cy="372" rx="130" ry="16" fill="#000" opacity=".14"/>{desenho(tipo, cor)}</svg>'''

os.makedirs(SAIDA_IMG, exist_ok=True)
saida = []
for nome, cat, tipo, cor, loja, qtd, dias, porb, regra in PRODUTOS:
    s = slug(nome)
    with open(os.path.join(SAIDA_IMG, s + '.svg'), 'w', encoding='utf8') as f:
        f.write(svg(tipo, cor))
    saida.append([nome, cat, loja, qtd, dias, porb, regra, '/uploads/produtos/' + s + '.svg'])

with open(SAIDA_JS, 'w', encoding='utf8') as f:
    f.write('"use strict";\n\nvar SEED_PRODUTOS = ' + json.dumps(saida, ensure_ascii=False, indent=1) + ';\n')
print(len(saida), 'produtos')
