"use strict";

var SEED_PRODUTOS = [
 [
  "Arroz Tipo 1 5kg",
  "Alimentos",
  1,
  40,
  6,
  2,
  0,
  "/uploads/produtos/arroz-tipo-1-5kg.svg"
 ],
 [
  "Feijão Carioca 1kg",
  "Alimentos",
  1,
  60,
  9,
  3,
  0,
  "/uploads/produtos/feijao-carioca-1kg.svg"
 ],
 [
  "Leite Integral 1L",
  "Laticínios",
  3,
  80,
  3,
  4,
  1,
  "/uploads/produtos/leite-integral-1l.svg"
 ],
 [
  "Iogurte Natural 170g",
  "Laticínios",
  3,
  50,
  2,
  6,
  0,
  "/uploads/produtos/iogurte-natural-170g.svg"
 ],
 [
  "Pão Francês (10 un.)",
  "Padaria",
  1,
  30,
  0,
  2,
  0,
  "/uploads/produtos/pao-frances-10-un.svg"
 ],
 [
  "Pão de Forma 500g",
  "Padaria",
  4,
  25,
  1,
  2,
  2,
  "/uploads/produtos/pao-de-forma-500g.svg"
 ],
 [
  "Banana Prata 1kg",
  "Hortifruti",
  6,
  35,
  1,
  2,
  0,
  "/uploads/produtos/banana-prata-1kg.svg"
 ],
 [
  "Tomate 1kg",
  "Hortifruti",
  6,
  40,
  2,
  2,
  0,
  "/uploads/produtos/tomate-1kg.svg"
 ],
 [
  "Macarrão Espaguete 500g",
  "Alimentos",
  4,
  70,
  14,
  5,
  0,
  "/uploads/produtos/macarrao-espaguete-500g.svg"
 ],
 [
  "Óleo de Soja 900ml",
  "Alimentos",
  1,
  45,
  12,
  2,
  1,
  "/uploads/produtos/oleo-de-soja-900ml.svg"
 ],
 [
  "Suco de Laranja 1L",
  "Bebidas",
  4,
  36,
  7,
  3,
  0,
  "/uploads/produtos/suco-de-laranja-1l.svg"
 ],
 [
  "Água Mineral 1,5L",
  "Bebidas",
  3,
  90,
  20,
  6,
  0,
  "/uploads/produtos/agua-mineral-1-5l.svg"
 ],
 [
  "Biscoito Cream Cracker",
  "Alimentos",
  1,
  55,
  8,
  4,
  0,
  "/uploads/produtos/biscoito-cream-cracker.svg"
 ],
 [
  "Queijo Mussarela 500g",
  "Laticínios",
  4,
  20,
  4,
  1,
  2,
  "/uploads/produtos/queijo-mussarela-500g.svg"
 ],
 [
  "Sabão em Pó 1kg",
  "Limpeza",
  3,
  28,
  25,
  2,
  0,
  "/uploads/produtos/sabao-em-po-1kg.svg"
 ],
 [
  "Detergente Líquido 500ml",
  "Limpeza",
  1,
  60,
  30,
  3,
  0,
  "/uploads/produtos/detergente-liquido-500ml.svg"
 ],
 [
  "Papel Higiênico 12 rolos",
  "Higiene",
  4,
  32,
  35,
  2,
  1,
  "/uploads/produtos/papel-higienico-12-rolos.svg"
 ],
 [
  "Sabonete 90g (6 un.)",
  "Higiene",
  6,
  48,
  18,
  2,
  0,
  "/uploads/produtos/sabonete-90g-6-un.svg"
 ],
 [
  "Café Torrado 500g",
  "Alimentos",
  1,
  26,
  16,
  2,
  2,
  "/uploads/produtos/cafe-torrado-500g.svg"
 ],
 [
  "Açúcar Refinado 1kg",
  "Alimentos",
  3,
  70,
  22,
  3,
  0,
  "/uploads/produtos/acucar-refinado-1kg.svg"
 ],
 [
  "Farinha de Trigo 1kg",
  "Alimentos",
  4,
  44,
  27,
  3,
  0,
  "/uploads/produtos/farinha-de-trigo-1kg.svg"
 ],
 [
  "Molho de Tomate 340g",
  "Alimentos",
  6,
  80,
  11,
  5,
  0,
  "/uploads/produtos/molho-de-tomate-340g.svg"
 ],
 [
  "Sardinha em Lata",
  "Alimentos",
  1,
  38,
  15,
  4,
  0,
  "/uploads/produtos/sardinha-em-lata.svg"
 ],
 [
  "Mamão Papaia 1kg",
  "Hortifruti",
  6,
  22,
  5,
  2,
  0,
  "/uploads/produtos/mamao-papaia-1kg.svg"
 ],
 [
  "Dipirona 500mg (10 comp.)",
  "Medicamentos",
  2,
  40,
  9,
  2,
  0,
  "/uploads/produtos/dipirona-500mg-10-comp.svg"
 ],
 [
  "Paracetamol 750mg",
  "Medicamentos",
  5,
  36,
  12,
  2,
  1,
  "/uploads/produtos/paracetamol-750mg.svg"
 ],
 [
  "Vitamina C 1g efervescente",
  "Vitaminas",
  2,
  30,
  8,
  3,
  0,
  "/uploads/produtos/vitamina-c-1g-efervescente.svg"
 ],
 [
  "Protetor Solar FPS 50",
  "Dermocosméticos",
  7,
  18,
  20,
  1,
  0,
  "/uploads/produtos/protetor-solar-fps-50.svg"
 ],
 [
  "Soro Fisiológico 500ml",
  "Medicamentos",
  2,
  60,
  6,
  4,
  0,
  "/uploads/produtos/soro-fisiologico-500ml.svg"
 ],
 [
  "Shampoo Anticaspa 200ml",
  "Higiene",
  5,
  25,
  24,
  2,
  0,
  "/uploads/produtos/shampoo-anticaspa-200ml.svg"
 ],
 [
  "Pomada Cicatrizante",
  "Dermocosméticos",
  7,
  22,
  15,
  2,
  2,
  "/uploads/produtos/pomada-cicatrizante.svg"
 ],
 [
  "Álcool em Gel 500ml",
  "Higiene",
  2,
  50,
  28,
  3,
  0,
  "/uploads/produtos/alcool-em-gel-500ml.svg"
 ],
 [
  "Complexo B",
  "Vitaminas",
  5,
  24,
  13,
  2,
  0,
  "/uploads/produtos/complexo-b.svg"
 ],
 [
  "Fralda Descartável M",
  "Higiene Infantil",
  7,
  28,
  19,
  1,
  2,
  "/uploads/produtos/fralda-descartavel-m.svg"
 ],
 [
  "Xarope Expectorante 120ml",
  "Medicamentos",
  2,
  20,
  7,
  1,
  0,
  "/uploads/produtos/xarope-expectorante-120ml.svg"
 ],
 [
  "Termômetro Digital",
  "Saúde",
  5,
  15,
  40,
  1,
  0,
  "/uploads/produtos/termometro-digital.svg"
 ],
 [
  "Curativo Adesivo (40 un.)",
  "Saúde",
  7,
  35,
  26,
  2,
  0,
  "/uploads/produtos/curativo-adesivo-40-un.svg"
 ],
 [
  "Antisséptico Bucal 250ml",
  "Higiene",
  2,
  30,
  10,
  2,
  0,
  "/uploads/produtos/antisseptico-bucal-250ml.svg"
 ]
];
