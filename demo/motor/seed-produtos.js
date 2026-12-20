"use strict";

// [nome, categoria, lojaId, quantidade, dias até vencer, por beneficiário, regra de retirada, imagem, id]
var SEED_PRODUTOS = [
 [
  "Macarrão Parafuso Santa Amália 500g",
  "Alimentos",
  1,
  60,
  6,
  3,
  0,
  "/img/nova-home/src-12.jpg",
  1
 ],
 [
  "Amido de Milho Maizena 200g",
  "Alimentos",
  1,
  40,
  8,
  2,
  1,
  "/img/nova-home/src-16.jpg",
  2
 ],
 [
  "Batata Palha Extra Fina Yoki",
  "Alimentos",
  1,
  30,
  15,
  2,
  2,
  "/img/nova-home/src-20.jpg",
  3
 ],
 [
  "Desinfetante Lavanda Pinho Urca",
  "Limpeza",
  1,
  25,
  20,
  2,
  0,
  "/img/nova-home/src-25.jpg",
  4
 ],
 [
  "Desodorante Flor de Lavanda Monange",
  "Higiene",
  1,
  35,
  15,
  2,
  1,
  "/img/nova-home/src-22.jpg",
  5
 ],
 [
  "Mistura para Bolo de Chocolate São Braz",
  "Alimentos",
  1,
  28,
  5,
  2,
  2,
  "/img/nova-home/src-14.jpg",
  6
 ],
 [
  "Suco de Abacaxi Suvalan",
  "Bebidas",
  1,
  70,
  4,
  3,
  0,
  "/img/nova-home/src-10.jpg",
  7
 ],
 [
  "Farinha de Trigo Dona Benta 1kg",
  "Alimentos",
  1,
  50,
  9,
  3,
  1,
  "/img/nova-home/src-17.jpg",
  8
 ],
 [
  "Alface Crespa",
  "Hortifruti",
  1,
  45,
  1,
  2,
  2,
  "/img/nova-home/src-08.jpg",
  9
 ],
 [
  "Batata Inglesa 1kg",
  "Hortifruti",
  1,
  55,
  3,
  3,
  0,
  "/img/nova-home/src-09.jpg",
  10
 ],
 [
  "Pasta de Dente Oral-B",
  "Higiene",
  3,
  40,
  22,
  2,
  1,
  "/img/nova-home/src-26.jpg",
  21
 ],
 [
  "Leite em Pó Integral Itambé",
  "Laticínios",
  3,
  36,
  4,
  2,
  2,
  "/img/nova-home/src-11.jpg",
  22
 ],
 [
  "Macarrão Espaguete Galo 500g",
  "Alimentos",
  3,
  70,
  12,
  3,
  0,
  "/img/nova-home/src-19.jpg",
  23
 ],
 [
  "Detergente Ypê Clear",
  "Limpeza",
  3,
  48,
  27,
  2,
  1,
  "/img/nova-home/src-27.jpg",
  24
 ],
 [
  "Açúcar Refinado União 1kg",
  "Alimentos",
  3,
  55,
  15,
  3,
  2,
  "/img/nova-home/src-21.jpg",
  25
 ],
 [
  "Feijão Carioca Camil 1kg",
  "Alimentos",
  3,
  65,
  8,
  3,
  0,
  "/img/nova-home/src-15.jpg",
  26
 ],
 [
  "Macarrão Instantâneo Renata Express",
  "Alimentos",
  3,
  80,
  5,
  3,
  1,
  "/img/nova-home/src-13.jpg",
  27
 ],
 [
  "Arroz Prato Fino 5kg",
  "Alimentos",
  3,
  42,
  10,
  2,
  2,
  "/img/nova-home/src-18.jpg",
  28
 ],
 [
  "Café 3 Corações 500g",
  "Alimentos",
  3,
  38,
  15,
  2,
  0,
  "/img/nova-home/src-23.jpg",
  29
 ],
 [
  "Sabonete Líquido Johnson's Baby",
  "Higiene",
  3,
  24,
  19,
  2,
  1,
  "/img/nova-home/src-24.jpg",
  30
 ]
];
