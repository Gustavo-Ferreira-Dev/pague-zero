"use strict";
var Views = self.Views || (self.Views = {});
Views["Anuncios/Create"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Anuncio";
__o+="\n";
ViewData["Title"] = "Cadastro";
Layout = "_LayoutPainel";
var historico = ViewBag.Historico || [];
var sucesso = TempData["Sucesso"];
var copiadoDe = ViewBag.CopiadoDe || null;
function CorStatus(s) {
        if (s === "Ativo") return "success";
        if (s === "Doado") return "primary";
        if (s === "Vencido" || s === "Inativo") return "secondary";
        return "danger";
    }

__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/anuncio.css"+"?v=1";
__o+="\" />\n\n<style>\n    .pz-linha-historico {\n        display: none;\n    }\n\n    @media (max-width: 991.98px) {\n        .pz-linha-historico {\n            display: block;\n            width: 100%;\n            margin: 4px 0;\n            border: 0;\n            border-top: 2px solid #ced4da;\n            opacity: 1;\n        }\n\n        body.dark-mode .pz-linha-historico {\n            border-top-color: #3c3c3c;\n        }\n    }\n</style>\n\n<div class=\"pz-an-pagina\">\n    <div class=\"pz-an-topo\">\n        <h4>Novo anúncio</h4>\n    </div>\n\n    ";
if (!string.IsNullOrEmpty(sucesso)) {
__o+="<div class=\"alert alert-success\">";
__o+=__esc(sucesso);
__o+="</div>";
__o+="\n";
}
__o+="\n\n    ";
if (!string.IsNullOrEmpty(copiadoDe)) {
__o+="<div class=\"alert alert-info py-2\">\n            Dados de <strong>";
__o+=__esc(copiadoDe);
__o+="</strong> copiados. Ajuste o que precisar e informe a nova validade.\n        </div>";
__o+="\n";
}
__o+="\n\n    <div class=\"pz-an-grade\">\n        ";
__o+=__partial("_FormAnuncio",Model,ctx);
__o+="\n\n        <hr class=\"pz-linha-historico\" />\n\n        <div class=\"pz-an-card pz-an-historico\">\n            <h5 class=\"pz-an-titulo\">Histórico</h5>\n            <p class=\"pz-an-sub\">Clique em um anúncio para copiar os dados e a foto para o novo cadastro.</p>\n\n            <div class=\"pz-an-lista\">\n                ";
if (!historico.Any()) {
__o+="<p class=\"pz-an-sub\">Você ainda não postou nenhum anúncio.</p>";
__o+="\n";
}
__o+="\n\n                ";
for (const h of historico) {
__o+="<a class=\"pz-an-item\" href=\"";
__o+=__esc(Url.Action("Create",null,{"copiarDe":h.Id}));
__o+="\">\n                        ";
if (!string.IsNullOrEmpty(h.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(h.ImagemCaminho));
__o+=__attr("alt",h.Nome);
__o+=" />";
__o+="\n";
}
else {
__o+="<div class=\"pz-an-miniatura\"></div>";
__o+="\n";
}
__o+="\n\n                        <div class=\"pz-an-item-texto\">\n                            <strong>";
__o+=__esc(h.Nome);
__o+="</strong>\n                            <small>";
__o+=__esc(h.Categoria);
__o+=" &middot; ";
__o+=__esc(h.Quantidade);
__o+=" un.</small>\n                        </div>\n\n                        <span";
__o+=__attr("class","badge text-bg-" + CorStatus(h.Status));
__o+=">";
__o+=__esc(h.Status);
__o+="</span>\n                    </a>";
__o+="\n";
}
__o+="\n            </div>\n        </div>\n    </div>\n</div>\n\n";
secoes.Scripts=(function(){let __o="";
__o+=__partial("_ValidationScriptsPartial",undefined,ctx);
__o+="\n";
__o+=__partial("_FormAnuncioScripts",undefined,ctx);
__o+="\n";
return __o;})();
return {html:__o,layout:Layout,secoes};
};
Views["Anuncios/Index"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
ViewData["Title"] = "Meus anúncios";
Layout = "_LayoutPainel";
var selecionado = ViewBag.Selecionado || null;
var editando = ViewBag.Editando || false;
var abrir = ViewBag.Abrir || false;
var estabelecimento = ViewBag.Estabelecimento || null;
var lista = ViewBag.Lista || [];
var suspensos = ViewBag.Suspensos || [];
var inativos = ViewBag.Inativos || [];
var sucesso = TempData["Sucesso"];
ViewData["SelecionadoId"] = selecionado ? selecionado.Id : null;
function CorStatus(s) {
        if (s === "Ativo") return "success";
        if (s === "Doado") return "primary";
        if (s === "Vencido" || s === "Inativo") return "secondary";
        return "danger";
    }

__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/anuncio.css"+"?v=1";
__o+="\" />\n\n<style>\n    .pz-an-direita {\n        display: flex;\n        flex-direction: column;\n        min-width: 0;\n        min-height: 0;\n    }\n\n        .pz-an-direita > * {\n            flex: 1;\n            min-height: 0;\n        }\n\n    .pz-an-item-ativo {\n        outline: 3px solid #03a057;\n        outline-offset: -3px;\n    }\n\n    .pz-an-pagina .pz-an-topo {\n        flex-wrap: nowrap;\n        gap: 12px;\n        margin-top: -0.5rem;\n        margin-bottom: 6px;\n    }\n\n    .pz-an-topo h4 {\n        flex: 1;\n        min-width: 0;\n        overflow: hidden;\n        line-height: 1;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n    }\n\n    .pz-an-topo .menu-carrinho {\n        flex: none;\n        width: 200px;\n        max-width: 55%;\n        height: 36px;\n        min-height: 0;\n        margin: 0;\n    }\n\n        .pz-an-topo .menu-carrinho .menu-opcao {\n            padding-top: 0;\n            padding-bottom: 0;\n            font-size: 0.9rem;\n            line-height: 34px;\n        }\n\n    .pz-an-busca {\n        display: none;\n    }\n\n    .pz-an-inativos-botao {\n        display: none;\n        flex: none;\n        height: 36px;\n        padding: 0 18px;\n        border: 0;\n        border-radius: 30px;\n        background-color: #f5b301;\n        color: #222222;\n        font-size: 0.9rem;\n        font-weight: 600;\n    }\n\n        .pz-an-inativos-botao.azul {\n            background-color: #1f6feb;\n            color: #ffffff;\n        }\n\n    .pz-etopo-filtros.pz-inat-azul {\n        color: #1f6feb;\n    }\n\n    .pz-etopo-filtros.pz-inat-amarelo {\n        color: #f5b301;\n    }\n\n    .pz-linha-historico {\n        display: none;\n    }\n\n    .pz-an-selecionado {\n        display: contents;\n    }\n\n    .pz-an-popup-fechar {\n        display: none;\n    }\n\n    @media (min-width: 768px) {\n        .pz-an-busca {\n            display: flex;\n            flex: 0 1 190px;\n            align-items: center;\n            gap: 4px;\n            min-width: 120px;\n            height: 36px;\n            padding: 0 14px 0 4px;\n            border: 1px solid #e4e4e4;\n            border-radius: 30px;\n            background-color: #ffffff;\n        }\n\n        .pz-an-busca input {\n            flex: 1;\n            min-width: 0;\n            height: 100%;\n            padding: 0;\n            border: 0;\n            outline: 0;\n            background: transparent;\n            color: #333333;\n            font-size: 0.85rem;\n        }\n\n        .pz-an-busca-botao {\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            flex: none;\n            width: 28px;\n            height: 28px;\n            padding: 0;\n            border: 0;\n            background: none;\n            color: #555555;\n            order: -1;\n        }\n\n        .pz-an-inativos-botao {\n            display: block;\n        }\n\n        body.dark-mode .pz-an-busca {\n            border-color: #3c3c3c;\n            background-color: #2b2b2b;\n        }\n\n            body.dark-mode .pz-an-busca input,\n            body.dark-mode .pz-an-busca-botao {\n                color: #eeeeee;\n            }\n    }\n\n    @media (min-width: 992px) {\n        .pz-an-grade {\n            grid-template-rows: minmax(0, 1fr);\n        }\n    }\n\n    .pz-an-reativar {\n        flex: none;\n        padding: 6px 14px;\n        border: 0;\n        border-radius: 20px;\n        background-color: #03a057;\n        color: #ffffff;\n        font-size: 0.85rem;\n        font-weight: 600;\n    }\n\n    @media (max-width: 767.98px) {\n        .pz-an-selecionado {\n            display: none;\n        }\n\n            .pz-an-selecionado.aberto {\n                position: fixed;\n                inset: 0;\n                z-index: 1060;\n                display: flex;\n                align-items: center;\n                justify-content: center;\n                padding: 16px;\n                background-color: rgba(0, 0, 0, 0.55);\n            }\n\n                .pz-an-selecionado.aberto .pz-an-form {\n                    width: 100%;\n                    max-width: 460px;\n                    max-height: 100%;\n                }\n\n                .pz-an-selecionado.aberto .pz-an-popup-fechar {\n                    position: absolute;\n                    top: 24px;\n                    right: 24px;\n                    z-index: 2;\n                    display: flex;\n                    align-items: center;\n                    justify-content: center;\n                    width: 36px;\n                    height: 36px;\n                    border-radius: 50%;\n                    background-color: rgba(255, 255, 255, 0.9);\n                    color: #222222;\n                    font-size: 1.5rem;\n                    line-height: 1;\n                    text-decoration: none;\n                }\n\n        .pz-an-topo .menu-carrinho {\n            width: 140px;\n        }\n    }\n\n    @media (min-width: 768px) and (max-width: 991.98px) {\n        .pz-linha-historico {\n            display: block;\n            width: 100%;\n            margin: 4px 0;\n            border: 0;\n            border-top: 2px solid #ced4da;\n            opacity: 1;\n        }\n\n        body.dark-mode .pz-linha-historico {\n            border-top-color: #3c3c3c;\n        }\n    }\n</style>\n\n<div class=\"pz-an-pagina\">\n    <div class=\"pz-an-topo d-flex justify-content-between align-items-center\">\n        <h4>Meus anúncios</h4>\n\n        <div class=\"pz-an-busca\">\n            <input type=\"search\" id=\"buscaPerfil\" placeholder=\"Buscar anúncio\" autocomplete=\"off\" />\n            <button type=\"button\" id=\"botaoBuscaPerfil\" class=\"pz-an-busca-botao\" aria-label=\"Pesquisar\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n                </svg>\n            </button>\n        </div>\n\n        <div class=\"menu-carrinho\" id=\"menuModoAnuncios\">\n            <span class=\"menu-indicador\"></span>\n            <button type=\"button\" class=\"menu-opcao ativo\" data-modo=\"perfil\">Perfil</button>\n            <button type=\"button\" class=\"menu-opcao\" data-modo=\"lista\">Lista</button>\n        </div>\n\n        <button type=\"button\" id=\"botaoInativos\" class=\"pz-an-inativos-botao\">Inativos</button>\n    </div>\n\n    ";
if (!string.IsNullOrEmpty(sucesso)) {
__o+="<div class=\"alert alert-success\">";
__o+=__esc(sucesso);
__o+="</div>";
__o+="\n";
}
__o+="\n\n    <div class=\"pz-an-grade\">\n        ";
if (selecionado == null) {
__o+="<div class=\"pz-an-form\">\n                <div class=\"pz-an-card d-flex align-items-center justify-content-center text-center\">\n                    <p class=\"pz-an-sub m-0\">Nenhum anúncio cadastrado.</p>\n                </div>\n            </div>";
__o+="\n";
}
else if (editando) {
__o+="<div class=\"";
__o+="pz-an-selecionado "+__esc(abrir ? "aberto" : "");
__o+="\">\n                <a class=\"pz-an-popup-fechar\" aria-label=\"Fechar\" href=\"";
__o+=__esc(Url.Action("Index",null,{}));
__o+="\">&times;</a>\n                ";
__o+=__partial("_FormAnuncio",selecionado,ctx);
__o+="\n            </div>";
__o+="\n";
}
else {
__o+="<div class=\"";
__o+="pz-an-selecionado "+__esc(abrir ? "aberto" : "");
__o+="\">\n                <a class=\"pz-an-popup-fechar\" aria-label=\"Fechar\" href=\"";
__o+=__esc(Url.Action("Index",null,{}));
__o+="\">&times;</a>\n                ";
__o+=__partial("_AnuncioExpandido",selecionado,ctx);
__o+="\n            </div>";
__o+="\n";
}
__o+="\n\n        <hr class=\"pz-linha-historico\" />\n\n        <div class=\"pz-an-direita\">\n            ";
if (estabelecimento != null) {
__o+=__partial("_PerfilEmbutido",estabelecimento,ctx);
__o+="\n";
}
__o+="\n\n            <div id=\"painelLista\" class=\"pz-an-card pz-an-historico d-none\">\n                <h5 class=\"pz-an-titulo\">Anúncios</h5>\n\n                <div class=\"pz-an-lista\">\n                    ";
if (!lista.Any()) {
__o+="<p class=\"pz-an-sub\">Nenhum anúncio cadastrado.</p>";
__o+="\n";
}
__o+="\n\n                    ";
for (const h of lista) {
__o+="<a class=\"";
__o+="pz-an-item "+__esc((selecionado !== null && h.Id === selecionado.Id) ? "pz-an-item-ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Index",null,{"id":h.Id,"abrir":"true"}));
__o+="\">\n                            ";
if (!string.IsNullOrEmpty(h.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(h.ImagemCaminho));
__o+=__attr("alt",h.Nome);
__o+=" />";
__o+="\n";
}
else {
__o+="<div class=\"pz-an-miniatura\"></div>";
__o+="\n";
}
__o+="\n\n                            <div class=\"pz-an-item-texto\">\n                                <strong>";
__o+=__esc(h.Nome);
__o+="</strong>\n                                <small>";
__o+=__esc(h.Categoria);
__o+=" &middot; ";
__o+=__esc(h.Quantidade);
__o+=" un.</small>\n                            </div>\n\n                            <span";
__o+=__attr("class","badge text-bg-" + CorStatus(h.Status));
__o+=">";
__o+=__esc(h.Status);
__o+="</span>\n                        </a>";
__o+="\n";
}
__o+="\n                </div>\n\n                ";
if (suspensos.Any()) {
__o+="<h5 class=\"pz-an-titulo mt-3\">Anúncios suspensos</h5>";
__o+="\n";
__o+="<p class=\"pz-an-sub\">Suspensos automaticamente por denúncias. Não aparecem para os beneficiários.</p>";
__o+="\n";
__o+="<div class=\"pz-an-lista\">\n                        ";
for (const h of suspensos) {
__o+="<a class=\"";
__o+="pz-an-item "+__esc((selecionado !== null && h.Id === selecionado.Id) ? "pz-an-item-ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Index",null,{"id":h.Id,"abrir":"true"}));
__o+="\">\n                                ";
if (!string.IsNullOrEmpty(h.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(h.ImagemCaminho));
__o+=__attr("alt",h.Nome);
__o+=" />";
__o+="\n";
}
else {
__o+="<div class=\"pz-an-miniatura\"></div>";
__o+="\n";
}
__o+="\n\n                                <div class=\"pz-an-item-texto\">\n                                    <strong>";
__o+=__esc(h.Nome);
__o+="</strong>\n                                    <small>";
__o+=__esc(h.Categoria);
__o+=" &middot; ";
__o+=__esc(h.Quantidade);
__o+=" un.</small>\n                                </div>\n\n                                <span class=\"badge text-bg-danger\">Suspenso</span>\n                            </a>";
__o+="\n";
}
__o+="\n                    </div>";
__o+="\n";
}
__o+="\n            </div>\n\n            <div id=\"painelInativos\" class=\"pz-an-card pz-an-historico d-none\">\n                <h5 class=\"pz-an-titulo\">Anúncios inativos</h5>\n\n                <div class=\"pz-an-lista\">\n                    ";
if (!inativos.Any()) {
__o+="<p class=\"pz-an-sub\">Nenhum anúncio inativo.</p>";
__o+="\n";
}
__o+="\n\n                    ";
for (const h of inativos) {
__o+="<div class=\"pz-an-item\">\n                            ";
if (!string.IsNullOrEmpty(h.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(h.ImagemCaminho));
__o+=__attr("alt",h.Nome);
__o+=" />";
__o+="\n";
}
else {
__o+="<div class=\"pz-an-miniatura\"></div>";
__o+="\n";
}
__o+="\n\n                            <div class=\"pz-an-item-texto\">\n                                <strong>";
__o+=__esc(h.Nome);
__o+="</strong>\n                                <small>";
__o+=__esc(h.Categoria);
__o+=" &middot; ";
__o+=__esc(h.Quantidade);
__o+=" un.</small>\n                            </div>\n\n                            <form method=\"post\" class=\"m-0\" action=\"";
__o+=__esc(Url.Action("Reativar",null,{"id":h.Id}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                                <button type=\"submit\" class=\"pz-an-reativar\">Reativar</button>\n                            </form>\n                        </div>";
__o+="\n";
}
__o+="\n                </div>\n            </div>\n        </div>\n    </div>\n</div>\n\n";
secoes.Scripts=(function(){let __o="";
if (selecionado != null && editando) {
__o+=__partial("_ValidationScriptsPartial",undefined,ctx);
__o+="\n";
__o+=__partial("_FormAnuncioScripts",undefined,ctx);
__o+="\n";
}
__o+="<script>\n        var painelPerfil = document.querySelector('.pz-meus-perfil');\n        var painelLista = document.getElementById('painelLista');\n        var painelInativos = document.getElementById('painelInativos');\n        var botaoInativos = document.getElementById('botaoInativos');\n        var botaoInativosTopo = null;\n        var modoAtual = 'perfil';\n        var modoAnterior = 'perfil';\n        var menuModo = document.getElementById('menuModoAnuncios');\n        var botoesModo = menuModo.querySelectorAll('[data-modo]');\n        var campoBusca = document.getElementById('buscaPerfil');\n        var botaoBusca = document.getElementById('botaoBuscaPerfil');\n\n        function mostrarModo(modo) {\n            var inativosAberto = modo === 'inativos';\n\n            if (!inativosAberto) {\n                modoAnterior = modo;\n                localStorage.setItem('modoMeusAnuncios', modo);\n            }\n\n            modoAtual = modo;\n\n            if (painelPerfil) {\n                painelPerfil.classList.toggle('d-none', modo !== 'perfil');\n            }\n\n            painelLista.classList.toggle('d-none', modo !== 'lista');\n            painelInativos.classList.toggle('d-none', !inativosAberto);\n            menuModo.classList.toggle('d-none', inativosAberto);\n            menuModo.classList.toggle('historico', modo === 'lista');\n\n            for (var i = 0; i < botoesModo.length; i++) {\n                botoesModo[i].classList.toggle('ativo', botoesModo[i].getAttribute('data-modo') === modo);\n            }\n\n            botaoInativos.textContent = inativosAberto ? 'Ativos' : 'Inativos';\n            botaoInativos.classList.toggle('azul', inativosAberto);\n\n            if (botaoInativosTopo) {\n                botaoInativosTopo.classList.toggle('pz-inat-azul', inativosAberto);\n                botaoInativosTopo.classList.toggle('pz-inat-amarelo', !inativosAberto);\n                botaoInativosTopo.setAttribute('aria-label', inativosAberto ? 'Anúncios ativos' : 'Anúncios inativos');\n            }\n        }\n\n        function alternarInativos() {\n            mostrarModo(modoAtual === 'inativos' ? modoAnterior : 'inativos');\n        }\n\n        var barraTopo = document.querySelector('.pz-etopo-busca');\n\n        if (barraTopo) {\n            botaoInativosTopo = document.createElement('button');\n            botaoInativosTopo.type = 'button';\n            botaoInativosTopo.className = 'pz-etopo-filtros pz-inat-amarelo';\n            botaoInativosTopo.setAttribute('aria-label', 'Anúncios inativos');\n            botaoInativosTopo.innerHTML = '<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M0 2a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1v7.5a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 12.5V5a1 1 0 0 1-1-1zm2 3v7.5A1.5 1.5 0 0 0 3.5 14h9a1.5 1.5 0 0 0 1.5-1.5V5zm13-3H1v2h14zM5 7.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5\" /></svg>';\n            barraTopo.appendChild(botaoInativosTopo);\n            botaoInativosTopo.addEventListener('click', alternarInativos);\n        }\n\n        botaoInativos.addEventListener('click', alternarInativos);\n\n        for (var i = 0; i < botoesModo.length; i++) {\n            botoesModo[i].onclick = function () {\n                mostrarModo(this.getAttribute('data-modo'));\n            };\n        }\n\n        botaoBusca.addEventListener('click', function () {\n            campoBusca.focus();\n        });\n\n        campoBusca.addEventListener('input', function () {\n            var termo = campoBusca.value.trim().toLowerCase();\n            var total = 0;\n            var cartoes = document.querySelectorAll('.pz-meus-perfil [data-busca]');\n            var itensLista = document.querySelectorAll('#painelLista .pz-an-item, #painelInativos .pz-an-item');\n\n            for (var c = 0; c < cartoes.length; c++) {\n                var aparece = cartoes[c].getAttribute('data-busca').indexOf(termo) !== -1;\n                cartoes[c].classList.toggle('d-none', !aparece);\n\n                if (aparece) {\n                    total++;\n                }\n            }\n\n            for (var l = 0; l < itensLista.length; l++) {\n                var combina = termo === '' || itensLista[l].textContent.toLowerCase().indexOf(termo) !== -1;\n                itensLista[l].classList.toggle('pz-oculto-busca', !combina);\n            }\n\n            var vazio = document.getElementById('perfilSemResultado');\n\n            if (vazio) {\n                vazio.classList.toggle('d-none', total !== 0);\n            }\n        });\n\n        var modoSalvo = localStorage.getItem('modoMeusAnuncios');\n\n        mostrarModo(modoSalvo === 'lista' ? 'lista' : 'perfil');\n    </script>";
__o+="\n";
return __o;})();
return {html:__o,layout:Layout,secoes};
};
Views["Anuncios/_AnuncioExpandido"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Anuncio";
__o+="\n";
var dias = Dias(Model.DataVencimento);
var prazo = dias <= 5 ? "vermelho" : dias <= 10 ? "laranja" : dias <= 30 ? "amarelo" : "verde";
var textoSelo = dias < 0 ? "Vencido" : dias == 0 ? "Vence hoje" : dias == 1 ? "Vence amanhã" : "Vence em " + dias + " dias";
var ativo = Model.Status === "Ativo";
var regra = Model.RegraRetirada;
var nomes = [];
if ((regra & 1) === 1) {
nomes.push("CPF");
}
if ((regra & 2) === 2) {
nomes.push("CadÚnico");
}
if ((regra & 4) === 4) {
nomes.push("Receita");
}
var textoRegra = nomes.length > 0 ? nomes.join(", ") : "Nenhum";
__o+="\n\n<div class=\"pz-an-form\">\n    <form id=\"formInativarAnuncio\" method=\"post\" action=\"";
__o+=__esc(Url.Action("Inativar","Anuncios",{"id":Model.Id}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" /></form>\n\n    <div class=\"pz-an-card pz-an-curvo\">\n        <div class=\"pz-an-conjunto\">\n            <div class=\"pz-an-foto\" style=\"cursor:default;\">\n                ";
if (!string.IsNullOrEmpty(Model.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(Model.ImagemCaminho));
__o+=__attr("alt",Model.Nome);
__o+=" />";
__o+="\n";
}
else {
__o+="<span>Sem foto</span>";
__o+="\n";
}
__o+="\n            </div>\n\n            <div class=\"pz-an-corpo\">\n                <h4 class=\"pz-an-nome-fixo\">";
__o+=__esc(Model.Nome);
__o+="</h4>\n                <p class=\"pz-an-estab\">";
__o+=__esc(User.Identity.Name);
__o+="</p>\n\n                <div class=\"pz-an-dados\">\n                    <div class=\"pz-an-dado\"><strong>Categoria:</strong><span>";
__o+=__esc(Model.Categoria);
__o+="</span></div>\n                    <div class=\"pz-an-dado\"><strong>Requer:</strong><span>";
__o+=__esc(textoRegra);
__o+="</span></div>\n                    <div class=\"pz-an-dado\"><strong>Disponível:</strong><span>";
__o+=__esc(Model.Quantidade);
__o+="</span></div>\n                    <div class=\"pz-an-dado\"><strong>Quant. por cliente:</strong><span>";
__o+=__esc(Model.QuantidadePorBeneficiario);
__o+="</span></div>\n                </div>\n\n                ";
if (!string.IsNullOrWhiteSpace(Model.Observacoes)) {
__o+="<p class=\"pz-an-rotulo\">Observações:</p>";
__o+="\n";
__o+="<p class=\"pz-an-texto-obs\">";
__o+=__esc(Model.Observacoes);
__o+="</p>";
__o+="\n";
}
__o+="\n\n                <div class=\"";
__o+="pz-an-validade pz-prazo-"+__esc(prazo);
__o+="\">\n                    <div class=\"pz-an-data\"><span>";
__o+=__esc(FormatarData(Model.DataVencimento));
__o+="</span></div>\n                    <span class=\"badge rounded-pill\">";
__o+=__esc(textoSelo);
__o+="</span>\n                </div>\n\n                ";
if (ativo) {
__o+="<div class=\"pz-an-botoes\" style=\"margin-top:14px;\">\n                        <button type=\"submit\" form=\"formInativarAnuncio\" class=\"pz-an-botao pz-an-laranja\" data-confirmar data-confirmar-titulo=\"Inativar anúncio?\"";
__o+=__attr("data-confirmar-texto","Deseja inativar o anúncio " + Model.Nome + "? Ele deixa de aparecer para os beneficiários e pode ser reativado em Inativos.");
__o+=" data-confirmar-botao=\"Sim, inativar\">\n                            <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/cancelar-anuncio.svg";
__o+="\" alt=\"\" width=\"22\" height=\"22\" />\n                            <span>Inativar</span>\n                        </button>\n\n                        <a class=\"pz-an-botao pz-an-verde\" href=\"";
__o+=__esc(Url.Action("Index","Anuncios",{"id":Model.Id,"editar":"true","abrir":"true"}));
__o+="\">\n                            <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/editar-anuncio.svg";
__o+="\" alt=\"\" width=\"22\" height=\"22\" />\n                            <span>Editar</span>\n                        </a>\n                    </div>";
__o+="\n";
}
__o+="\n            </div>\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Anuncios/_FormAnuncio"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Anuncio";
__o+="\n";
var editando = Model.Id > 0;
var acao = editando ? "Edit" : "Create";
var somenteLeitura = editando && Model.Status !== "Ativo";
var textoData = (!Model.DataVencimento || String(Model.DataVencimento).slice(0, 10) === "0001-01-01") ? "" : FormatarData(Model.DataVencimento);
var regra = Model.RegraRetirada;
var drogaria = ViewBag.Drogaria || false;
var categorias = ["Comida", "Bebida", "Higiene", "Limpeza", "Outros"];
var cancelandoEdicao = editando && !somenteLeitura;
__o+="\n\n<form enctype=\"multipart/form-data\" class=\"pz-an-form\" autocomplete=\"off\" action=\"";
__o+=__esc(Url.Action(acao,"Anuncios",{}));
__o+="\" method=\"post\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n    <input type=\"hidden\"";
__o+=Campos.input(ModeloTipo,Model,"Id",["type"]);
__o+=" />\n    <input type=\"hidden\"";
__o+=Campos.input(ModeloTipo,Model,"DataVencimento",["type"]);
__o+=" />\n\n    ";
if (!editando && !string.IsNullOrEmpty(Model.ImagemCaminho)) {
__o+="<input type=\"hidden\" name=\"imagemOrigem\"";
__o+=__attr("value",Model.ImagemCaminho);
__o+=" />";
__o+="\n";
}
__o+="\n\n    <div class=\"pz-an-card pz-an-curvo\">\n        <fieldset class=\"pz-an-conjunto\"";
__o+=__attr("disabled",somenteLeitura);
__o+=">\n            <label id=\"fotoBox\" class=\"pz-an-foto\">\n                ";
if (!string.IsNullOrEmpty(Model.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(Model.ImagemCaminho));
__o+=" alt=\"\" />";
__o+="\n";
}
else {
__o+="<span>+ Foto do produto (PNG ou JPG)</span>";
__o+="\n";
}
__o+="\n                <input type=\"file\" accept=\".png,.jpg,.jpeg\" id=\"fotoInput\" class=\"";
__o+="d-none"+__esc(__classeCampo(ModelState,"Imagem"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Imagem",["type","accept","id","class"]);
__o+=" />\n            </label>\n\n            <div class=\"pz-an-corpo\">\n                <input class=\"";
__o+="pz-an-campo pz-an-nome"+__esc(__classeCampo(ModelState,"Nome"));
__o+="\" placeholder=\"Digite o nome do produto\" autocomplete=\"off\"";
__o+=Campos.input(ModeloTipo,Model,"Nome",["class","placeholder","autocomplete"]);
__o+=" />\n                <p class=\"pz-an-estab\">";
__o+=__esc(User.Identity.Name);
__o+="</p>\n\n                <div class=\"pz-an-dados\">\n                    <div class=\"pz-an-dado\">\n                        <strong>Categoria:</strong>\n                        <div class=\"pz-an-seletor\">\n                            <button type=\"button\" id=\"botaoCategoria\" class=\"pz-an-pilula\">Selecione</button>\n                            <div id=\"listaCategoria\" class=\"pz-an-opcoes\" hidden>\n                                ";
for (const c of categorias) {
__o+="<button type=\"button\" class=\"pz-an-opcao\"";
__o+=__attr("value",c);
__o+=">";
__o+=__esc(c);
__o+="</button>";
__o+="\n";
}
__o+="\n                            </div>\n                            <input type=\"hidden\"";
__o+=Campos.input(ModeloTipo,Model,"Categoria",["type"]);
__o+=" />\n                        </div>\n                    </div>\n\n                    <div class=\"pz-an-dado\">\n                        <strong>Requer:</strong>\n                        <div class=\"pz-an-seletor\">\n                            <button type=\"button\" id=\"botaoRequer\" class=\"pz-an-pilula\">Nenhum</button>\n                            <div id=\"listaRequer\" class=\"pz-an-opcoes\" hidden>\n                                <label class=\"pz-an-opcao\"><input type=\"checkbox\" value=\"1\"";
__o+=__attr("checked",(regra & 1) == 1);
__o+=" /> CPF</label>\n                                <label class=\"pz-an-opcao\"><input type=\"checkbox\" value=\"2\"";
__o+=__attr("checked",(regra & 2) == 2);
__o+=" /> CadÚnico</label>\n                                ";
if (drogaria) {
__o+="<label class=\"pz-an-opcao\"><input type=\"checkbox\" value=\"4\"";
__o+=__attr("checked",(regra & 4) == 4);
__o+=" /> Receita</label>";
__o+="\n";
}
__o+="\n                            </div>\n                            <input type=\"hidden\" id=\"RegraRetirada\" name=\"RegraRetirada\"";
__o+=__attr("value",regra);
__o+=" />\n                        </div>\n                    </div>\n\n                    <div class=\"pz-an-dado\">\n                        <strong>Disponível:</strong>\n                        <input type=\"number\" min=\"1\" id=\"Quantidade\" name=\"Quantidade\" class=\"pz-an-pilula\" autocomplete=\"off\"";
__o+=__attr("value",Model.Quantidade > 0 ? String(Model.Quantidade) : "");
__o+=" placeholder=\"?\" />\n                    </div>\n\n                    <div class=\"pz-an-dado\">\n                        <strong>Quant. por cliente:</strong>\n                        <input type=\"number\" min=\"1\" id=\"QuantidadePorBeneficiario\" name=\"QuantidadePorBeneficiario\" class=\"pz-an-pilula\" autocomplete=\"off\"";
__o+=__attr("value",Model.QuantidadePorBeneficiario > 0 ? String(Model.QuantidadePorBeneficiario) : "");
__o+=" placeholder=\"?\" />\n                    </div>\n                </div>\n\n                <p class=\"pz-an-rotulo\">Observações:</p>\n                <input type=\"text\" maxlength=\"50\" class=\"";
__o+="pz-an-campo pz-an-obs"+__esc(__classeCampo(ModelState,"Observacoes"));
__o+="\" placeholder=\"Opcional\" autocomplete=\"off\"";
__o+=Campos.input(ModeloTipo,Model,"Observacoes",["type","maxlength","class","placeholder","autocomplete"]);
__o+=" />\n\n                <div class=\"pz-an-validade pz-an-v-neutra\" style=\"margin-top:12px;\">\n                    <div class=\"pz-an-data\">\n                        <input type=\"text\" id=\"validadeTexto\" class=\"pz-an-pilula\" placeholder=\"dd/mm/aaaa\" maxlength=\"10\" inputmode=\"numeric\" autocomplete=\"off\"";
__o+=__attr("value",textoData);
__o+=" />\n                        <button type=\"button\" id=\"botaoCalendario\" class=\"pz-an-calendario\" aria-label=\"Abrir calendário\">\n                            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                                <path d=\"M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5M1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4z\" />\n                            </svg>\n                        </button>\n                        <input type=\"date\" id=\"validadeCalendario\" class=\"pz-an-oculto\" tabindex=\"-1\" />\n                    </div>\n                    <span id=\"seloVencimento\" class=\"badge\">VENCE EM ...</span>\n                </div>\n            </div>\n        </fieldset>\n\n        <div class=\"pz-an-rodape\">\n            <div class=\"";
__o+="text-danger small mt-2 "+__esc(__classeResumo(ModelState,"All"));
__o+="\" data-valmsg-summary=\"true\">";
__o+=__resumoValidacao(ModelState,"All");
__o+="</div>\n\n            <div class=\"pz-an-botoes\">\n                <a class=\"";
__o+="pz-an-botao "+__esc(cancelandoEdicao ? "pz-an-laranja" : "pz-an-roxo");
__o+="\" href=\"";
__o+=__esc(Url.Action(editando ? "Index" : "Create","Anuncios",{"id":editando ? String(Model.Id) : null}));
__o+="\">\n                    <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/cancelar-anuncio.svg";
__o+="\" alt=\"\" width=\"22\" height=\"22\" />\n                    <span>";
__o+=__esc(somenteLeitura ? "Voltar" : cancelandoEdicao ? "Cancelar edição" : "Cancelar");
__o+="</span>\n                </a>\n\n                ";
if (editando && !somenteLeitura) {
__o+="<button type=\"submit\" class=\"pz-an-botao pz-an-vermelho\"";
__o+=__attr("formaction",Url.Action("Delete", "Anuncios", { id: Model.Id }));
__o+=" formmethod=\"post\" formnovalidate onclick=\"return confirm('Excluir este anúncio?')\">\n                        <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/excluir-anuncio.svg";
__o+="\" alt=\"\" width=\"22\" height=\"22\" />\n                        <span>Excluir</span>\n                    </button>";
__o+="\n";
}
__o+="\n\n                ";
if (!somenteLeitura) {
__o+="<button type=\"submit\" class=\"pz-an-botao pz-an-verde\">\n                        <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/confirmar-anuncio.svg";
__o+="\" alt=\"\" width=\"22\" height=\"22\" />\n                        <span>";
__o+=__esc(editando ? "Concluir" : "Adicionar");
__o+="</span>\n                    </button>";
__o+="\n";
}
__o+="\n            </div>\n        </div>\n    </div>\n</form>";
return {html:__o,layout:Layout,secoes};
};
Views["Anuncios/_FormAnuncioScripts"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/anuncio-form.js"+"?v=1";
__o+="\"></script>\n<script>\n    var botaoCategoria = document.getElementById(\"botaoCategoria\");\n    var listaCategoria = document.getElementById(\"listaCategoria\");\n    var campoCategoria = document.getElementById(\"Categoria\");\n    var opcoesCategoria = listaCategoria.querySelectorAll(\"button\");\n    var botaoRequer = document.getElementById(\"botaoRequer\");\n    var listaRequer = document.getElementById(\"listaRequer\");\n    var campoRegra = document.getElementById(\"RegraRetirada\");\n    var caixas = listaRequer.querySelectorAll(\"input[type=checkbox]\");\n\n    function atualizarCategoria() {\n        var valor = campoCategoria.value;\n\n        botaoCategoria.textContent = valor === \"\" ? \"Selecione\" : valor;\n        botaoCategoria.classList.toggle(\"pz-an-vazio\", valor === \"\");\n\n        for (var i = 0; i < opcoesCategoria.length; i++) {\n            opcoesCategoria[i].classList.toggle(\"ativa\", opcoesCategoria[i].value === valor);\n        }\n    }\n\n    function atualizarRequer() {\n        var soma = 0;\n        var nomes = [];\n\n        for (var i = 0; i < caixas.length; i++) {\n            if (caixas[i].checked) {\n                soma += Number(caixas[i].value);\n                nomes.push(caixas[i].parentElement.textContent.trim());\n            }\n        }\n\n        campoRegra.value = soma;\n        botaoRequer.textContent = nomes.length > 0 ? nomes.join(\", \") : \"Nenhum\";\n        botaoRequer.classList.toggle(\"pz-an-vazio\", nomes.length === 0);\n    }\n\n    botaoCategoria.addEventListener(\"click\", function () {\n        listaRequer.hidden = true;\n        listaCategoria.hidden = !listaCategoria.hidden;\n    });\n\n    botaoRequer.addEventListener(\"click\", function () {\n        listaCategoria.hidden = true;\n        listaRequer.hidden = !listaRequer.hidden;\n    });\n\n    document.addEventListener(\"click\", function (e) {\n        if (!e.target.closest(\".pz-an-seletor\")) {\n            listaCategoria.hidden = true;\n            listaRequer.hidden = true;\n        }\n    });\n\n    for (var i = 0; i < opcoesCategoria.length; i++) {\n        opcoesCategoria[i].addEventListener(\"click\", function () {\n            campoCategoria.value = this.value;\n            listaCategoria.hidden = true;\n            atualizarCategoria();\n        });\n    }\n\n    for (var j = 0; j < caixas.length; j++) {\n        caixas[j].addEventListener(\"change\", atualizarRequer);\n    }\n\n    atualizarCategoria();\n    atualizarRequer();\n</script>";
return {html:__o,layout:Layout,secoes};
};
Views["Anuncios/_PainelAnuncio"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Anuncio";
__o+="\n";
var nome = (Model.Estabelecimento && Model.Estabelecimento.NomeEstabelecimento) || "";
var dias = Dias(Model.DataVencimento);
var prazo = dias <= 5 ? "vermelho" : dias <= 10 ? "laranja" : dias <= 30 ? "amarelo" : "verde";
var textoSelo = dias < 0 ? "Vencido" : dias == 0 ? "Vence hoje" : dias == 1 ? "Vence amanhã" : "Vence em " + dias + " dias";
var ehDono = User.IsInRole("Estabelecimento") && String(Model.EstabelecimentoId) === String(User.Id);
var podeDenunciar = User.IsInRole("Beneficiario");
function TextoRegra(valor) {
        var nomes = [];
        if ((valor & 1) === 1) nomes.push("CPF");
        if ((valor & 2) === 2) nomes.push("CadÚnico");
        if ((valor & 4) === 4) nomes.push("Receita");
        return nomes.length > 0 ? nomes.join(", ") : "Nada";
    }

__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/anuncio.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/popups.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/denuncias.css"+"?v=1";
__o+="\" />\n\n<div id=\"popupAnuncio\" class=\"pz-popup\">\n    <div class=\"pz-popup-caixa\">\n        <div";
__o+=__attr("class",podeDenunciar ? "pz-popup-acoes" : "");
__o+=">\n            ";
if (podeDenunciar) {
__o+="<input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />";
__o+="\n";
__o+="<button type=\"button\" class=\"pz-popup-denunciar\"";
__o+=__attr("data-id",Model.Id);
__o+=" aria-label=\"Denunciar anúncio\" title=\"Denunciar anúncio\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n                        <path d=\"M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001\" />\n                    </svg>\n                </button>";
__o+="\n";
}
__o+="\n\n            <button type=\"button\" class=\"pz-popup-fechar btn-fechar-detalhes\" aria-label=\"Fechar\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n                    <path d=\"M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708\" />\n                </svg>\n            </button>\n        </div>\n\n        <div class=\"pz-popup-corpo\">\n            <div class=\"pz-an-card pz-an-curvo\">\n                <div class=\"pz-an-foto\">\n                    ";
if (!string.IsNullOrEmpty(Model.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(Model.ImagemCaminho));
__o+=__attr("alt",Model.Nome);
__o+=" />";
__o+="\n";
}
else {
__o+="<span>Sem foto</span>";
__o+="\n";
}
__o+="\n                </div>\n\n                <div class=\"pz-an-corpo\">\n                    <h4 class=\"pz-an-nome-fixo\">";
__o+=__esc(Model.Nome);
__o+="</h4>\n                    <p class=\"pz-an-estab\">";
__o+=__esc(nome);
__o+="</p>\n\n                    <div class=\"pz-an-dados\">\n                        <div class=\"pz-an-dado\"><strong>Categoria:</strong><span>";
__o+=__esc(Model.Categoria);
__o+="</span></div>\n                        <div class=\"pz-an-dado\"><strong>Requer:</strong><span>";
__o+=__esc(TextoRegra(Model.RegraRetirada));
__o+="</span></div>\n                        <div class=\"pz-an-dado\"><strong>Disponível:</strong><span>";
__o+=__esc(Model.Quantidade);
__o+="</span></div>\n                        <div class=\"pz-an-dado\"><strong>Quant. por cliente:</strong><span>";
__o+=__esc(Model.QuantidadePorBeneficiario);
__o+="</span></div>\n                    </div>\n\n                    ";
if (!string.IsNullOrWhiteSpace(Model.Observacoes)) {
__o+="<p class=\"pz-an-rotulo\">Observações:</p>";
__o+="\n";
__o+="<p class=\"pz-an-texto-obs\">";
__o+=__esc(Model.Observacoes);
__o+="</p>";
__o+="\n";
}
__o+="\n\n                    <div class=\"";
__o+="pz-an-validade pz-prazo-"+__esc(prazo);
__o+="\">\n                        <div class=\"pz-an-data\"><span>";
__o+=__esc(FormatarData(Model.DataVencimento));
__o+="</span></div>\n                        <span class=\"badge rounded-pill\">";
__o+=__esc(textoSelo);
__o+="</span>\n                    </div>\n\n                    <div class=\"pz-an-botoes\">\n                        ";
if (User.IsInRole("Beneficiario") || !(User.Identity?.IsAuthenticated ?? false)) {
__o+="<button type=\"button\" class=\"pz-an-botao pz-an-verde btn-adicionar-carrinho\"";
__o+=__attr("data-id",Model.Id);
__o+=">\n                                <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/carrinho-anuncio.svg";
__o+="\" alt=\"\" width=\"24\" height=\"24\" />\n                                <span>Adicionar</span>\n                            </button>";
__o+="\n";
}
__o+="\n\n                        ";
if (!ehDono) {
__o+="<a class=\"pz-an-botao pz-an-azul\" href=\"";
__o+=__esc(Url.Action("Perfil","Estabelecimentos",{"id":Model.EstabelecimentoId}));
__o+="\">\n                                <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/mercado-anuncio.svg";
__o+="\" alt=\"\" width=\"24\" height=\"24\" />\n                                <span>Ver mercado</span>\n                            </a>";
__o+="\n";
}
__o+="\n\n                        ";
if (ehDono) {
__o+="<a class=\"pz-an-botao pz-an-verde\" href=\"";
__o+=__esc(Url.Action("Edit","Anuncios",{"id":Model.Id}));
__o+="\">\n                                <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/mercado-anuncio.svg";
__o+="\" alt=\"\" width=\"24\" height=\"24\" />\n                                <span>Editar Anúncio</span>\n                            </a>";
__o+="\n";
__o+="<form method=\"post\" style=\"display:contents\" action=\"";
__o+=__esc(Url.Action("Delete","Anuncios",{"id":Model.Id}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                                <button type=\"submit\" class=\"pz-an-botao pz-an-vermelho\" data-confirmar data-confirmar-titulo=\"Excluir anúncio?\"";
__o+=__attr("data-confirmar-texto","Tem certeza que quer excluir " + Model.Nome + "?");
__o+=" data-confirmar-botao=\"Excluir\">\n                                    <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/excluir-anuncio.svg";
__o+="\" alt=\"\" width=\"24\" height=\"24\" />\n                                    <span>Excluir Anúncio</span>\n                                </button>\n                            </form>";
__o+="\n";
}
__o+="\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Anuncios/_PerfilEmbutido"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Estabelecimento";
__o+="\n";
var anuncios = ViewData["Anuncios"] || [];
var endereco = Model.Logradouro + ", " + Model.Numero + " — " + Model.Bairro + ", " + Model.Cidade + "/" + Model.Estado;
var linkMapa = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(Model.Logradouro + ", " + Model.Numero + ", " + Model.Bairro + ", " + Model.Cidade + " - " + Model.Estado).replace(/[!\x27()*]/g, function (ch) { return "%" + ch.charCodeAt(0).toString(16).toUpperCase(); });
var linkTelefone = string.IsNullOrEmpty(Model.Telefone) ? "" : "tel:" + Model.Telefone.replace(/[^\d+]/g, "");
var notaMedia = ViewData["NotaMedia"] != null ? Number(ViewData["NotaMedia"]) : null;
var totalAvaliacoes = ViewData["TotalAvaliacoes"] != null ? Number(ViewData["TotalAvaliacoes"]) : 0;
var estrelasCheias = notaMedia !== null ? Math.round(notaMedia) : 0;
var selecionadoId = ViewData["SelecionadoId"];
__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/home.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/avaliacoes.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/popups.css"+"?v=1";
__o+="\" />\n\n\n<style>\n    .pz-meus-perfil {\n        position: relative;\n        display: flex;\n        flex-direction: column;\n        min-width: 0;\n        min-height: 0;\n        overflow: hidden;\n        border: 1px solid #ececec;\n        border-radius: 24px;\n        background-color: #f6f7f6;\n        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);\n    }\n\n    .pz-pe-rolagem {\n        flex: 1;\n        min-height: 0;\n        overflow-y: auto;\n        padding-bottom: 16px;\n    }\n\n    .pz-pe-capa {\n        height: 240px;\n        background-color: #dfe5e1;\n    }\n\n        .pz-pe-capa img {\n            display: block;\n            width: 100%;\n            height: 100%;\n            object-fit: cover;\n        }\n\n    .pz-pe-info {\n        position: relative;\n        margin-top: -32px;\n        padding: 24px 20px 12px;\n        border-radius: 32px 32px 0 0;\n        background-color: #f6f7f6;\n        text-align: center;\n    }\n\n    .pz-pe-titulo {\n        margin: 0 0 8px;\n        font-size: 1.7rem;\n        font-weight: 700;\n        color: #12261b;\n    }\n\n    .pz-pe-texto {\n        margin: 0 0 6px;\n        font-size: 1.05rem;\n        color: #555555;\n    }\n\n        .pz-pe-texto a {\n            color: inherit;\n            text-decoration: none;\n        }\n\n    .pz-pe-anuncios {\n        padding-top: 8px;\n    }\n\n    .pz-meus-perfil .grade-anuncios {\n        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;\n        gap: 10px;\n        max-width: none;\n        margin: 0;\n        padding: 0 16px;\n    }\n\n        .pz-meus-perfil .grade-anuncios > .col {\n            cursor: pointer;\n            border-radius: 22px;\n        }\n\n    @media (min-width: 768px) {\n        .pz-meus-perfil .grade-anuncios > .pz-anuncio-selecionado {\n            outline: 3px solid #03a057;\n            outline-offset: 2px;\n        }\n    }\n\n    .pz-meus-perfil .pz-anuncio {\n        border-radius: 18px;\n    }\n\n    .pz-meus-perfil .pz-anuncio-imagem {\n        aspect-ratio: 3 / 2;\n    }\n\n        .pz-meus-perfil .pz-anuncio-corpo,\n        .pz-meus-perfil .pz-anuncio-imagem + .pz-anuncio-corpo {\n            margin-top: 0;\n            padding: 8px 10px;\n            border-radius: 0;\n        }\n\n    .pz-meus-perfil .pz-anuncio-nome {\n        font-size: 0.85rem;\n    }\n\n    .pz-meus-perfil .pz-anuncio-loja {\n        margin-bottom: 6px;\n        font-size: 0.75rem;\n    }\n\n    .pz-meus-perfil .pz-anuncio-rodape {\n        flex-wrap: wrap;\n        gap: 4px;\n    }\n\n    .pz-meus-perfil .pz-anuncio-qtd {\n        font-size: 0.75rem;\n    }\n\n    .pz-meus-perfil .pz-anuncio-selo {\n        padding: 2px 6px;\n        font-size: 0.62rem;\n    }\n\n    .pz-pe-vazio {\n        margin: 24px 16px;\n        text-align: center;\n        color: #777777;\n    }\n\n    body.dark-mode .pz-meus-perfil {\n        background-color: #1a1a1a;\n        border-color: #3c3c3c;\n    }\n\n    body.dark-mode .pz-pe-capa {\n        background-color: #2a2a2a;\n    }\n\n    body.dark-mode .pz-pe-info {\n        background-color: #1a1a1a;\n    }\n\n    body.dark-mode .pz-pe-titulo {\n        color: #f1f1f1;\n    }\n\n    body.dark-mode .pz-pe-texto,\n    body.dark-mode .pz-pe-vazio {\n        color: #bbbbbb;\n    }\n\n        body.dark-mode .pz-pe-texto a {\n            color: inherit !important;\n        }\n</style>\n\n<div class=\"pz-meus-perfil\">\n    <div class=\"pz-pe-rolagem\">\n        <div class=\"pz-pe-capa\">\n            ";
if (!string.IsNullOrEmpty(Model.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(Model.ImagemCaminho));
__o+=" alt=\"";
__o+="Foto de "+__esc(Model.NomeEstabelecimento);
__o+="\" />";
__o+="\n";
}
__o+="\n        </div>\n\n        <div class=\"pz-pe-info\">\n            <h2 class=\"pz-pe-titulo\">";
__o+=__esc(Model.NomeEstabelecimento);
__o+="</h2>\n\n            <div class=\"pz-loja-nota\">\n                ";
if (notaMedia !== null) {
__o+="<span class=\"pz-loja-estrelas\" aria-label=\"";
__o+="Nota "+__esc(notaMedia.toFixed(1))+" de 5";
__o+="\">\n                        ";
for (var i = 1; i <= 5; i++) {
__o+=__esc(i <= estrelasCheias ? "★" : "☆");
}
__o+="\n                    </span>";
__o+="\n";
}
else {
__o+="<span>Ainda sem avaliações</span>";
__o+="\n";
}
__o+="\n            </div>\n\n            <p class=\"pz-pe-texto\"><a";
__o+=__attr("href",linkMapa);
__o+=" target=\"_blank\" rel=\"noopener\">";
__o+=__esc(endereco);
__o+="</a></p>\n\n            ";
if (!string.IsNullOrEmpty(Model.Telefone)) {
__o+="<p class=\"pz-pe-texto\"><a";
__o+=__attr("href",linkTelefone);
__o+=">";
__o+=__esc(Model.Telefone);
__o+="</a></p>";
__o+="\n";
}
__o+="\n        </div>\n\n        <div class=\"pz-pe-anuncios\">\n            ";
if (!anuncios.Any()) {
__o+="<p class=\"pz-pe-vazio\">Você não tem anúncios ativos no momento.</p>";
__o+="\n";
}
else {
__o+="<div class=\"grade-anuncios\">\n                    ";
for (const anuncio of anuncios) {
__o+="<div class=\"";
__o+="col "+__esc(anuncio.Id == selecionadoId ? "pz-anuncio-selecionado" : "");
__o+="\"";
__o+=__attr("data-anuncio",anuncio.Id);
__o+=__attr("data-busca",(anuncio.Nome + " " + anuncio.Categoria).toLowerCase());
__o+=">\n                            ";
__o+=__partial("_CardAnuncio",anuncio,ctx);
__o+="\n                        </div>";
__o+="\n";
}
__o+="\n                </div>";
__o+="\n";
__o+="<p id=\"perfilSemResultado\" class=\"pz-pe-vazio d-none\">Nenhum anúncio encontrado.</p>";
__o+="\n";
}
__o+="\n        </div>\n    </div>\n</div>\n\n<script>\n    var perfil = document.querySelector('.pz-meus-perfil');\n\n    perfil.addEventListener('click', function (e) {\n        if (e.target.closest('a[href]')) {\n            return;\n        }\n\n        var item = e.target.closest('[data-anuncio]');\n\n        if (!item) {\n            return;\n        }\n\n        e.preventDefault();\n        e.stopPropagation();\n        window.location.href = '";
__o+=__esc(Url.Action("Index", "Anuncios"));
__o+="?abrir=true&id=' + item.getAttribute('data-anuncio');\n    }, true);\n</script>";
return {html:__o,layout:Layout,secoes};
};
Views["Avaliacoes/_Quadro"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="QuadroAvaliacoes";
__o+="\n<div class=\"pz-av\">\n    <input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n\n    ";
if (Model.MinhaNota > 0) {
__o+="<div class=\"pz-av-minha\"";
__o+=__attr("data-nota",Model.MinhaNota);
__o+=">\n            <div class=\"pz-av-minha-titulo\">Sua avaliação</div>\n            <div class=\"pz-av-estrelas\">\n                ";
for (var s = 1; s <= 5; s++) {
__o+="<button type=\"button\" class=\"";
__o+="pz-av-estrela "+__esc(s <= Model.MinhaNota ? "ativa" : "");
__o+="\"";
__o+=__attr("data-valor",s);
__o+=" aria-label=\"";
__o+=__esc(s)+" estrelas";
__o+="\">★</button>";
__o+="\n";
}
__o+="\n            </div>\n            <button type=\"button\" class=\"pz-av-editar\">Editar</button>\n        </div>";
__o+="\n";
}
__o+="\n\n    <div class=\"pz-av-resumo\">\n        ";
for (var s = 5; s >= 1; s--) {
var qtd = Model.Distribuicao[s - 1];
var pct = Model.Total > 0 ? Math.floor(qtd * 100 / Model.Total) : 0;
__o+="<div class=\"pz-av-linha\">\n                <span class=\"pz-av-rotulo\">";
__o+=__esc(s);
__o+=" ★</span>\n                <div class=\"pz-av-barra\">\n                    <div class=\"pz-av-barra-cheia\" style=\"";
__o+="width:"+__esc(pct)+"%";
__o+="\"></div>\n                </div>\n                <span class=\"pz-av-qtd\">";
__o+=__esc(qtd);
__o+="</span>\n            </div>";
__o+="\n";
}
__o+="\n    </div>\n\n    <div class=\"pz-av-lista\">\n        <div class=\"pz-av-lista-titulo\">Comentários</div>\n\n        ";
if (Model.Comentarios.length === 0) {
__o+="<p class=\"pz-av-vazio\">Nenhum comentário ainda.</p>";
__o+="\n";
}
__o+="\n\n        ";
for (const c of Model.Comentarios) {
__o+="<div class=\"";
__o+="pz-av-item "+__esc(c.Minha ? "minha" : "");
__o+="\"";
__o+=__attr("data-id",c.Id);
__o+=">\n                <div class=\"pz-av-item-topo\">\n                    <strong>";
__o+=__esc(c.Nome);
__o+="</strong>\n                    <span class=\"pz-av-nota\">";
__o+=__esc("★".repeat(c.Nota));
__o+=__esc("☆".repeat(5 - c.Nota));
__o+="</span>\n                </div>\n\n                <p class=\"pz-av-texto\">";
__o+=__esc(c.Texto);
__o+="</p>\n                <small class=\"pz-av-data\">";
__o+=__esc(FormatarData(c.Data));
__o+="</small>\n\n                <div class=\"pz-av-acoes\">\n                    ";
if (Model.PodeReagir && !c.Minha) {
__o+="<button type=\"button\" class=\"";
__o+="pz-av-reacao "+__esc(c.MinhaReacao == 1 ? "ativa" : "");
__o+="\" data-positiva=\"true\">Gostei ";
__o+=__esc(c.Positivas);
__o+="</button>";
__o+="\n";
if (c.Denunciado) {
__o+="<button type=\"button\" class=\"pz-av-link pz-av-retirar\" data-alvo=\"Comentario\">Retirar denúncia</button>";
__o+="\n";
}
else {
__o+="<button type=\"button\" class=\"pz-av-link pz-av-denunciar\" data-alvo=\"Comentario\">Denunciar</button>";
__o+="\n";
}
}
else {
__o+="<span class=\"pz-av-contagem\">Gostei ";
__o+=__esc(c.Positivas);
__o+="</span>";
__o+="\n";
}
__o+="\n\n                    ";
if (c.Minha) {
__o+="<button type=\"button\" class=\"pz-av-link pz-av-editar-comentario\">Editar</button>";
__o+="\n";
__o+="<button type=\"button\" class=\"pz-av-link pz-av-excluir-comentario\">Excluir</button>";
__o+="\n";
}
__o+="\n                </div>\n\n                ";
if (c.Resposta != null) {
__o+="<div class=\"pz-av-resposta\">\n                        <strong>Resposta do estabelecimento</strong>\n                        <p>";
__o+=__esc(c.Resposta);
__o+="</p>\n                        <small>";
__o+=__esc(c.DataResposta ? FormatarData(c.DataResposta) + " " + String(c.DataResposta).slice(11, 16) : "");
__o+="</small>\n\n                        ";
if (Model.PodeResponder) {
__o+="<button type=\"button\" class=\"pz-av-link pz-av-excluir-resposta\">Excluir resposta</button>";
__o+="\n";
}
__o+="\n\n                        ";
if (Model.EhBeneficiario) {
if (c.RespostaDenunciada) {
__o+="<button type=\"button\" class=\"pz-av-link pz-av-retirar\" data-alvo=\"Resposta\">Retirar denúncia</button>";
__o+="\n";
}
else {
__o+="<button type=\"button\" class=\"pz-av-link pz-av-denunciar\" data-alvo=\"Resposta\">Denunciar resposta</button>";
__o+="\n";
}
}
__o+="\n                    </div>";
__o+="\n";
}
else if (Model.PodeResponder) {
__o+="<div class=\"pz-av-responder\">\n                        <input type=\"text\" class=\"pz-av-campo pz-av-campo-resposta\" maxlength=\"500\" placeholder=\"Responder este comentário\" />\n                        <button type=\"button\" class=\"pz-av-enviar-resposta\">Responder</button>\n                    </div>";
__o+="\n";
}
__o+="\n            </div>";
__o+="\n";
}
__o+="\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Beneficiarios/Create"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Beneficiario";
__o+="\n";
ViewData["Title"] = "Criar conta";
__o+="\n\n<div class=\"w-100 p-3\">\n    <div class=\"text-center mb-4\">\n        <img src=\"";
__o+=__esc(BASE)+"img/logo-pague-zero-animado.svg";
__o+="\" alt=\"Logo Pague Zero\" style=\"width:40px;height:40px;\" />\n        <h2 class=\"Font1 mt-2\">Pague Zero</h2>\n        <h4 class=\"text-muted\">Criar conta</h4>\n    </div>\n    <hr />\n\n    <form method=\"post\" action=\"";
__o+=__esc(Url.Action("Create","Beneficiarios",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n        <div class=\"";
__o+="text-danger "+__esc(__classeResumo(ModelState,"ModelOnly"));
__o+="\" data-valmsg-summary=\"true\">";
__o+=__resumoValidacao(ModelState,"ModelOnly");
__o+="</div>\n\n        <div class=\"form-group\">\n            <label class=\"control-label\"";
__o+=" for=\"NomeCompleto\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"NomeCompleto"));
__o+="</label>\n            <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"NomeCompleto"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"NomeCompleto",["class"]);
__o+=" />\n            <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"NomeCompleto"));
__o+="\" data-valmsg-for=\"NomeCompleto\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["NomeCompleto"])||"");
__o+="</span>\n        </div>\n\n        <div class=\"form-group\">\n            <label class=\"control-label\"";
__o+=" for=\"NomeUsuario\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"NomeUsuario"));
__o+="</label>\n            <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"NomeUsuario"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"NomeUsuario",["class"]);
__o+=" />\n            <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"NomeUsuario"));
__o+="\" data-valmsg-for=\"NomeUsuario\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["NomeUsuario"])||"");
__o+="</span>\n        </div>\n\n        <div class=\"form-group\">\n            <label class=\"control-label\"";
__o+=" for=\"EmailUsuario\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"EmailUsuario"));
__o+="</label>\n            <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"EmailUsuario"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"EmailUsuario",["class"]);
__o+=" />\n            <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"EmailUsuario"));
__o+="\" data-valmsg-for=\"EmailUsuario\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["EmailUsuario"])||"");
__o+="</span>\n        </div>\n\n        <div class=\"form-group\">\n            <label class=\"control-label\"";
__o+=" for=\"SenhalUsuario\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"SenhalUsuario"));
__o+="</label>\n            <input type=\"password\" class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"SenhalUsuario"));
__o+="\" autocomplete=\"new-password\"";
__o+=Campos.input(ModeloTipo,Model,"SenhalUsuario",["type","class","autocomplete"]);
__o+=" />\n            <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"SenhalUsuario"));
__o+="\" data-valmsg-for=\"SenhalUsuario\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["SenhalUsuario"])||"");
__o+="</span>\n        </div>\n\n        <div class=\"form-group\">\n            <label for=\"confirmarSenha\" class=\"control-label\">Confirmar senha</label>\n            <input id=\"confirmarSenha\" name=\"confirmarSenha\" type=\"password\" class=\"form-control Camp_Login\" autocomplete=\"new-password\" />\n            <span class=\"";
__o+=__esc(__classeValidacao(ModelState, "confirmarSenha"))+" text-danger";
__o+="\" data-valmsg-for=\"confirmarSenha\" data-valmsg-replace=\"true\">";
__o+=__esc(ModelState["confirmarSenha"] || "");
__o+="</span>\n        </div>\n\n        <div class=\"form-group d-flex align-items-center justify-content-center mt-3\">\n            <input type=\"submit\" value=\"Criar conta\" class=\"btn btn-success BotaoVerde\" />\n        </div>\n    </form>\n\n    ";
__o+=__partial("_BotaoGoogle","beneficiario",ctx);
__o+="\n\n    <div class=\"mt-3\">\n        <a href=\"#\" data-mostrar-login class=\"d-flex align-items-center justify-content-center Link_Cinza\">Cancelar</a>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Carrinho/_Carrinho"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var codigo = Model.Codigo.slice(0, 4) + " " + Model.Codigo.slice(4);
var noCarrinho = Model.Itens.filter(function (i) { return i.Status === "Selecionado"; });
var doados = Model.Itens.filter(function (i) { return i.Status === "Resgatado"; });
var grupos = [];
noCarrinho.forEach(function (i) {
        var g = grupos.find(function (x) { return x.Item.AnuncioId === i.AnuncioId; });

        if (g) {
            g.Qtd++;
        } else {
            grupos.push({ Item: i, Qtd: 1 });
        }
    });
grupos.sort(function (a, b) { return a.Item.Anuncio.DataVencimento < b.Item.Anuncio.DataVencimento ? -1 : a.Item.Anuncio.DataVencimento > b.Item.Anuncio.DataVencimento ? 1 : 0; });
var lotados = grupos
        .filter(function (g) { return g.Qtd >= Math.min(g.Item.Anuncio.QuantidadePorBeneficiario, g.Item.Anuncio.Quantidade); })
        .map(function (g) { return g.Item.AnuncioId; });
var doacoes = [];
doados.forEach(function (i) {
        var chave = i.Anuncio.EstabelecimentoId + "|" + i.DataResgatado;
        var lista = doacoes.find(function (l) { return l.chave === chave; });

        if (!lista) {
            lista = { chave: chave, itens: [] };
            doacoes.push(lista);
        }

        lista.itens.push(i);
    });
doacoes = doacoes.map(function (l) { return l.itens.sort(function (a, b) { return a.Id - b.Id; }); });
doacoes.sort(function (a, b) { return a[0].DataResgatado < b[0].DataResgatado ? 1 : a[0].DataResgatado > b[0].DataResgatado ? -1 : 0; });
var meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
var iconeMercado = HtmlString("<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 9l1.5-5h13L20 9'/><path d='M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0 2.5 2.5 0 0 0 5 0'/><path d='M5 12v8h14v-8'/></svg>");
var iconeDrogaria = HtmlString("<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M12 8v8M8 12h8'/></svg>");
var iconeRecibo = HtmlString("<svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z'/><path d='M9 8h6M9 12h6'/></svg>");
__o+="\n\n<div id=\"carrinhoRaiz\" class=\"p-3 w-100\"";
__o+=__attr("data-usuario",User.Identity.Name);
__o+=__attr("data-ids",lotados.join(","));
__o+=">\n\n    <div id=\"telaCarrinho\">\n\n        <div class=\"carrinho-codigo rounded-4 p-3 mb-3\">\n            <small class=\"d-block\">CÓDIGO DO CARRINHO</small>\n            <div class=\"d-flex justify-content-between align-items-center gap-2\">\n                <span class=\"carrinho-codigo-texto\">";
__o+=__esc(codigo);
__o+="</span>\n                <div class=\"d-flex gap-2\">\n                    <button type=\"button\" id=\"btnCopiarCodigo\" class=\"btn btn-sm carrinho-btn\"";
__o+=__attr("data-codigo",Model.Codigo);
__o+=">Copiar</button>\n                    <button type=\"button\" id=\"btnTrocarCodigo\" class=\"btn btn-sm carrinho-btn\">Trocar</button>\n                </div>\n            </div>\n        </div>\n\n        <div class=\"d-flex flex-column gap-2\">\n            ";
for (const grupo of grupos) {
var anuncio = grupo.Item.Anuncio;
var dias = Dias(anuncio.DataVencimento);
var limite = Math.min(anuncio.QuantidadePorBeneficiario, anuncio.Quantidade);
__o+="<div class=\"carrinho-item d-flex align-items-center gap-2 border rounded-4 p-2\"";
__o+=__attr("data-perfil",anuncio.Estabelecimento.Perfil);
__o+=__attr("data-busca",(anuncio.Nome + " " + anuncio.Estabelecimento.NomeEstabelecimento).toLowerCase());
__o+=">\n                    <div class=\"btn-detalhes-anuncio d-flex align-items-center gap-2 flex-grow-1 overflow-hidden\"";
__o+=__attr("data-id",anuncio.Id);
__o+=" role=\"button\" style=\"cursor:pointer;min-width:0;\">\n                        ";
if (anuncio.ImagemCaminho) {
__o+="<img";
__o+=__attr("src",Imagem(anuncio.ImagemCaminho));
__o+=__attr("alt",anuncio.Nome);
__o+=" class=\"rounded-3 object-fit-cover flex-shrink-0\" style=\"width:56px;height:56px;\" />";
__o+="\n";
}
__o+="\n                        <div class=\"flex-grow-1 overflow-hidden\">\n                            <div class=\"fw-semibold text-truncate\">";
__o+=__esc(anuncio.Nome);
__o+="</div>\n                            <div class=\"text-muted small text-truncate\">";
__o+=__esc(anuncio.Estabelecimento.NomeEstabelecimento);
__o+="</div>\n                            <span class=\"";
__o+="badge text-bg-"+__esc(dias <= 5 ? "danger" : "warning");
__o+="\">";
__o+=__esc(dias == 0 ? "Vence hoje" : dias == 1 ? "Vence amanhã" : "Vence em " + dias + " dias");
__o+="</span>\n                            <span class=\"badge text-bg-secondary\">";
__o+=__esc(grupo.Qtd);
__o+=" de ";
__o+=__esc(limite);
__o+="</span>\n                        </div>\n                    </div>\n                    <button type=\"button\" class=\"btn btn-sm text-danger btn-remover-carrinho\"";
__o+=__attr("data-id",anuncio.Id);
__o+=" aria-label=\"Remover uma unidade\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z\" />\n                            <path d=\"M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z\" />\n                        </svg>\n                    </button>\n                </div>";
__o+="\n";
}
__o+="\n        </div>\n\n        <p id=\"carrinhoVazio\" class=\"text-muted text-center mt-3 d-none\">Nenhum produto no carrinho.</p>\n\n        <div class=\"carrinho-filtros d-flex justify-content-center gap-2\">\n            <input type=\"radio\" class=\"btn-check\" name=\"filtroCarrinho\" id=\"filtroTodos\" value=\"\" checked />\n            <label class=\"btn btn-outline-success btn-sm rounded-pill\" for=\"filtroTodos\">Todos</label>\n            <input type=\"radio\" class=\"btn-check\" name=\"filtroCarrinho\" id=\"filtroMercados\" value=\"0\" />\n            <label class=\"btn btn-outline-success btn-sm rounded-pill\" for=\"filtroMercados\">Mercados</label>\n            <input type=\"radio\" class=\"btn-check\" name=\"filtroCarrinho\" id=\"filtroDrogarias\" value=\"1\" />\n            <label class=\"btn btn-outline-success btn-sm rounded-pill\" for=\"filtroDrogarias\">Drogarias</label>\n        </div>\n\n    </div>\n\n    <div id=\"telaHistorico\" class=\"d-none\">\n        <p id=\"historicoVazio\" class=\"";
__o+="text-muted text-center mt-3 "+__esc(doacoes.length > 0 ? "d-none" : "");
__o+="\">Nenhuma doação realizada ainda.</p>\n\n        <div id=\"historicoLista\" class=\"d-flex flex-column gap-2\">\n            ";
for (const lista of doacoes) {
var primeiro = lista[0];
var loja = primeiro.Anuncio.Estabelecimento;
var drogaria = loja && loja.Perfil === 1;
var data = primeiro.DataResgatado;
var dataTexto = data.slice(8, 10) + " " + meses[parseInt(data.slice(5, 7), 10) - 1] + " " + data.slice(0, 4);
var numero = String(primeiro.Id).padStart(4, "0");
var produtos = [];
lista.forEach(function (i) {
                    var g = produtos.find(function (x) { return x.Item.AnuncioId === i.AnuncioId; });

                    if (g) {
                        g.Qtd++;
                    } else {
                        produtos.push({ Item: i, Qtd: 1 });
                    }
                });
var busca = ((loja ? loja.NomeEstabelecimento : "") + " " + produtos.map(function (p) { return p.Item.Anuncio.Nome; }).join(" ")).toLowerCase();
__o+="<div class=\"historico-item pz-doa-pasta\"";
__o+=__attr("data-busca",busca);
__o+=__attr("data-perfil",loja.Perfil);
__o+=">\n                    <div class=\"pz-doa-pasta-topo\">\n                        ";
if (loja && loja.ImagemCaminho) {
__o+="<img";
__o+=__attr("src",Imagem(loja.ImagemCaminho));
__o+=__attr("alt",loja.NomeEstabelecimento);
__o+=" class=\"pz-doa-icone\" style=\"object-fit:cover;\" />";
__o+="\n";
}
else {
__o+="<div class=\"";
__o+="pz-doa-icone "+__esc(drogaria ? "drogaria" : "mercado");
__o+="\">\n                                ";
__o+=__esc(drogaria ? iconeDrogaria : iconeMercado);
__o+="\n                            </div>";
__o+="\n";
}
__o+="\n                        <div class=\"overflow-hidden\">\n                            <div class=\"pz-doa-loja text-truncate\">";
__o+=__esc(loja.NomeEstabelecimento);
__o+="</div>\n                            <div class=\"pz-doa-data\">";
__o+=__esc(dataTexto);
__o+=" • Doação #";
__o+=__esc(numero);
__o+="</div>\n                        </div>\n                    </div>\n\n                    <div class=\"pz-doa-itens\">\n                        <div class=\"pz-doa-miniaturas\">\n                            ";
for (const p of produtos.slice(0, 2)) {
var nome = p.Item.Anuncio.Nome || "";
var caminho = Imagem(p.Item.Anuncio.ImagemCaminho);
if (caminho) {
__o+="<img";
__o+=__attr("src",caminho);
__o+=__attr("alt",nome);
__o+=" class=\"pz-doa-mini\" />";
__o+="\n";
}
else {
__o+="<div class=\"pz-doa-mini\">";
__o+=__esc(nome.length > 0 ? nome.charAt(0).toUpperCase() : "?");
__o+="</div>";
__o+="\n";
}
}
__o+="\n                            ";
if (produtos.length > 2) {
__o+="<div class=\"pz-doa-mini\">+";
__o+=__esc(produtos.length - 2);
__o+="</div>";
__o+="\n";
}
__o+="\n                        </div>\n                        <div class=\"overflow-hidden\">\n                            <div class=\"pz-doa-prod-nome text-truncate\">";
__o+=__esc(produtos[0].Item.Anuncio.Nome);
__o+="</div>\n                            <div class=\"pz-doa-selo\">RECEBIDO</div>\n                            <div class=\"pz-doa-detalhe\">\n                                ";
__o+=__esc(produtos.length === 1 ? "Qtd: " + produtos[0].Qtd + " un" : "e mais " + (produtos.length - 1) + " produtos");
__o+="\n                            </div>\n                        </div>\n                    </div>\n\n                    <button type=\"button\" class=\"pz-doa-ver\"";
__o+=__attr("data-id",primeiro.Id);
__o+=">\n                        Ver Comprovante e Avaliar ";
__o+=__esc(iconeRecibo);
__o+="\n                    </button>\n                </div>";
__o+="\n";
}
__o+="\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Carrinho/_DoacaoDetalhe"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var meses = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
var primeiro = Model[0];
var nomeLoja = primeiro.Anuncio.Estabelecimento.NomeEstabelecimento || "-";
var estabelecimentoId = primeiro.Anuncio.EstabelecimentoId;
var numero = String(Math.min.apply(null, Model.map(function (i) { return i.Id; }))).padStart(4, "0");
var data = primeiro.DataResgatado;
var dataTexto = data.slice(8, 10) + " " + meses[parseInt(data.slice(5, 7), 10) - 1] + " " + data.slice(0, 4) + " às " + data.slice(11, 16);
var produtos = [];
Model.forEach(function (i) {
        var g = produtos.find(function (x) { return x.Item.AnuncioId === i.AnuncioId; });

        if (g) {
            g.Qtd++;
        } else {
            produtos.push({ Item: i, Qtd: 1 });
        }
    });
var notasLojas = ViewBag.NotasLojas;
var notasProdutos = ViewBag.NotasProdutos;
var comentariosLojas = ViewBag.ComentariosLojas;
var notaLoja = notasLojas[estabelecimentoId] || 0;
var comentarioLoja = comentariosLojas[estabelecimentoId] || "";
var estrela = HtmlString("<svg viewBox='0 0 24 24'><polygon points='12,2 15.1,8.6 22,9.3 16.8,14 18.3,21 12,17.4 5.7,21 7.2,14 2,9.3 8.9,8.6'/></svg>");
var iconeLoja = HtmlString("<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 9l1.5-5h13L20 9'/><path d='M4 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 6 0 2.5 2.5 0 0 0 5 0'/><path d='M5 12v8h14v-8'/></svg>");
var iconeRecibo = HtmlString("<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z'/><path d='M9 8h6M9 12h6'/></svg>");
__o+="\n\n<div id=\"modalDoacao\" class=\"pz-doa-fundo\">\n    <div class=\"pz-doa-folha\">\n\n        <div class=\"pz-doa-topo\">\n            <div class=\"pz-doa-alca\"></div>\n            <div class=\"pz-doa-cabecalho\">\n                <div class=\"overflow-hidden\">\n                    <div class=\"pz-doa-titulo\">Detalhes da Doação</div>\n                    <div class=\"pz-doa-sub text-truncate\">";
__o+=__esc(nomeLoja);
__o+=" • #";
__o+=__esc(numero);
__o+="</div>\n                </div>\n                <button type=\"button\" class=\"pz-doa-fechar\" aria-label=\"Fechar\">&#10005;</button>\n            </div>\n        </div>\n\n        <form id=\"formAvaliacao\" method=\"post\"";
__o+=__attr("action",BASE.slice(0, -1) + "/Avaliacoes/Avaliar");
__o+=" class=\"pz-doa-corpo\">\n            <input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n            <input type=\"hidden\" name=\"estabelecimentoId\"";
__o+=__attr("value",estabelecimentoId);
__o+=" />\n\n            <div class=\"pz-doa-verde\">\n                <div class=\"pz-doa-loja-icone\">";
__o+=__esc(iconeLoja);
__o+="</div>\n                <div class=\"pz-doa-verde-titulo\">Avaliar ";
__o+=__esc(nomeLoja);
__o+="</div>\n                <div class=\"pz-doa-verde-texto\">";
__o+=__esc(notaLoja > 0 ? "Toque nas estrelas para alterar sua avaliação" : "Como foi a doação?");
__o+="</div>\n                <div class=\"pz-doa-estrelas\">\n                    ";
for (var s = 1; s <= 5; s++) {
__o+="<button type=\"button\" class=\"";
__o+="pz-doa-estrela "+__esc(s <= notaLoja ? "ativa" : "");
__o+="\"";
__o+=__attr("data-valor",s);
__o+=" aria-label=\"";
__o+=__esc(s)+" estrelas";
__o+="\">";
__o+=__esc(estrela);
__o+="</button>";
__o+="\n";
}
__o+="\n                    <input type=\"hidden\" name=\"nota\" class=\"pz-doa-nota\"";
__o+=__attr("value",notaLoja);
__o+=" />\n                </div>\n\n                <div class=\"pz-doa-comentario\"";
__o+=__attr("data-estabelecimento",estabelecimentoId);
__o+=__attr("data-salvo",comentarioLoja);
__o+=">\n                    <button type=\"button\" class=\"pz-doa-comentario-lixeira\" aria-label=\"Excluir comentário\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z\" />\n                            <path d=\"M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z\" />\n                        </svg>\n                    </button>\n                    <input type=\"text\" name=\"comentario\" class=\"pz-doa-comentario-campo\" maxlength=\"100\" placeholder=\"Escreva um comentário (opcional)\" autocomplete=\"off\"";
__o+=__attr("value",comentarioLoja);
__o+=" @(comentarioLoja !=\"=\" \"\" ? \"readonly\" : \"\") />\n                    <button type=\"button\" class=\"pz-doa-comentario-lapis\" aria-label=\"Editar comentário\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325\" />\n                        </svg>\n                    </button>\n                </div>\n            </div>\n\n            <div id=\"comprovanteDoacao\" class=\"pz-doa-comprovante\">\n                <div class=\"pz-doa-comp-icone\">";
__o+=__esc(iconeRecibo);
__o+="</div>\n                <div class=\"pz-doa-comp-titulo\">COMPROVANTE</div>\n                <div class=\"pz-doa-comp-sub\">DOAÇÃO EFETIVADA</div>\n\n                <div class=\"pz-doa-tracejada\"></div>\n\n                <div class=\"pz-doa-linha\">\n                    <div>Estabelecimento</div>\n                    <div class=\"pz-doa-valor\">";
__o+=__esc(nomeLoja);
__o+="</div>\n                </div>\n                <div class=\"pz-doa-linha\">\n                    <div>Data</div>\n                    <div class=\"pz-doa-valor\">";
__o+=__esc(dataTexto);
__o+="</div>\n                </div>\n                <div class=\"pz-doa-linha\">\n                    <div>ID da Transação</div>\n                    <div class=\"pz-doa-codigo\">#";
__o+=__esc(numero);
__o+="</div>\n                </div>\n\n                <div class=\"pz-doa-tracejada\"></div>\n\n                <div class=\"pz-doa-sec\">Itens Doados</div>\n                ";
for (const p of produtos) {
__o+="<div class=\"pz-doa-linha\">\n                        <div>";
__o+=__esc(p.Qtd);
__o+=" x ";
__o+=__esc(p.Item.Anuncio.Nome);
__o+="</div>\n                        <div class=\"pz-doa-recebido\">Recebido</div>\n                    </div>";
__o+="\n";
}
__o+="\n            </div>\n\n            <button type=\"button\" id=\"btnImprimirDoacao\" class=\"pz-doa-compartilhar\">Compartilhar Comprovante (PDF)</button>\n\n            <div class=\"pz-doa-lista-titulo\">Listagem</div>\n\n            ";
for (const p of produtos) {
var anuncio = p.Item.Anuncio;
var notaProduto = notasProdutos[anuncio.Id] || 0;
__o+="<div class=\"pz-doa-produto\">\n                    ";
if (anuncio.ImagemCaminho) {
__o+="<img";
__o+=__attr("src",Imagem(anuncio.ImagemCaminho));
__o+=__attr("alt",anuncio.Nome);
__o+=" class=\"pz-doa-produto-img\" />";
__o+="\n";
}
else {
__o+="<div class=\"pz-doa-produto-img\"></div>";
__o+="\n";
}
__o+="\n                    <div class=\"overflow-hidden\">\n                        <div class=\"pz-doa-prod-nome\">";
__o+=__esc(anuncio.Nome);
__o+="</div>\n                        <div class=\"pz-doa-prod-qtd\">Qtd: ";
__o+=__esc(p.Qtd);
__o+=" un</div>\n                        <input type=\"hidden\" name=\"anuncioIds\"";
__o+=__attr("value",anuncio.Id);
__o+=" />\n                        <div class=\"pz-doa-estrelas pequenas\">\n                            ";
for (var s = 1; s <= 5; s++) {
__o+="<button type=\"button\" class=\"";
__o+="pz-doa-estrela "+__esc(s <= notaProduto ? "ativa" : "");
__o+="\"";
__o+=__attr("data-valor",s);
__o+=" aria-label=\"";
__o+=__esc(s)+" estrelas";
__o+="\">";
__o+=__esc(estrela);
__o+="</button>";
__o+="\n";
}
__o+="\n                            <input type=\"hidden\" name=\"notasItens\" class=\"pz-doa-nota\"";
__o+=__attr("value",notaProduto);
__o+=" />\n                            ";
if (notaProduto === 0) {
__o+="<div class=\"pz-doa-rotulo\">Avaliar</div>";
__o+="\n";
}
__o+="\n                        </div>\n                    </div>\n                </div>";
__o+="\n";
}
__o+="\n        </form>\n\n        <div class=\"pz-doa-rodape\">\n            <button type=\"button\" class=\"pz-doa-concluir\">Concluir &#10003;</button>\n        </div>\n\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Doacao/Index"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
ViewData["Title"] = "Doação";
Layout = "_LayoutPainel";
var itens = ViewBag.Itens;
var comprovante = ViewBag.Comprovante;
var historico = ViewBag.Historico || [];
__o+="\n\n<style>\n    .pz-dh-fundo {\n        position: fixed;\n        inset: 0;\n        z-index: 1080;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        padding: 16px;\n        background-color: rgba(0, 0, 0, 0.5);\n    }\n\n    .pz-dh-caixa {\n        width: 100%;\n        max-width: 420px;\n        max-height: 100%;\n        overflow-y: auto;\n        border-radius: 24px;\n        background-color: #ffffff;\n        color: #222222;\n        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);\n    }\n\n    .pz-dh-foto {\n        display: block;\n        width: 100%;\n        height: 240px;\n        object-fit: cover;\n    }\n\n    .pz-dh-semfoto {\n        height: 120px;\n        background-color: #e9ecea;\n    }\n\n    .pz-dh-corpo {\n        padding: 16px 20px 20px;\n    }\n\n    .pz-dh-nome {\n        margin: 0 0 8px;\n        font-weight: 700;\n    }\n\n    .pz-dh-linha {\n        display: flex;\n        justify-content: space-between;\n        gap: 12px;\n        padding: 8px 0;\n        border-top: 1px solid #ececec;\n        font-size: 0.9rem;\n    }\n\n        .pz-dh-linha span:first-child {\n            color: #777777;\n        }\n\n        .pz-dh-linha span:last-child {\n            text-align: right;\n            overflow-wrap: anywhere;\n        }\n\n    .pz-dh-fechar {\n        display: block;\n        width: 100%;\n        margin-top: 12px;\n        padding: 10px;\n        border: 0;\n        border-radius: 30px;\n        background-color: #03a057;\n        color: #ffffff;\n        font-weight: 600;\n    }\n\n    body.dark-mode .pz-dh-caixa {\n        background-color: #2b2b2b;\n        color: #eeeeee;\n    }\n\n    body.dark-mode .pz-dh-semfoto {\n        background-color: #3f3f3f;\n    }\n\n    body.dark-mode .pz-dh-linha {\n        border-color: #3c3c3c;\n    }\n\n        body.dark-mode .pz-dh-linha span:first-child {\n            color: #bbbbbb;\n        }\n\n    .pz-doa-linha > div > .card {\n        flex: 1 1 auto;\n    }\n\n    .pz-hist-card {\n        min-height: 78vh;\n    }\n\n    .pz-linha-historico {\n        display: none;\n    }\n\n    @media (max-width: 991.98px), (orientation: portrait) {\n        .pz-linha-historico {\n            display: block;\n            width: 100%;\n            margin: 4px 0;\n            border: 0;\n            border-top: 2px solid #ced4da;\n            opacity: 1;\n        }\n\n        body.dark-mode .pz-linha-historico {\n            border-top-color: #3c3c3c;\n        }\n    }\n\n    @media (min-width: 992px) and (orientation: landscape) {\n        .pz-linha-historico {\n            display: none;\n        }\n\n        .pz-doa-linha {\n            display: grid;\n            grid-template-columns: repeat(2, minmax(0, 1fr));\n            gap: 1rem;\n            margin: 0 !important;\n            --bs-gutter-x: 0;\n            --bs-gutter-y: 0;\n        }\n\n            .pz-doa-linha > div {\n                display: flex;\n                flex-direction: column;\n                width: auto !important;\n                max-width: none !important;\n                min-width: 0;\n                margin: 0 !important;\n                padding: 0 !important;\n            }\n\n            .pz-doa-linha > div > .card {\n                min-height: calc(100vh - 8.5rem) !important;\n            }\n\n        .pz-doa-lista {\n            max-height: calc(100vh - 13.5rem) !important;\n        }\n    }\n\n    @media (max-width: 767.98px) {\n        .pz-doa-pagina .pz-titulo-aba {\n            margin-bottom: 8px !important;\n            font-size: 1.25rem;\n        }\n\n        .pz-doa-linha {\n            --bs-gutter-x: 0;\n            --bs-gutter-y: 0.25rem;\n        }\n\n        .pz-linha-historico {\n            margin: 2px 0;\n        }\n\n        body .pz-hist-card {\n            min-height: 0;\n            border: 0 !important;\n            border-radius: 0 !important;\n            background-color: transparent !important;\n        }\n\n        body .pz-hist-corpo {\n            padding: 0 !important;\n        }\n\n        body .pz-hist-titulo {\n            margin: 8px 0 4px !important;\n            padding: 0 !important;\n            font-size: 1.05rem;\n        }\n\n        body .pz-doa-lista {\n            max-height: none !important;\n            overflow: visible !important;\n            border: 0 !important;\n            border-radius: 0 !important;\n        }\n\n            body .pz-doa-lista .list-group-item {\n                padding: 10px 0 !important;\n                border-width: 0 0 1px;\n                background-color: transparent;\n            }\n\n        body .pz-hist-vazio {\n            padding: 16px 0 !important;\n            border: 0 !important;\n        }\n    }\n</style>\n\n<div class=\"mx-auto pz-doa-pagina\" style=\"max-width:1500px;\">\n    <h4 class=\"fw-semibold mb-3 pz-titulo-aba\">Doação</h4>\n\n    <div class=\"row g-3 pz-doa-linha\">\n\n        <div class=\"col-12\">\n            ";
__o+=__partial("_Doar",undefined,ctx);
__o+="\n        </div>\n\n        <hr class=\"pz-linha-historico\" />\n\n        <div class=\"col-12\">\n            <div class=\"card bg-white border rounded-4 h-100 pz-hist-card\">\n                <div class=\"card-body p-3 d-flex flex-column pz-hist-corpo\">\n\n                    ";
if (itens != null && itens.length > 0) {
__o+="<div class=\"d-flex justify-content-between align-items-center mb-3 px-1\">\n                            <div>\n                                <h5 class=\"fw-bold mb-0\">Produtos no carrinho</h5>\n                                <div class=\"small text-muted\"><span id=\"resumoSel\">0</span> de ";
__o+=__esc(itens.length);
__o+=" selecionados</div>\n                            </div>\n                            <button type=\"button\" id=\"btnTodos\" class=\"btn btn-sm btn-outline-success rounded-pill px-3\">Selecionar todos</button>\n                        </div>";
__o+="\n";
__o+="<div class=\"list-group list-group-flush border rounded-4 flex-grow-1 overflow-auto pz-doa-lista\" style=\"max-height:65vh;\">\n                            ";
for (const i of itens) {
__o+="<div class=\"list-group-item d-flex align-items-center gap-3 px-3 py-3\" role=\"button\" data-selecionar";
__o+=__attr("data-id",i.Id);
__o+=">\n                                    ";
if (!string.IsNullOrEmpty(i.Anuncio.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(i.Anuncio.ImagemCaminho));
__o+=__attr("alt",i.Anuncio.Nome);
__o+=" width=\"56\" height=\"56\" class=\"rounded object-fit-cover\" />";
__o+="\n";
}
else {
__o+="<div class=\"rounded bg-light border\" style=\"width:56px;height:56px;\"></div>";
__o+="\n";
}
__o+="\n\n                                    <div class=\"flex-fill\">\n                                        <div class=\"fw-bold\">";
__o+=__esc(i.Anuncio.Nome);
__o+="</div>\n                                        <div class=\"small text-muted\">";
__o+=__esc(i.Anuncio.Categoria);
__o+=" &middot; vence em ";
__o+=__esc(FormatarData(i.Anuncio.DataVencimento));
__o+="</div>\n                                    </div>\n\n                                    <span data-marca class=\"d-inline-block rounded-circle border border-2\" style=\"width:32px;height:32px;\"></span>\n                                </div>";
__o+="\n";
}
__o+="\n                        </div>";
__o+="\n";
}
else {
__o+="<h5 class=\"fw-bold mb-3 px-1 pz-hist-titulo\">Histórico de doações</h5>";
__o+="\n";
if (historico.length == 0) {
__o+="<div class=\"border rounded-4 flex-grow-1 d-flex align-items-center justify-content-center text-center p-4 pz-hist-vazio\">\n                                <p class=\"text-muted mb-0\">As doações confirmadas aparecerão aqui.</p>\n                            </div>";
__o+="\n";
}
else {
__o+="<div class=\"list-group list-group-flush border rounded-4 flex-grow-1 overflow-auto pz-doa-lista\" style=\"max-height:65vh;\">\n                                ";
for (const h of historico) {
__o+="<div class=\"list-group-item d-flex align-items-center gap-3 px-3 py-3\" role=\"button\" data-historico";
__o+=__attr("data-nome",h.Anuncio.Nome);
__o+=__attr("data-categoria",h.Anuncio.Categoria);
__o+=__attr("data-foto",Imagem(h.Anuncio.ImagemCaminho));
__o+=__attr("data-validade",FormatarData(h.Anuncio.DataVencimento));
__o+=__attr("data-obs",h.Anuncio.Observacoes);
__o+=__attr("data-beneficiario",h.Carrinho.Beneficiario.NomeCompleto || "Beneficiário");
__o+=__attr("data-data",DataHora(h.DataResgatado));
__o+=">\n                                        ";
if (!string.IsNullOrEmpty(h.Anuncio.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(h.Anuncio.ImagemCaminho));
__o+=__attr("alt",h.Anuncio.Nome);
__o+=" width=\"56\" height=\"56\" class=\"rounded object-fit-cover\" />";
__o+="\n";
}
else {
__o+="<div class=\"rounded bg-light border\" style=\"width:56px;height:56px;\"></div>";
__o+="\n";
}
__o+="\n\n                                        <div class=\"flex-fill\">\n                                            <div class=\"fw-bold\">";
__o+=__esc(h.Anuncio.Nome);
__o+="</div>\n                                            <div class=\"small text-muted\">\n                                                Para ";
__o+=__esc(h.Carrinho.Beneficiario.NomeCompleto || "beneficiário");
__o+="\n                                                &middot; ";
__o+=__esc(DataHora(h.DataResgatado));
__o+="\n                                            </div>\n                                        </div>\n\n                                        <span class=\"badge text-bg-primary\">Doado</span>\n                                    </div>";
__o+="\n";
}
__o+="\n                            </div>";
__o+="\n";
}
}
__o+="\n\n                </div>\n            </div>\n        </div>\n\n    </div>\n</div>\n\n";
if (comprovante != null && comprovante.length > 0) {
__o+=__partial("_Comprovante",comprovante,ctx);
__o+="\n";
}
__o+="\n\n";
secoes.Scripts=(function(){let __o="";
__o+="<script>\n        var selecionados = new Set();\n        var linhas = document.querySelectorAll('[data-selecionar]');\n        var contador = document.getElementById('contadorSel');\n        var resumo = document.getElementById('resumoSel');\n        var modalQtd = document.getElementById('modalQtd');\n        var btnDoar = document.getElementById('btnDoar');\n        var idsBox = document.getElementById('idsSelecionados');\n        var btnTodos = document.getElementById('btnTodos');\n\n        var BOLA_VAZIA = '';\n        var BOLA_CHEIA = '<svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg>';\n\n        function atualizar() {\n            if (contador) contador.textContent = selecionados.size;\n            if (resumo) resumo.textContent = selecionados.size;\n            if (modalQtd) modalQtd.textContent = selecionados.size;\n            if (btnDoar) btnDoar.disabled = selecionados.size === 0;\n\n            if (btnTodos) {\n                btnTodos.textContent = selecionados.size === linhas.length ? 'Desmarcar todos' : 'Selecionar todos';\n            }\n\n            if (idsBox) {\n                idsBox.innerHTML = '';\n                selecionados.forEach(function (id) {\n                    var campo = document.createElement('input');\n                    campo.type = 'hidden';\n                    campo.name = 'ids';\n                    campo.value = id;\n                    idsBox.appendChild(campo);\n                });\n            }\n        }\n\n        function marcar(linha, selecionar) {\n            var id = linha.dataset.id;\n            var bola = linha.querySelector('[data-marca]');\n\n            if (selecionar) {\n                selecionados.add(id);\n                linha.classList.add('bg-success-subtle');\n                bola.className = 'd-inline-flex align-items-center justify-content-center rounded-circle bg-success text-white';\n                bola.innerHTML = BOLA_CHEIA;\n            } else {\n                selecionados.delete(id);\n                linha.classList.remove('bg-success-subtle');\n                bola.className = 'd-inline-block rounded-circle border border-2';\n                bola.innerHTML = BOLA_VAZIA;\n            }\n        }\n\n        linhas.forEach(function (linha) {\n            linha.addEventListener('click', function () {\n                marcar(linha, !selecionados.has(linha.dataset.id));\n                atualizar();\n            });\n        });\n\n        if (btnTodos) {\n            btnTodos.addEventListener('click', function () {\n                var todos = selecionados.size === linhas.length;\n                linhas.forEach(function (l) { marcar(l, !todos); });\n                atualizar();\n            });\n        }\n\n        function criar(tag, classe, texto) {\n            var elemento = document.createElement(tag);\n            elemento.className = classe;\n\n            if (texto) {\n                elemento.textContent = texto;\n            }\n\n            return elemento;\n        }\n\n        function linhaDetalhe(rotulo, valor) {\n            var linha = criar('div', 'pz-dh-linha');\n            linha.appendChild(criar('span', '', rotulo));\n            linha.appendChild(criar('span', '', valor));\n            return linha;\n        }\n\n        function abrirHistorico(item) {\n            var fundo = criar('div', 'pz-dh-fundo');\n            var caixa = criar('div', 'pz-dh-caixa');\n            var corpo = criar('div', 'pz-dh-corpo');\n            var foto = item.getAttribute('data-foto');\n            var obs = item.getAttribute('data-obs');\n\n            if (foto) {\n                var imagem = criar('img', 'pz-dh-foto');\n                imagem.src = foto;\n                imagem.alt = item.getAttribute('data-nome');\n                caixa.appendChild(imagem);\n            } else {\n                caixa.appendChild(criar('div', 'pz-dh-semfoto'));\n            }\n\n            corpo.appendChild(criar('h5', 'pz-dh-nome', item.getAttribute('data-nome')));\n            corpo.appendChild(linhaDetalhe('Categoria', item.getAttribute('data-categoria')));\n            corpo.appendChild(linhaDetalhe('Validade do anúncio', item.getAttribute('data-validade')));\n            corpo.appendChild(linhaDetalhe('Doado para', item.getAttribute('data-beneficiario')));\n            corpo.appendChild(linhaDetalhe('Confirmado em', item.getAttribute('data-data')));\n\n            if (obs) {\n                corpo.appendChild(linhaDetalhe('Observações', obs));\n            }\n\n            var fechar = criar('button', 'pz-dh-fechar', 'Fechar');\n            fechar.type = 'button';\n            corpo.appendChild(fechar);\n            caixa.appendChild(corpo);\n            fundo.appendChild(caixa);\n\n            function sair() {\n                document.removeEventListener('keydown', aoTeclar);\n                fundo.remove();\n            }\n\n            function aoTeclar(e) {\n                if (e.key === 'Escape') {\n                    sair();\n                }\n            }\n\n            fundo.addEventListener('click', function (e) {\n                if (e.target === fundo) {\n                    sair();\n                }\n            });\n\n            fechar.addEventListener('click', sair);\n            document.addEventListener('keydown', aoTeclar);\n            document.body.appendChild(fundo);\n        }\n\n        document.querySelectorAll('[data-historico]').forEach(function (item) {\n            item.addEventListener('click', function () {\n                abrirHistorico(item);\n            });\n        });\n    </script>";
__o+="\n";
return __o;})();
return {html:__o,layout:Layout,secoes};
};
Views["Doacao/_Doar"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var sucesso = TempData["Sucesso"];
var erro = TempData["Erro"] || ViewBag.Erro;
var itens = ViewBag.Itens;
var codigo = ViewBag.Codigo;
var beneficiario = ViewBag.Beneficiario;
var comprovante = ViewBag.Comprovante;
__o+="\n\n<style>\n    .pz-doar-icone { width: 80px; height: 80px; }\n    .pz-doar-icone .pi { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }\n    .pz-doar-icone .pi-fill { fill: currentColor; stroke: none; }\n    .pz-doar-icone .pi-give { transform-box: fill-box; transform-origin: center; animation: pz-give 2.4s ease-in-out infinite; }\n    .pz-doar-icone .pi-offer { animation: pz-offer 2.4s ease-in-out infinite; }\n    .pz-doar-icone .pi-spark { transform-box: fill-box; transform-origin: center; animation: pz-spark 1.8s ease-in-out infinite; }\n    .pz-doar-icone .pi-s2 { animation-delay: .9s; }\n\n    .pz-doar-botoes .btn {\n        padding-top: 0.5rem;\n        padding-bottom: 0.5rem;\n        font-size: 1rem;\n    }\n\n    .pz-doar-card { min-height: 78vh; }\n    .pz-doar-info { min-height: 260px; }\n\n    @keyframes pz-give { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-1.2px) scale(1.08); } }\n    @keyframes pz-offer { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(.6px); } }\n    @keyframes pz-spark { 0%, 100% { opacity: .25; transform: scale(.6); } 50% { opacity: 1; transform: scale(1); } }\n\n    @media (max-width: 767.98px) {\n        body .pz-doar-card { min-height: 0; }\n        body .pz-doar-corpo { padding: 12px !important; }\n        body .pz-doar-interno { padding: 0 !important; border: 0 !important; }\n        body .pz-doar-subtitulo { display: none; }\n        body .pz-doar-aviso-codigo { display: none !important; }\n        body .pz-doar-info { min-height: 0; margin-bottom: 12px !important; padding: 14px !important; }\n        body .pz-doar-info .pz-doar-icone { display: none; }\n        body .pz-doar-grupo { margin-bottom: 12px !important; }\n        body .pz-doar-codigo { padding-top: 0.4rem !important; padding-bottom: 0.4rem !important; font-size: 1.1rem; }\n        .pz-doar-card .alert { margin-bottom: 10px; }\n    }\n</style>\n\n<div class=\"card bg-white border rounded-4 h-100 pz-doar-card\">\n    <div class=\"card-body p-3 d-flex flex-column pz-doar-corpo\">\n        <h5 class=\"fw-bold mb-3 px-1 pz-doar-subtitulo\">Doar</h5>\n\n        ";
if (!string.IsNullOrEmpty(sucesso)) {
__o+="<div class=\"alert alert-success py-2 small\">";
__o+=__esc(sucesso);
__o+="</div>";
__o+="\n";
}
__o+="\n\n        ";
if (!string.IsNullOrEmpty(erro)) {
__o+="<div class=\"alert alert-danger py-2 small\">";
__o+=__esc(erro);
__o+="</div>";
__o+="\n";
}
__o+="\n\n        <div class=\"border rounded-4 p-3 flex-grow-1 d-flex flex-column pz-doar-interno\">\n\n            ";
if (itens != null && itens.length > 0) {
__o+="<div class=\"bg-light border rounded-4 flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center p-4 mb-4 pz-doar-info\">\n                    <svg class=\"pz-doar-icone text-success mb-3\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><g class=\"pi pi-offer\"><path d=\"M2.5 14.2v6.3h2.8l2.6.9c.5.2 1 .2 1.5.2h5c1.2 0 2.3-.4 3.2-1.2l4.2-3.7a1.7 1.7 0 0 0-2.3-2.5l-3.3 2.6\"></path><path d=\"M2.5 14.2h2.3l3-1.4c.6-.3 1.2-.4 1.9-.4h3.1c1 0 1.8.8 1.8 1.7s-.8 1.7-1.8 1.7H10.5\"></path></g><path class=\"pi pi-give\" d=\"M12 10.3C8.6 8.1 7.4 6.4 7.4 4.9c0-1.2.9-2.1 2.1-2.1 1 0 1.8.5 2.5 1.5.7-1 1.5-1.5 2.5-1.5 1.2 0 2.1.9 2.1 2.1 0 1.5-1.2 3.2-4.6 5.4z\"></path><path class=\"pi pi-fill pi-spark pi-s1\" d=\"M19.8 1.9c.28 1.6.55 1.87 2.15 2.15-1.6.28-1.87.55-2.15 2.15-.28-1.6-.55-1.87-2.15-2.15 1.6-.28 1.87-.55 2.15-2.15z\"></path><path class=\"pi pi-fill pi-spark pi-s2\" d=\"M4 3.1c.2 1.1.36 1.26 1.46 1.46-1.1.2-1.26.36-1.46 1.46-.2-1.1-.36-1.26-1.46-1.46 1.1-.2 1.26-.36 1.46-1.46z\"></path></svg>\n                    <div class=\"text-muted\">Retirada por</div>\n                    <div class=\"fw-bold fs-5\">";
__o+=__esc(beneficiario);
__o+="</div>\n                    <div class=\"text-muted mb-3\">Código ";
__o+=__esc(codigo);
__o+="</div>\n                    <div><span id=\"contadorSel\">0</span> de ";
__o+=__esc(itens.length);
__o+=" produto(s) selecionado(s)</div>\n                </div>";
__o+="\n";
__o+="<form id=\"formDoar\" method=\"post\" action=\"";
__o+=__esc(Url.Action("Confirmar",null,{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                    <input type=\"hidden\" name=\"codigo\"";
__o+=__attr("value",codigo);
__o+=" />\n                    <div id=\"idsSelecionados\"></div>\n\n                    <div class=\"d-flex gap-3 pz-doar-botoes\">\n                        <a class=\"btn btn-danger rounded-pill flex-fill\" href=\"";
__o+=__esc(Url.Action("Index",null,{}));
__o+="\">Cancelar</a>\n                        <button id=\"btnDoar\" type=\"button\" class=\"btn btn-success rounded-pill flex-fill\" data-bs-toggle=\"modal\" data-bs-target=\"#modalConfirmar\" disabled>Doar</button>\n                    </div>\n                </form>";
__o+="\n";
}
else {
__o+="<form method=\"get\" autocomplete=\"off\" class=\"d-flex flex-column flex-grow-1\" action=\"";
__o+=__esc(Url.Action("Index",null,{}));
__o+="\">\n                    <div class=\"bg-light border rounded-4 flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center p-4 mb-4 pz-doar-info pz-doar-aviso-codigo\">\n                        <svg class=\"pz-doar-icone text-success mb-3\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><g class=\"pi pi-offer\"><path d=\"M2.5 14.2v6.3h2.8l2.6.9c.5.2 1 .2 1.5.2h5c1.2 0 2.3-.4 3.2-1.2l4.2-3.7a1.7 1.7 0 0 0-2.3-2.5l-3.3 2.6\"></path><path d=\"M2.5 14.2h2.3l3-1.4c.6-.3 1.2-.4 1.9-.4h3.1c1 0 1.8.8 1.8 1.7s-.8 1.7-1.8 1.7H10.5\"></path></g><path class=\"pi pi-give\" d=\"M12 10.3C8.6 8.1 7.4 6.4 7.4 4.9c0-1.2.9-2.1 2.1-2.1 1 0 1.8.5 2.5 1.5.7-1 1.5-1.5 2.5-1.5 1.2 0 2.1.9 2.1 2.1 0 1.5-1.2 3.2-4.6 5.4z\"></path><path class=\"pi pi-fill pi-spark pi-s1\" d=\"M19.8 1.9c.28 1.6.55 1.87 2.15 2.15-1.6.28-1.87.55-2.15 2.15-.28-1.6-.55-1.87-2.15-2.15 1.6-.28 1.87-.55 2.15-2.15z\"></path><path class=\"pi pi-fill pi-spark pi-s2\" d=\"M4 3.1c.2 1.1.36 1.26 1.46 1.46-1.1.2-1.26.36-1.46 1.46-.2-1.1-.36-1.26-1.46-1.46 1.1-.2 1.26-.36 1.46-1.46z\"></path></svg>\n                        <span class=\"fs-5\">Informe o código do carrinho do beneficiário</span>\n                    </div>\n\n                    <div class=\"mb-4 pz-doar-grupo\">\n                        <label for=\"codigo\" class=\"form-label fw-bold text-uppercase d-block text-center\">Código do carrinho</label>\n                        <input id=\"codigo\" name=\"codigo\" type=\"text\" maxlength=\"8\" placeholder=\"AAAA0000\" class=\"form-control form-control-lg Camp_Login rounded-pill text-center text-uppercase font-monospace py-3 pz-doar-codigo\" style=\"letter-spacing:.35em;\" />\n                    </div>\n\n                    <div class=\"d-flex gap-3 pz-doar-botoes\">\n                        <a id=\"btnCancelar\" class=\"btn btn-danger rounded-pill flex-fill disabled\" aria-disabled=\"true\" href=\"";
__o+=__esc(Url.Action("Index",null,{}));
__o+="\">Cancelar</a>\n                        <button id=\"btnVerificar\" type=\"submit\" class=\"btn btn-success rounded-pill flex-fill\" disabled>Verificar</button>\n                    </div>\n                </form>";
__o+="\n";
__o+="<script>\n                    (function () {\n                        var campo = document.getElementById('codigo');\n                        var verificar = document.getElementById('btnVerificar');\n                        var cancelar = document.getElementById('btnCancelar');\n                        if (!campo) return;\n\n                        function atualizar() {\n                            var n = campo.value.trim().length;\n                            verificar.disabled = n !== 8;\n                            cancelar.classList.toggle('disabled', n === 0);\n                        }\n\n                        campo.addEventListener('input', atualizar);\n                        atualizar();\n                    })();\n                </script>";
__o+="\n";
}
__o+="\n\n        </div>\n    </div>\n</div>\n\n";
if (itens != null && itens.length > 0) {
__o+="<div class=\"modal fade\" id=\"modalConfirmar\" tabindex=\"-1\" aria-hidden=\"true\">\n        <div class=\"modal-dialog modal-dialog-centered\">\n            <div class=\"modal-content border-0 rounded-4\">\n                <div class=\"modal-body p-4 text-center\">\n                    <h5 class=\"fw-bold mb-3\">Confirmar doação</h5>\n                    <p class=\"mb-4\">\n                        Confirmar a doação de <strong id=\"modalQtd\">0</strong> produto(s) para\n                        <strong>";
__o+=__esc(beneficiario);
__o+="</strong>?\n                    </p>\n                    <div class=\"d-flex gap-3\">\n                        <button type=\"button\" class=\"btn btn-danger rounded-pill px-5 flex-fill\" data-bs-dismiss=\"modal\">Voltar</button>\n                        <button type=\"submit\" form=\"formDoar\" class=\"btn btn-success rounded-pill px-5 flex-fill\">Confirmar doação</button>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>";
__o+="\n";
}
return {html:__o,layout:Layout,secoes};
};
Views["Estabelecimentos/Ajustes"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Estabelecimento";
Layout = "_LayoutPainel";
ViewData["Title"] = "Ajustes";
var prazo = Model.PrazoNotificacoes || 0;
var prazoHistoricos = Model.PrazoHistoricos || 0;
var temFoto = !string.IsNullOrEmpty(Model.ImagemCaminho);
var fotoSrc = temFoto ? Imagem(Model.ImagemCaminho) : Url.Content("~/img/ico/icones-animados/icones-abas/loja-produtos.svg");
function Ico(caminho) { return Url.Content("~/img/ico/icones-animados/" + caminho); }
    var abasInsights = [["doacoes", "Doações"], ["anuncios", "Anúncios"], ["acessos", "Acessos ao perfil"], ["avaliacoes", "Avaliações"]];
var periodos = [["24h", "24h"], ["7d", "7 dias"], ["1m", "1 mês"], ["1a", "1 ano"]];
var latitudeTexto = ViewData["LatitudeTexto"] || (Model.Latitude != null ? String(Model.Latitude) : "");
var longitudeTexto = ViewData["LongitudeTexto"] || (Model.Longitude != null ? String(Model.Longitude) : "");
var grupos = [
        ["Conta", [["perfil", "Perfil", "icones-dashboard/perfil.svg"], ["seguranca", "Segurança", "icones-abas/seguranca.svg"]]],
        ["Exibição", [["aparencia", "Aparência", "icones-abas/olho.svg"], ["menu", "Menu", "icones-dashboard/ajustes.svg"], ["insights", "Insights", "icones-dashboard/insights.svg"], ["notificacoes", "Notificações", "icones-dashboard/notificacoes.svg"], ["historicos", "Históricos", "icones-dashboard/historico.svg"]]],
        ["Ajuda", [["guia", "Guia", "icones-abas/pin.svg"], ["suporte", "Suporte", "icones-abas/ouvidoria.svg"], ["termo", "Termo de uso", "icones-dashboard/relatorios.svg"], ["privacidade", "Privacidade", "icones-abas/pasta.svg"], ["instalacao", "Instalação", "icones-abas/instalacao.svg"]]]
    ];
__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/ajustes.css"+"?v=1";
__o+="\" />\n\n<style>\n    a.pz-a-opcao {\n        text-decoration: none;\n    }\n\n    @media (orientation: landscape) and (min-width: 992px) {\n        .pz-a-opcao-notas {\n            display: none;\n        }\n    }\n\n    @media (orientation: portrait), (max-width: 991.98px) {\n        .pz-a-opcao[data-aba=\"perfil\"] {\n            display: none;\n        }\n    }\n\n    .pz-a-termo h5 {\n        margin: 1.5rem 0 0.5rem;\n        font-size: 1rem;\n        font-weight: 700;\n    }\n</style>\n\n<div class=\"pz-a-pagina\"";
__o+=__attr("data-estatico",Url.Content("~/img/ico/icones-estaticos/"));
__o+=__attr("data-animado",Url.Content("~/img/ico/icones-animados/"));
__o+=">\n    <div class=\"pz-a-topo\">\n        <button type=\"button\" id=\"ajustesVoltar\" class=\"pz-a-voltar\" aria-label=\"Voltar para o menu de ajustes\">\n            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path fill-rule=\"evenodd\" d=\"M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0\" />\n            </svg>\n        </button>\n        <h3 class=\"mb-0\">Ajustes</h3>\n    </div>\n\n    ";
if (TempData["Sucesso"] != null) {
__o+="<div class=\"alert alert-success\">";
__o+=__esc(TempData["Sucesso"]);
__o+="</div>";
__o+="\n";
}
__o+="\n\n    ";
if (TempData["Erro"] != null) {
__o+="<div class=\"alert alert-danger\">";
__o+=__esc(TempData["Erro"]);
__o+="</div>";
__o+="\n";
}
__o+="\n\n    <div class=\"pz-a-grade\">\n        <div class=\"pz-a-lateral\">\n            <button type=\"button\" class=\"pz-a-perfil-bloco\" data-abrir-perfil>\n                <img";
__o+=__attr("src",fotoSrc);
__o+=" alt=\"\"";
__o+=__attr("class",temFoto ? "" : "sem-foto");
__o+=" />\n                <span class=\"pz-a-perfil-texto\">\n                    <strong>";
__o+=__esc(Model.NomeEstabelecimento);
__o+="</strong>\n                    <small>";
__o+=__esc(Model.Email);
__o+="</small>\n                </span>\n            </button>\n\n            ";
for (const [tituloGrupo, opcoesMenu] of grupos) {
__o+="<div class=\"pz-a-card\">\n                    <h6 class=\"pz-a-grupo\">";
__o+=__esc(tituloGrupo);
__o+="</h6>\n                    ";
for (const [abaMenu, nomeMenu, iconeMenu] of opcoesMenu) {
__o+="<button type=\"button\" class=\"pz-a-opcao\"";
__o+=__attr("data-aba",abaMenu);
__o+=__attr("data-icone",iconeMenu);
__o+=">\n                            <img class=\"pz-a-opcao-icone\"";
__o+=__attr("src",Url.Content("~/img/ico/icones-estaticos/" + iconeMenu));
__o+=" alt=\"\" width=\"22\" height=\"22\" onerror=\"";
__o+="this.onerror=null;this.src='"+__esc(Url.Content("~/img/ico/icones-animados/" + iconeMenu))+"'";
__o+="\" />\n                            <span>";
__o+=__esc(nomeMenu);
__o+="</span>\n                        </button>";
__o+="\n";
if (abaMenu == "seguranca") {
__o+="<a class=\"pz-a-opcao pz-a-opcao-notas\" href=\"";
__o+=__esc(Url.Action("Index","Notas",{}));
__o+="\">\n                                <img class=\"pz-a-opcao-icone\"";
__o+=__attr("src",Url.Content("~/img/ico/icones-estaticos/icones-abas/notas.svg"));
__o+=" alt=\"\" width=\"22\" height=\"22\" />\n                                <span>Notas</span>\n                            </a>";
__o+="\n";
}
}
__o+="\n                </div>";
__o+="\n";
}
__o+="\n\n            <div class=\"pz-a-card pz-a-dica\">\n                <p>Gerencie sua conta, a exibição e o menu do painel</p>\n            </div>\n        </div>\n\n        <div class=\"pz-a-card pz-a-conteudo\">\n            <section class=\"pz-a-secao\" data-aba=\"perfil\">\n                <form method=\"post\" enctype=\"multipart/form-data\" class=\"pz-p-form\" data-editavel data-senha-titulo=\"Salvar alterações?\" data-senha-texto=\"Digite sua senha atual para salvar as alterações do perfil.\" action=\"";
__o+=__esc(Url.Action("Ajustes",null,{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                    <div class=\"";
__o+="text-danger mb-2 "+__esc(__classeResumo(ModelState,"All"));
__o+="\" data-valmsg-summary=\"true\">";
__o+=__resumoValidacao(ModelState,"All");
__o+="</div>\n                    <input type=\"hidden\" name=\"senhaAtual\" value=\"\" />\n\n                    <div class=\"pz-p-foto-wrap\">\n                        <button type=\"button\" class=\"pz-p-foto\" id=\"perfilFoto\"";
__o+=__attr("data-tem",temFoto ? "1" : "0");
__o+=" aria-label=\"Ver foto\">\n                            <img id=\"perfilImagem\"";
__o+=__attr("src",fotoSrc);
__o+=__attr("data-original",fotoSrc);
__o+=" alt=\"Foto do estabelecimento\" />\n                        </button>\n                        <button type=\"button\" class=\"pz-p-lapis\" data-lapis disabled aria-label=\"Trocar foto\">\n                            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                                <path d=\"M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325\" />\n                            </svg>\n                        </button>\n                        <input type=\"file\" name=\"Imagem\" id=\"perfilArquivo\" accept=\".png,.jpg,.jpeg\" hidden />\n                    </div>\n                    <p class=\"pz-p-erro\" id=\"perfilErro\" hidden></p>\n\n                    <fieldset class=\"pz-a-conjunto\" disabled>\n                        <div class=\"pz-p-linha\">\n                            <label class=\"pz-p-rotulo\"";
__o+=" for=\"NomeEstabelecimento\">Nome</label>\n                            <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"NomeEstabelecimento"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"NomeEstabelecimento",["class"]);
__o+=" />\n                        </div>\n                        <div class=\"pz-p-linha\">\n                            <label class=\"pz-p-rotulo\"";
__o+=" for=\"Perfil\">Tipo de estabelecimento</label>\n                            <select class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Perfil"));
__o+="\"";
__o+=Campos.select(ModeloTipo,Model,"Perfil");
__o+=">";
__o+=Campos.opcoes(PerfilItens,Model,"Perfil");
__o+="</select>\n                        </div>\n                        <div class=\"pz-p-linha\">\n                            <label class=\"pz-p-rotulo\"";
__o+=" for=\"Email\">E-mail</label>\n                            <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Email"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Email",["class"]);
__o+=" />\n                        </div>\n                        <div class=\"pz-p-linha\">\n                            <label class=\"pz-p-rotulo\"";
__o+=" for=\"Telefone\">Telefone</label>\n                            <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Telefone"));
__o+="\" maxlength=\"15\" data-telefone";
__o+=Campos.input(ModeloTipo,Model,"Telefone",["class","maxlength","data-telefone"]);
__o+=" />\n                        </div>\n                        <div class=\"pz-p-linha\">\n                            <label class=\"pz-p-rotulo\">CNPJ</label>\n                            <input class=\"pz-p-campo\"";
__o+=__attr("value",Model.CNPJ);
__o+=" disabled />\n                        </div>\n                        <div class=\"pz-p-duas\">\n                            <div class=\"pz-p-linha\">\n                                <label class=\"pz-p-rotulo\"";
__o+=" for=\"Cep\">CEP</label>\n                                <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Cep"));
__o+="\" oninput=\"formatarCEP(this)\"";
__o+=Campos.input(ModeloTipo,Model,"Cep",["class","oninput"]);
__o+=" />\n                            </div>\n                            <div class=\"pz-p-linha\">\n                                <label class=\"pz-p-rotulo\"";
__o+=" for=\"Numero\">Número</label>\n                                <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Numero"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Numero",["class"]);
__o+=" />\n                            </div>\n                        </div>\n                        <div class=\"pz-p-linha\">\n                            <label class=\"pz-p-rotulo\"";
__o+=" for=\"Logradouro\">Rua</label>\n                            <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Logradouro"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Logradouro",["class"]);
__o+=" />\n                        </div>\n                        <div class=\"pz-p-linha\">\n                            <label class=\"pz-p-rotulo\"";
__o+=" for=\"Bairro\">Bairro</label>\n                            <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Bairro"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Bairro",["class"]);
__o+=" />\n                        </div>\n                        <div class=\"pz-p-duas\">\n                            <div class=\"pz-p-linha\">\n                                <label class=\"pz-p-rotulo\"";
__o+=" for=\"Cidade\">Cidade</label>\n                                <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Cidade"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Cidade",["class"]);
__o+=" />\n                            </div>\n                            <div class=\"pz-p-linha\">\n                                <label class=\"pz-p-rotulo\"";
__o+=" for=\"Estado\">UF</label>\n                                <input class=\"";
__o+="pz-p-campo"+__esc(__classeCampo(ModelState,"Estado"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Estado",["class"]);
__o+=" />\n                            </div>\n                        </div>\n                        <div class=\"pz-p-linha pz-p-centro\">\n                            <label class=\"pz-p-rotulo\">Localização</label>\n                            <button type=\"button\" class=\"btn btn-outline-success rounded-pill\" data-usar-localizacao>Usar minha localização</button>\n                            <p class=\"pz-a-texto mt-2 mb-0\" data-localizacao-status>Atualize se o estabelecimento mudou de lugar.</p>\n                        </div>\n                        <div class=\"pz-p-duas\">\n                            <div class=\"pz-p-linha\">\n                                <label for=\"latitudeTexto\" class=\"pz-p-rotulo\">Latitude</label>\n                                <input id=\"latitudeTexto\" name=\"latitudeTexto\"";
__o+=__attr("value",latitudeTexto);
__o+=" class=\"pz-p-campo\" inputmode=\"decimal\" data-latitude />\n                            </div>\n                            <div class=\"pz-p-linha\">\n                                <label for=\"longitudeTexto\" class=\"pz-p-rotulo\">Longitude</label>\n                                <input id=\"longitudeTexto\" name=\"longitudeTexto\"";
__o+=__attr("value",longitudeTexto);
__o+=" class=\"pz-p-campo\" inputmode=\"decimal\" data-longitude />\n                            </div>\n                        </div>\n                    </fieldset>\n\n                    <div class=\"pz-a-botoes\">\n                        <button type=\"button\" class=\"btn btn-success BotaoVerde\" data-editar>Editar</button>\n                        <button type=\"button\" class=\"btn btn-outline-secondary rounded-pill px-4 BotaoCinza\" data-cancelar hidden>Cancelar</button>\n                        <button type=\"submit\" class=\"btn btn-success BotaoVerde\" data-salvar hidden disabled>Salvar</button>\n                    </div>\n                </form>\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"seguranca\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-abas/seguranca.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-3\">Segurança</h5>\n\n                <form method=\"post\" class=\"pz-p-form\" data-editavel data-ocultar-ate-editar data-senha-titulo=\"Alterar a senha?\" data-senha-texto=\"Digite sua senha atual para confirmar a troca de senha.\" action=\"";
__o+=__esc(Url.Action("SalvarSenha",null,{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                    <input type=\"hidden\" name=\"senhaAtual\" value=\"\" />\n\n                    <fieldset class=\"pz-a-conjunto\" disabled hidden>\n                        <div class=\"pz-p-linha\">\n                            <label for=\"novaSenha\" class=\"pz-p-rotulo\">Nova senha</label>\n                            <input id=\"novaSenha\" name=\"novaSenha\" type=\"password\" class=\"pz-p-campo\" autocomplete=\"new-password\" />\n                        </div>\n                        <p class=\"pz-a-texto mb-0\">Use ao menos 6 caracteres.</p>\n                    </fieldset>\n\n                    <div class=\"pz-a-botoes\">\n                        <button type=\"button\" class=\"btn btn-success BotaoVerde\" data-editar>Alterar senha</button>\n                        <button type=\"button\" class=\"btn btn-outline-secondary rounded-pill px-4 BotaoCinza\" data-cancelar hidden>Cancelar</button>\n                        <button type=\"submit\" class=\"btn btn-success BotaoVerde\" data-salvar hidden disabled>Salvar</button>\n                    </div>\n                </form>\n\n                <div class=\"pz-a-bloco\">\n                    <h6 class=\"pz-p-rotulo\">Excluir conta</h6>\n                    <p class=\"pz-a-texto\">Ao excluir a conta, todos os seus dados são apagados e essa ação não pode ser desfeita.</p>\n                    <button type=\"button\" class=\"btn btn-danger BotaoVermelho\" data-excluir-conta";
__o+=__attr("data-exige-mestre",string.IsNullOrEmpty(Model.CodigoMestreHash) ? "0" : "1");
__o+=">Excluir conta</button>\n                </div>\n\n                <form id=\"formExcluirConta\" method=\"post\" hidden action=\"";
__o+=__esc(Url.Action("Delete","Estabelecimentos",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                    <input type=\"hidden\" name=\"senhaAtual\" />\n                    <input type=\"hidden\" name=\"codigoMestre\" />\n                </form>\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"aparencia\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-abas/olho.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-4\">Aparência</h5>\n\n                <div class=\"pz-tema-seg\" role=\"group\" aria-label=\"Seleção de tema\">\n                    <span class=\"pz-tema-indicador\"></span>\n                    <button type=\"button\" id=\"btn-theme-light\" class=\"pz-tema-btn\">\n                        <img";
__o+=__attr("src",Ico("icones-abas/sol.svg"));
__o+=" alt=\"\" />\n                        <span>Claro</span>\n                    </button>\n                    <button type=\"button\" id=\"btn-theme-dark\" class=\"pz-tema-btn\">\n                        <img";
__o+=__attr("src",Ico("icones-abas/lua.svg"));
__o+=" alt=\"\" />\n                        <span>Escuro</span>\n                    </button>\n                </div>\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"menu\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-dashboard/ajustes.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-4\">Menu</h5>\n\n                <div class=\"pz-a-bloco\">\n                    <p class=\"pz-a-rotulo-grupo\">Retrato: menu de baixo</p>\n                    <div class=\"pz-a-seg\">\n                        <input type=\"radio\" name=\"modoRetrato\" id=\"retratoFlutuante\" value=\"flutuante\" data-chave=\"pzMenuModo\" data-padrao />\n                        <label for=\"retratoFlutuante\">Flutuante</label>\n                        <input type=\"radio\" name=\"modoRetrato\" id=\"retratoFixo\" value=\"fixo\" data-chave=\"pzMenuModo\" />\n                        <label for=\"retratoFixo\">Fixo</label>\n                    </div>\n                </div>\n\n                <div class=\"pz-a-bloco\">\n                    <p class=\"pz-a-rotulo-grupo\">Paisagem</p>\n                    <div class=\"pz-a-seg\">\n                        <input type=\"radio\" name=\"ladoPaisagem\" id=\"paisagemEsquerda\" value=\"esquerda\" data-chave=\"ladoMenuPaisagem\" data-padrao />\n                        <label for=\"paisagemEsquerda\">Esquerda</label>\n                        <input type=\"radio\" name=\"ladoPaisagem\" id=\"paisagemDireita\" value=\"direita\" data-chave=\"ladoMenuPaisagem\" />\n                        <label for=\"paisagemDireita\">Direita</label>\n                    </div>\n                </div>\n\n                <div class=\"pz-a-bloco\">\n                    <p class=\"pz-a-rotulo-grupo\">Notas</p>\n                    <div class=\"pz-a-seg\">\n                        <input type=\"radio\" name=\"modoNotas\" id=\"notasCard\" value=\"card\" data-chave=\"pzNotasModo\" data-padrao />\n                        <label for=\"notasCard\">No menu</label>\n                        <input type=\"radio\" name=\"modoNotas\" id=\"notasBotao\" value=\"botao\" data-chave=\"pzNotasModo\" />\n                        <label for=\"notasBotao\">Botão</label>\n                        <input type=\"radio\" name=\"modoNotas\" id=\"notasOculto\" value=\"oculto\" data-chave=\"pzNotasModo\" />\n                        <label for=\"notasOculto\">Ocultas</label>\n                    </div>\n                </div>\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"insights\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-dashboard/insights.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-2\">Insights</h5>\n                <p class=\"pz-a-texto\">Período padrão de cada aba de Insights.</p>\n\n                ";
for (const [chave, nome] of abasInsights) {
__o+="<div class=\"pz-a-bloco\">\n                        <p class=\"pz-a-rotulo-grupo\">";
__o+=__esc(nome);
__o+="</p>\n                        <div class=\"pz-a-seg\">\n                            ";
for (const [valor, rotulo] of periodos) {
__o+="<input type=\"radio\"";
__o+=__attr("name","periodo_" + chave);
__o+=__attr("id","per_" + chave + "_" + valor);
__o+=__attr("value",valor);
__o+=__attr("data-chave","periodoInsights_" + chave);
__o+=__attr("data-padrao",valor == "7d" ? "1" : null);
__o+=" />";
__o+="\n";
__o+="<label";
__o+=__attr("for","per_" + chave + "_" + valor);
__o+=">";
__o+=__esc(rotulo);
__o+="</label>";
__o+="\n";
}
__o+="\n                        </div>\n                    </div>";
__o+="\n";
}
__o+="\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"notificacoes\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-dashboard/notificacoes.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-2\">Notificações</h5>\n                <p class=\"pz-a-texto\">Escolha depois de quanto tempo suas notificações são excluídas automaticamente.</p>\n\n                <form method=\"post\" class=\"pz-p-form\" data-habilitar-ao-mudar action=\"";
__o+=__esc(Url.Action("SalvarPrazo","Notificacoes",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                    <div class=\"pz-a-grupo-opcoes\">\n                        <label class=\"pz-a-radio\">\n                            <input type=\"radio\" name=\"prazo\" value=\"30\"";
__o+=__attr("checked",prazo == 30);
__o+=" />\n                            Excluir após 30 dias\n                        </label>\n                        <label class=\"pz-a-radio\">\n                            <input type=\"radio\" name=\"prazo\" value=\"90\"";
__o+=__attr("checked",prazo == 90);
__o+=" />\n                            Excluir após 90 dias\n                        </label>\n                        <label class=\"pz-a-radio\">\n                            <input type=\"radio\" name=\"prazo\" value=\"0\"";
__o+=__attr("checked",prazo == 0);
__o+=" />\n                            Nunca excluir\n                        </label>\n\n                        <p class=\"pz-a-texto mt-3\">Ao mudar a opção, a contagem do prazo recomeça do zero a partir de hoje.</p>\n\n                        <div class=\"form-check form-switch mt-3\">\n                            <input class=\"form-check-input\" type=\"checkbox\" role=\"switch\" id=\"resumosAutomaticos\" name=\"resumos\" value=\"true\"";
__o+=__attr("checked",Model.ResumosAutomaticos);
__o+=" />\n                            <label class=\"form-check-label\" for=\"resumosAutomaticos\">Resumos automáticos de insights</label>\n                        </div>\n                        <p class=\"pz-a-texto mt-1 mb-0\">Receba nas notificações o resumo do dia, da semana, do mês e do ano.</p>\n                    </div>\n\n                    <div class=\"pz-a-botoes\">\n                        <button type=\"submit\" class=\"btn btn-success BotaoVerde\" data-salvar disabled>Salvar</button>\n                    </div>\n                </form>\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"historicos\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-dashboard/historico.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-2\">Históricos</h5>\n                <p class=\"pz-a-texto\">Escolha depois de quanto tempo anúncios cancelados ou vencidos são excluídos automaticamente. Doações já confirmadas são mantidas.</p>\n\n                <form method=\"post\" class=\"pz-p-form\" data-habilitar-ao-mudar action=\"";
__o+=__esc(Url.Action("SalvarPrazo","Historicos",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                    <div class=\"pz-a-grupo-opcoes\">\n                        <label class=\"pz-a-radio\">\n                            <input type=\"radio\" name=\"prazo\" value=\"30\"";
__o+=__attr("checked",prazoHistoricos == 30);
__o+=" />\n                            Excluir após 30 dias\n                        </label>\n                        <label class=\"pz-a-radio\">\n                            <input type=\"radio\" name=\"prazo\" value=\"90\"";
__o+=__attr("checked",prazoHistoricos == 90);
__o+=" />\n                            Excluir após 90 dias\n                        </label>\n                        <label class=\"pz-a-radio\">\n                            <input type=\"radio\" name=\"prazo\" value=\"0\"";
__o+=__attr("checked",prazoHistoricos == 0);
__o+=" />\n                            Nunca excluir\n                        </label>\n\n                        <p class=\"pz-a-texto mt-3 mb-0\">Ao mudar a opção, a contagem do prazo recomeça do zero a partir de hoje.</p>\n                    </div>\n\n                    <div class=\"pz-a-botoes\">\n                        <button type=\"submit\" class=\"btn btn-success BotaoVerde\" data-salvar disabled>Salvar</button>\n                    </div>\n                </form>\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"guia\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-abas/guia.svg"));
__o+=" alt=\"\" class=\"pz-a-icone pz-a-icone-guia\" />\n                <h5 class=\"mb-2\">Guia</h5>\n                <p class=\"pz-a-texto\">Um passo a passo mostrando as principais funções do sistema.</p>\n                <button type=\"button\" class=\"btn btn-success BotaoVerde\" data-tour>Iniciar tour</button>\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"suporte\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-abas/ouvidoria.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-3\">Suporte</h5>\n\n                <a class=\"pz-a-contato\" href=\"mailto:suporte@paguezero.com\">\n                    <small>E-mail</small>\n                    <span>suporte@paguezero.com</span>\n                </a>\n                <a class=\"pz-a-contato\" href=\"tel:+5531987654321\">\n                    <small>Telefone</small>\n                    <span>(31) 98765-4321</span>\n                </a>\n                <a class=\"pz-a-contato\" href=\"https://wa.me/5531987654321\" target=\"_blank\" rel=\"noopener\">\n                    <small>WhatsApp</small>\n                    <span>(31) 98765-4321</span>\n                </a>\n            </section>\n\n            <section class=\"pz-a-secao pz-a-secao-larga\" data-aba=\"termo\" hidden>\n                <h3 class=\"pz-a-titulo-privacidade\">Termo de Adesão</h3>\n                <p class=\"pz-a-texto\">Última atualização: ";
__o+=__esc(FormatarData(TermoAdesao.Versao));
__o+="</p>\n\n                <div class=\"pz-a-termo\">";
__o+=__esc(HtmlString(TERMO_TEXTO));
__o+="</div>\n\n                <a class=\"btn btn-success BotaoVerde mt-3\" href=\"";
__o+=__esc(Url.Action("Baixar","Termo",{}));
__o+="\">Baixar termo</a>\n            </section>\n\n            <section class=\"pz-a-secao pz-a-secao-larga\" data-aba=\"privacidade\" hidden>\n                <h3 class=\"pz-a-titulo-privacidade\">Política de Privacidade</h3>\n                ";
__o+=__partial("_Privacidade",undefined,ctx);
__o+="\n            </section>\n\n            <section class=\"pz-a-secao\" data-aba=\"instalacao\" hidden>\n                <img";
__o+=__attr("src",Ico("icones-abas/instalacao.svg"));
__o+=" alt=\"\" class=\"pz-a-icone\" />\n                <h5 class=\"mb-2\">Instalação</h5>\n                <p class=\"pz-a-texto\">Use o Pague Zero como um aplicativo no seu dispositivo.</p>\n\n                <div class=\"pz-a-instalar\">\n                    <button type=\"button\" class=\"btn btn-success BotaoVerde\" data-instalar>Instalar como webapp</button>\n                </div>\n            </section>\n        </div>\n    </div>\n</div>\n\n";
secoes.Scripts=(function(){let __o="";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/ajustes.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/menu-ajustes.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
__o+="<script>\n        (function () {\n            var lateral = document.querySelector('.pz-a-lateral');\n            var dica = lateral ? lateral.querySelector('.pz-a-dica') : null;\n\n            if (!dica) {\n                return;\n            }\n\n            var cartoes = lateral.querySelectorAll('.pz-a-card:not(.pz-a-dica)');\n            var ajuda = cartoes[cartoes.length - 1];\n            var paisagem = window.matchMedia('(orientation: landscape) and (min-width: 992px)');\n            var espacoMinimo = 24;\n            var medindo = false;\n            var lacuna = getComputedStyle(lateral).rowGap;\n\n            function restaurar() {\n                lateral.style.display = '';\n                lateral.style.flexDirection = '';\n                lateral.style.rowGap = '';\n                dica.style.display = '';\n                dica.style.flex = '';\n                ajuda.style.flex = '';\n            }\n\n            function ajustar() {\n                if (medindo) {\n                    return;\n                }\n\n                medindo = true;\n                restaurar();\n\n                if (paisagem.matches) {\n                    dica.style.flex = 'none';\n\n                    var area = lateral.getBoundingClientRect().bottom - parseFloat(getComputedStyle(lateral).paddingBottom);\n                    var sobra = area - dica.getBoundingClientRect().bottom;\n\n                    if (sobra >= espacoMinimo) {\n                        dica.style.flex = '';\n                    } else {\n                        if (lacuna && lacuna !== 'normal') {\n                            lateral.style.rowGap = lacuna;\n                        }\n\n                        lateral.style.display = 'flex';\n                        lateral.style.flexDirection = 'column';\n                        dica.style.display = 'none';\n                        ajuda.style.flex = '1 1 auto';\n                    }\n                }\n\n                medindo = false;\n            }\n\n            window.addEventListener('resize', ajustar);\n            window.addEventListener('load', ajustar);\n\n            if (paisagem.addEventListener) {\n                paisagem.addEventListener('change', ajustar);\n            }\n\n            if (window.ResizeObserver) {\n                new ResizeObserver(ajustar).observe(document.querySelector('.pz-a-conteudo'));\n            }\n\n            ajustar();\n        })();\n    </script>";
__o+="\n";
return __o;})();
return {html:__o,layout:Layout,secoes};
};
Views["Estabelecimentos/Create"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Estabelecimento";
__o+="\n";
ViewData["Title"] = "Create";
Layout = null;
var latitudeTexto = ViewData["LatitudeTexto"] || (Model && Model.Latitude !== undefined && Model.Latitude !== null ? String(Model.Latitude) : "");
var longitudeTexto = ViewData["LongitudeTexto"] || (Model && Model.Longitude !== undefined && Model.Longitude !== null ? String(Model.Longitude) : "");
__o+="\n\n<style>\n    .pz-foto-linha {\n        display: flex;\n        align-items: center;\n        gap: 12px;\n        width: 100%;\n        margin: 12px 0;\n        padding: 8px 14px;\n        border: 1px solid #dee2e6;\n        border-radius: 40px;\n        background-color: #ffffff;\n        color: #555555;\n        font-weight: 600;\n        cursor: pointer;\n    }\n\n    .pz-foto-circulo {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        flex-shrink: 0;\n        width: 48px;\n        height: 48px;\n        border-radius: 50%;\n        background-color: #e9ecea;\n        background-position: center;\n        background-size: cover;\n        color: #8a8f8c;\n    }\n\n    .pz-foto-linha.com-foto .pz-foto-circulo svg {\n        display: none;\n    }\n\n    body.dark-mode .pz-foto-linha {\n        border-color: #555555;\n        background-color: #3f3f3f;\n        color: #eeeeee;\n    }\n\n    body.dark-mode .pz-foto-circulo {\n        background-color: #555555;\n    }\n</style>\n\n<div class=\"w-100 p-3\">\n    <div class=\"text-center mb-4\">\n        <img src=\"";
__o+=__esc(BASE)+"img/logo-pague-zero-animado.svg";
__o+="\" alt=\"Logo Pague Zero\" style=\"width:40px; height:40px;\">\n        <h2 class=\"Font1 mt-2\">Pague Zero</h2>\n\n        <h4 class=\"text-muted\">Criar conta de Estabelecimento</h4>\n    </div>\n    <hr />\n    <div class=\"row d-flex align-items-center justify-content-center\">\n        <div class=\"col-12 px-4\">\n            <form enctype=\"multipart/form-data\" action=\"";
__o+=__esc(Url.Action("Create","Estabelecimentos",{}));
__o+="\" method=\"post\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                <div class=\"";
__o+="text-danger "+__esc(__classeResumo(ModelState,"ModelOnly"));
__o+="\" data-valmsg-summary=\"true\">";
__o+=__resumoValidacao(ModelState,"ModelOnly");
__o+="</div>\n\n                <div class=\"form-group d-flex flex-column align-items-center\">\n                    <label class=\"control-label\"";
__o+=" for=\"Perfil\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Perfil"));
__o+="</label>\n\n                    <div class=\"toggle-perfil-container\">\n                        <input type=\"radio\" value=\"0\" id=\"perfil_mercado\" class=\"";
__o+="perfil-radio"+__esc(__classeCampo(ModelState,"Perfil"));
__o+="\" checked";
__o+=Campos.input(ModeloTipo,Model,"Perfil",["type","value","id","class","checked"]);
__o+=" />\n                        <label for=\"perfil_mercado\" class=\"perfil-label\">Mercado</label>\n\n                        <input type=\"radio\" value=\"1\" id=\"perfil_drogaria\" class=\"";
__o+="perfil-radio"+__esc(__classeCampo(ModelState,"Perfil"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Perfil",["type","value","id","class"]);
__o+=" />\n                        <label for=\"perfil_drogaria\" class=\"perfil-label\">Drogaria</label>\n                    </div>\n\n                    <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Perfil"));
__o+="\" data-valmsg-for=\"Perfil\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Perfil"])||"");
__o+="</span>\n                </div>\n\n                <label class=\"pz-foto-linha\" id=\"fotoEstabLinha\" for=\"fotoEstabInput\">\n                    <span class=\"pz-foto-circulo\" id=\"fotoEstabCirculo\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"26\" height=\"26\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z\" />\n                        </svg>\n                    </span>\n                    <span>Editar foto</span>\n                    <input type=\"file\" name=\"Imagem\" id=\"fotoEstabInput\" accept=\".png,.jpg,.jpeg\" class=\"d-none\" />\n                </label>\n\n                <script>\n                    (function () {\n                        var campo = document.getElementById('fotoEstabInput');\n                        var circulo = document.getElementById('fotoEstabCirculo');\n                        var linha = document.getElementById('fotoEstabLinha');\n\n                        if (!campo) {\n                            return;\n                        }\n\n                        campo.addEventListener('change', function () {\n                            var arquivo = campo.files[0];\n\n                            if (!arquivo) {\n                                return;\n                            }\n\n                            circulo.style.backgroundImage = 'url(' + URL.createObjectURL(arquivo) + ')';\n                            linha.classList.add('com-foto');\n                        });\n                    })();\n                </script>\n\n                <div class=\"form-group\">\n                    <label class=\"control-label\"";
__o+=" for=\"NomeEstabelecimento\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"NomeEstabelecimento"));
__o+="</label>\n                    <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"NomeEstabelecimento"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"NomeEstabelecimento",["class"]);
__o+=" />\n                    <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"NomeEstabelecimento"));
__o+="\" data-valmsg-for=\"NomeEstabelecimento\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["NomeEstabelecimento"])||"");
__o+="</span>\n                </div>\n\n                <div class=\"form-group\">\n                    <label class=\"control-label\"";
__o+=" for=\"CNPJ\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"CNPJ"));
__o+="</label>\n                    <input type=\"text\" maxlength=\"18\" oninput=\"mascaraCNPJ(this)\" class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"CNPJ"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"CNPJ",["type","maxlength","oninput","class"]);
__o+=" />\n                    <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"CNPJ"));
__o+="\" data-valmsg-for=\"CNPJ\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["CNPJ"])||"");
__o+="</span>\n                </div>\n\n                <div class=\"row\">\n                    <div class=\"col-md-6 form-group\">\n                        <label class=\"control-label\"";
__o+=" for=\"Email\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Email"));
__o+="</label>\n                        <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Email"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Email",["class"]);
__o+=" />\n                        <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Email"));
__o+="\" data-valmsg-for=\"Email\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Email"])||"");
__o+="</span>\n                    </div>\n\n                    <div class=\"col-md-6 form-group\">\n                        <label class=\"control-label\"";
__o+=" for=\"Telefone\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Telefone"));
__o+="</label>\n                        <input type=\"tel\" maxlength=\"15\" required oninput=\"this.value = this.value.replace(/\\D/g, '').slice(0, 11).replace(/^(\\d{2})(\\d)/, '($1) $2').replace(/(\\d{5})(\\d)/, '$1-$2')\" class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Telefone"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Telefone",["type","maxlength","required","oninput","class"]);
__o+=" />\n                        <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Telefone"));
__o+="\" data-valmsg-for=\"Telefone\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Telefone"])||"");
__o+="</span>\n                    </div>\n                </div>\n\n                <div class=\"row\">\n                    <div class=\"col-md-6 form-group\">\n                        <label class=\"control-label\"";
__o+=" for=\"Cep\">CEP</label>\n                        <input type=\"text\" maxlength=\"9\" oninput=\"formatarCEP(this)\" class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Cep"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Cep",["type","maxlength","oninput","class"]);
__o+=" />\n                        <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Cep"));
__o+="\" data-valmsg-for=\"Cep\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Cep"])||"");
__o+="</span>\n                    </div>\n\n                    <div class=\"col-md-6 form-group\">\n                        <label class=\"control-label\"";
__o+=" for=\"Numero\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Numero"));
__o+="</label>\n                        <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Numero"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Numero",["class"]);
__o+=" />\n                        <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Numero"));
__o+="\" data-valmsg-for=\"Numero\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Numero"])||"");
__o+="</span>\n                    </div>\n                </div>\n\n                <div class=\"form-group\">\n                    <label class=\"control-label\"";
__o+=" for=\"Logradouro\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Logradouro"));
__o+="</label>\n                    <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Logradouro"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Logradouro",["class"]);
__o+=" />\n                    <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Logradouro"));
__o+="\" data-valmsg-for=\"Logradouro\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Logradouro"])||"");
__o+="</span>\n                </div>\n\n                <div class=\"form-group\">\n                    <label class=\"control-label\"";
__o+=" for=\"Bairro\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Bairro"));
__o+="</label>\n                    <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Bairro"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Bairro",["class"]);
__o+=" />\n                    <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Bairro"));
__o+="\" data-valmsg-for=\"Bairro\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Bairro"])||"");
__o+="</span>\n                </div>\n\n                <div class=\"row\">\n                    <div class=\"col-md-6 form-group\">\n                        <label class=\"control-label\"";
__o+=" for=\"Cidade\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Cidade"));
__o+="</label>\n                        <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Cidade"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Cidade",["class"]);
__o+=" />\n                        <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Cidade"));
__o+="\" data-valmsg-for=\"Cidade\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Cidade"])||"");
__o+="</span>\n                    </div>\n\n                    <div class=\"col-md-6 form-group\">\n                        <label class=\"control-label\"";
__o+=" for=\"Estado\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Estado"));
__o+="</label>\n                        <select class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Estado"));
__o+="\"";
__o+=Campos.select(ModeloTipo,Model,"Estado");
__o+=">";
__o+="\n                            <option value=\"\">Selecione um Estado...</option>\n                        ";
__o+=Campos.opcoes(EstadoItens,Model,"Estado");
__o+="</select>\n                        <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Estado"));
__o+="\" data-valmsg-for=\"Estado\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Estado"])||"");
__o+="</span>\n                    </div>\n                </div>\n\n                <div class=\"form-group\">\n                    <label class=\"control-label\">Localização</label>\n                    <button type=\"button\" class=\"btn btn-outline-success rounded-pill d-block mb-2\" data-usar-localizacao>Usar minha localização</button>\n                    <small class=\"text-muted d-block mb-2\" data-localizacao-status>Obrigatório. Use o botão ou digite as coordenadas.</small>\n                    <div class=\"row\">\n                        <div class=\"col-md-6 mb-2\">\n                            <input name=\"latitudeTexto\"";
__o+=__attr("value",latitudeTexto);
__o+=" placeholder=\"Latitude\" inputmode=\"decimal\" required data-latitude class=\"form-control Camp_Login\" />\n                        </div>\n                        <div class=\"col-md-6 mb-2\">\n                            <input name=\"longitudeTexto\"";
__o+=__attr("value",longitudeTexto);
__o+=" placeholder=\"Longitude\" inputmode=\"decimal\" required data-longitude class=\"form-control Camp_Login\" />\n                        </div>\n                    </div>\n                </div>\n\n                <div class=\"form-group\">\n                    <label class=\"control-label\"";
__o+=" for=\"Senha\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Senha"));
__o+="</label>\n                    <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Senha"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"Senha",["class"]);
__o+=" />\n                    <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Senha"));
__o+="\" data-valmsg-for=\"Senha\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Senha"])||"");
__o+="</span>\n                </div>\n\n                <div class=\"form-group\">\n                    <label class=\"control-label\"";
__o+=" for=\"SenhaConfirmacao\">Confirmar Senha</label>\n                    <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"SenhaConfirmacao"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"SenhaConfirmacao",["class"]);
__o+=" />\n                    <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"SenhaConfirmacao"));
__o+="\" data-valmsg-for=\"SenhaConfirmacao\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["SenhaConfirmacao"])||"");
__o+="</span>\n                </div>\n\n                <div class=\"form-group d-flex align-items-center justify-content-center mt-3\">\n                    <input type=\"submit\" value=\"Criar conta\" class=\"btn btn-success BotaoVerde \" />\n                </div>\n            </form>\n\n            ";
__o+=__partial("_BotaoGoogle","estabelecimento",ctx);
__o+="\n\n            <div class=\"mt-3\">\n                <a href=\"#\" data-mostrar-login class=\"d-flex align-items-center justify-content-center Link_Cinza\">Cancelar</a>\n            </div>\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Estabelecimentos/Perfil"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Estabelecimento";
__o+="\n";
var ajax = Context.Request.Headers["X-Requested-With"] == "XMLHttpRequest";
ViewData["Title"] = Model.NomeEstabelecimento;
Layout = ajax ? null : (User.IsInRole("Estabelecimento") ? "_LayoutPainel" : "_Layout");
var anuncios = ViewData["Anuncios"] || [];
var bannerUrl = ViewData["BannerUrl"];
var endereco = Model.Logradouro + ", " + Model.Numero + " — " + Model.Bairro + ", " + Model.Cidade + "/" + Model.Estado;
var linkMapa = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(Model.Logradouro + ", " + Model.Numero + ", " + Model.Bairro + ", " + Model.Cidade + " - " + Model.Estado).replace(/[!\x27()*]/g, function (ch) { return "%" + ch.charCodeAt(0).toString(16).toUpperCase(); });
var linkTelefone = string.IsNullOrEmpty(Model.Telefone) ? "" : "tel:" + Model.Telefone.replace(/[^\d+]/g, "");
var notaMedia = ViewData["NotaMedia"] != null ? Number(ViewData["NotaMedia"]) : null;
var totalAvaliacoes = ViewData["TotalAvaliacoes"] != null ? Number(ViewData["TotalAvaliacoes"]) : 0;
var estrelasCheias = notaMedia !== null ? Math.round(notaMedia) : 0;
__o+="\n\n<div id=\"popupEstabelecimento\" class=\"pz-loja-popup\"";
__o+=__attr("data-pagina",ajax ? "0" : "1");
__o+=">\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/home.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/avaliacoes.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/popups.css"+"?v=1";
__o+="\" />\n\n    <div class=\"pz-loja-janela\" role=\"dialog\" aria-modal=\"true\"";
__o+=__attr("aria-label",Model.NomeEstabelecimento);
__o+=">\n        <div class=\"pz-loja-acoes\">\n            ";
if (User.IsInRole("Beneficiario")) {
__o+="<input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />";
__o+="\n";
__o+="<button type=\"button\" class=\"pz-loja-denunciar\"";
__o+=__attr("data-id",Model.Id);
__o+=" aria-label=\"Denunciar estabelecimento\" title=\"Denunciar estabelecimento\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M14.778.085A.5.5 0 0 1 15 .5V8a.5.5 0 0 1-.314.464L14.5 8l.186.464-.003.001-.006.003-.023.009a12 12 0 0 1-.397.15c-.264.095-.631.223-1.047.35-.816.252-1.879.523-2.71.523-.847 0-1.548-.28-2.158-.525l-.028-.01C7.68 8.71 7.14 8.5 6.5 8.5c-.7 0-1.638.23-2.437.477A20 20 0 0 0 3 9.342V15.5a.5.5 0 0 1-1 0V.5a.5.5 0 0 1 1 0v.282c.226-.079.496-.17.79-.26C4.606.272 5.67 0 6.5 0c.84 0 1.524.277 2.121.519l.043.018C9.286.788 9.828 1 10.5 1c.7 0 1.638-.23 2.437-.477a20 20 0 0 0 1.349-.476l.019-.007.004-.002h.001\" />\n                    </svg>\n                </button>";
__o+="\n";
}
__o+="\n            <button type=\"button\" class=\"pz-loja-fechar btn-fechar-loja\" aria-label=\"Fechar\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\" />\n                </svg>\n            </button>\n        </div>\n\n        <div class=\"pz-loja-rolagem\">\n            <div class=\"pz-loja-capa\">\n                ";
if (!string.IsNullOrEmpty(bannerUrl)) {
__o+="<img";
__o+=__attr("src",Imagem(bannerUrl));
__o+=" alt=\"";
__o+="Foto de "+__esc(Model.NomeEstabelecimento);
__o+="\" />";
__o+="\n";
}
else {
__o+="<div class=\"pz-loja-capa-vazia\">\n                        <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/loja-produtos.svg";
__o+="\" alt=\"\" style=\"width:72px;height:72px;opacity:.6;\" />\n                    </div>";
__o+="\n";
}
__o+="\n            </div>\n\n            <div class=\"pz-loja-info\">\n                <h2 class=\"pz-loja-titulo\">";
__o+=__esc(Model.NomeEstabelecimento);
__o+="</h2>\n\n                <div class=\"pz-loja-nota\">\n                    ";
if (notaMedia !== null) {
__o+="<span class=\"pz-loja-estrelas\" aria-label=\"";
__o+="Nota "+__esc(notaMedia.toFixed(1))+" de 5";
__o+="\">\n                            ";
for (var i = 1; i <= 5; i++) {
__o+=__esc(i <= estrelasCheias ? "★" : "☆");
}
__o+="\n                        </span>";
__o+="\n";
__o+="<button type=\"button\" class=\"pz-loja-ver-avaliacoes\">Ver avaliações</button>";
__o+="\n";
}
else {
__o+="<span>Ainda sem avaliações</span>";
__o+="\n";
}
__o+="\n                </div>\n\n                <p class=\"pz-loja-endereco\"><a";
__o+=__attr("href",linkMapa);
__o+=" target=\"_blank\" rel=\"noopener\">";
__o+=__esc(endereco);
__o+="</a></p>\n\n                ";
if (!string.IsNullOrEmpty(Model.Telefone)) {
__o+="<p class=\"pz-loja-telefone\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path fill-rule=\"evenodd\" d=\"M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42 18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z\" />\n                        </svg>\n                        <a";
__o+=__attr("href",linkTelefone);
__o+=">";
__o+=__esc(Model.Telefone);
__o+="</a>\n                    </p>";
__o+="\n";
}
__o+="\n            </div>\n\n            <div class=\"pz-loja-anuncios\">\n                ";
if (!anuncios.Any()) {
__o+="<p class=\"pz-loja-vazio\">Este estabelecimento não tem anúncios disponíveis no momento.</p>";
__o+="\n";
}
else {
__o+="<div class=\"grade-anuncios\">\n                        ";
for (const anuncio of anuncios) {
__o+="<div class=\"col\"";
__o+=__attr("data-busca",(anuncio.Nome + " " + anuncio.Categoria).toLowerCase());
__o+=">\n                                ";
__o+=__partial("_CardAnuncio",anuncio,ctx);
__o+="\n                            </div>";
__o+="\n";
}
__o+="\n                    </div>";
__o+="\n";
__o+="<p id=\"lojaSemResultado\" class=\"pz-loja-vazio d-none\">Nenhum anúncio encontrado.</p>";
__o+="\n";
}
__o+="\n            </div>\n\n            <div id=\"quadroAvaliacoes\" class=\"pz-av-area d-none\"";
__o+=__attr("data-id",Model.Id);
__o+="></div>\n        </div>\n\n        <div class=\"pz-loja-busca\">\n            <button type=\"button\" class=\"pz-loja-busca-botao pz-loja-voltar btn-fechar-loja\" aria-label=\"Voltar\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path fill-rule=\"evenodd\" d=\"M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0\" />\n                </svg>\n                <span>Voltar</span>\n            </button>\n            <input type=\"search\" id=\"buscaLoja\" class=\"pz-loja-busca-campo\" placeholder=\"Buscar nesta loja\" autocomplete=\"off\" />\n            <button type=\"button\" class=\"pz-loja-busca-botao btn-buscar-loja\" aria-label=\"Pesquisar\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n                </svg>\n            </button>\n        </div>\n    </div>\n</div>\n\n";
if (!ajax) {
__o+="<script src=\"";
__o+=__esc(BASE)+"js/painel-anuncio.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/avaliacoes.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
}
return {html:__o,layout:Layout,secoes};
};
Views["Home/Index"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="HomeViewModel";
__o+="\n";
ViewData["Title"] = "Home";
Layout = "_Layout";
var categoriasProdutos = ViewBag.CategoriasProdutos ?? [];
var estabelecimentos = ViewBag.Estabelecimentos ?? [];
var perfilAtual = ViewBag.CategoriaEstabelecimento ?? "";
var regraAtual = ViewBag.RegraRetirada ?? "";
var categoriaAtual = ViewBag.CategoriaProduto ?? "";
var localAtual = ViewBag.Localizacao ?? "";
var estabelecimentoAtual = ViewBag.BuscaEstabelecimento ?? "";
var produtoAtual = ViewBag.BuscaNomeProduto ?? "";
var vencimentoAtivo = ViewBag.VencimentoDistante;
var temPosicao = ViewBag.TemPosicao ?? false;
var latitudeAtual = ViewBag.Latitude ?? "";
var longitudeAtual = ViewBag.Longitude ?? "";
var semNaRegiao = ViewBag.SemNaRegiao ?? false;
var semFiltros = localAtual == "" && estabelecimentoAtual == "" && categoriaAtual == "" && regraAtual == "" && produtoAtual == "" && !vencimentoAtivo;
__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/home.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/setas.css"+"?v=1";
__o+="\" />\n\n<style>\n    @media (orientation: portrait) {\n        #formFiltros {\n            display: contents;\n        }\n\n        .pz-chips {\n            position: sticky;\n            top: var(--pz-chips-top, 0px);\n            z-index: 1020;\n            margin-top: 0;\n            margin-bottom: 12px;\n            padding: 8px 12px;\n            background-color: #f8f9fa;\n        }\n\n        body.dark-mode .pz-chips {\n            background-color: #121212;\n        }\n    }\n</style>\n\n<div id=\"areaDetalhes\" class=\"area-detalhes\">\n    <div class=\"area-detalhes-conteudo\">\n\n        ";
__o+=__partial("_Hero",undefined,ctx);
__o+="\n\n        ";
__o+=__partial("_Passos",undefined,ctx);
__o+="\n\n        ";
if (estabelecimentos.Any()) {
__o+="<section class=\"mb-4\">\n                <h3 class=\"mb-3 fs-4 fw-bold\">Estabelecimentos</h3>\n                <div class=\"pz-lojas\">\n                    ";
for (const loja of estabelecimentos) {
__o+="<a class=\"pz-loja\" href=\"";
__o+=__esc(Url.Action("Perfil","Estabelecimentos",{"id":loja.Id}));
__o+="\">\n                            ";
if (!string.IsNullOrEmpty(loja.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(loja.ImagemCaminho));
__o+=__attr("alt",loja.NomeEstabelecimento);
__o+=" class=\"pz-loja-foto\" />";
__o+="\n";
}
else {
__o+="<span class=\"pz-loja-foto pz-loja-inicial\">";
__o+=__esc((loja.NomeEstabelecimento ?? "?").Substring(0, 1).ToUpper());
__o+="</span>";
__o+="\n";
}
__o+="\n                            <div class=\"pz-loja-base\">\n                                <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-estaticos/icones-abas/mercado-anuncio.svg";
__o+="\" alt=\"\" class=\"pz-loja-icone\" style=\"filter: brightness(0) invert(1);\" />\n                                <span class=\"pz-loja-nome\">";
__o+=__esc(loja.NomeEstabelecimento);
__o+="</span>\n                            </div>\n                        </a>";
__o+="\n";
}
__o+="\n                </div>\n            </section>";
__o+="\n";
}
__o+="\n\n        ";
if (Model.Destaques.Any()) {
__o+="<section class=\"pz-destaques-area\">\n                <button type=\"button\" class=\"pz-seta pz-seta-esquerda oculta\" id=\"setaDestaquesEsquerda\" aria-label=\"Destaques anteriores\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path fill-rule=\"evenodd\" d=\"M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0\" />\n                    </svg>\n                </button>\n\n                <div class=\"pz-destaques\" id=\"listaDestaques\">\n                    ";
for (const anuncio of Model.Destaques) {
__o+=__partial("_CardDestaque",anuncio,ctx);
__o+="\n";
}
__o+="\n                </div>\n\n                <button type=\"button\" class=\"pz-seta\" id=\"setaDestaques\" aria-label=\"Próximos destaques\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path fill-rule=\"evenodd\" d=\"M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708\" />\n                    </svg>\n                </button>\n            </section>";
__o+="\n";
}
__o+="\n\n        <form id=\"formFiltros\" method=\"get\" action=\"";
__o+=__esc(Url.Action("Index",null,{}));
__o+="\">\n            <input type=\"hidden\" id=\"categoriaEstabelecimento\" name=\"categoriaEstabelecimento\"";
__o+=__attr("value",perfilAtual);
__o+=" />\n            <input type=\"hidden\" id=\"categoriaProduto\" name=\"categoriaProduto\"";
__o+=__attr("value",categoriaAtual);
__o+=" />\n            <input type=\"hidden\" id=\"regraRetirada\" name=\"regraRetirada\"";
__o+=__attr("value",regraAtual);
__o+=" />\n            <input type=\"hidden\" id=\"vencimentoDistante\" name=\"vencimentoDistante\"";
__o+=__attr("value",vencimentoAtivo ? "true" : "");
__o+=" />\n            <input type=\"hidden\" name=\"buscaNomeProduto\"";
__o+=__attr("value",produtoAtual);
__o+=" />\n            <input type=\"hidden\" id=\"latitude\" name=\"latitude\"";
__o+=__attr("value",latitudeAtual);
__o+=" />\n            <input type=\"hidden\" id=\"longitude\" name=\"longitude\"";
__o+=__attr("value",longitudeAtual);
__o+=" />\n\n            <div class=\"pz-chips\">\n                <a class=\"";
__o+="pz-chip "+__esc(semFiltros ? "ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Index",null,{"categoriaEstabelecimento":perfilAtual}));
__o+="\">Todos</a>\n                <button type=\"button\" id=\"chipPerto\" class=\"";
__o+="pz-chip "+__esc(temPosicao ? "ativo" : "");
__o+="\">Perto de mim</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip pz-chip-seta "+__esc(localAtual != "" ? "ativo" : "");
__o+="\" data-menu=\"menuLocal\">Local</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip pz-chip-seta "+__esc(estabelecimentoAtual != "" ? "ativo" : "");
__o+="\" data-menu=\"menuEstabelecimento\">Estabelecimento</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip pz-chip-seta "+__esc(categoriaAtual != "" ? "ativo" : "");
__o+="\" data-menu=\"menuCategoria\">Categoria</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip pz-chip-seta "+__esc(regraAtual != "" ? "ativo" : "");
__o+="\" data-menu=\"menuRetirada\">Retirada</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip "+__esc(vencimentoAtivo ? "ativo" : "");
__o+="\" data-campo=\"vencimentoDistante\"";
__o+=__attr("data-valor",vencimentoAtivo ? "" : "true");
__o+=">Vencimento distante</button>\n            </div>\n\n            <div class=\"pz-chip-menu\" id=\"menuLocal\">\n                <input type=\"text\" name=\"localizacao\" form=\"formFiltros\" class=\"pz-chip-campo\" placeholder=\"Bairro ou Cidade\"";
__o+=__attr("value",localAtual);
__o+=" />\n                <button type=\"submit\" form=\"formFiltros\" class=\"pz-chip-aplicar\">Aplicar</button>\n            </div>\n\n            <div class=\"pz-chip-menu\" id=\"menuEstabelecimento\">\n                <input type=\"text\" name=\"buscaEstabelecimento\" form=\"formFiltros\" class=\"pz-chip-campo\" placeholder=\"Nome do mercado/padaria\"";
__o+=__attr("value",estabelecimentoAtual);
__o+=" />\n                <button type=\"submit\" form=\"formFiltros\" class=\"pz-chip-aplicar\">Aplicar</button>\n            </div>\n\n            <div class=\"pz-chip-menu\" id=\"menuCategoria\">\n                <button type=\"button\" class=\"";
__o+="pz-chip-item "+__esc(categoriaAtual == "" ? "ativa" : "");
__o+="\" data-campo=\"categoriaProduto\" data-valor=\"\">Todas</button>\n                ";
for (const categoria of categoriasProdutos) {
__o+="<button type=\"button\" class=\"";
__o+="pz-chip-item "+__esc(categoriaAtual == categoria ? "ativa" : "");
__o+="\" data-campo=\"categoriaProduto\"";
__o+=__attr("data-valor",categoria);
__o+=">";
__o+=__esc(categoria);
__o+="</button>";
__o+="\n";
}
__o+="\n            </div>\n\n            <div class=\"pz-chip-menu\" id=\"menuRetirada\">\n                <button type=\"button\" class=\"";
__o+="pz-chip-item "+__esc(regraAtual == "" ? "ativa" : "");
__o+="\" data-campo=\"regraRetirada\" data-valor=\"\">Qualquer requisito</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip-item "+__esc(regraAtual == "Nenhuma" ? "ativa" : "");
__o+="\" data-campo=\"regraRetirada\"";
__o+=__attr("data-valor",RegraRetiradaAnuncio.Nenhuma);
__o+=">Sem exigência</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip-item "+__esc(regraAtual == "CPF" ? "ativa" : "");
__o+="\" data-campo=\"regraRetirada\"";
__o+=__attr("data-valor",RegraRetiradaAnuncio.CPF);
__o+=">CPF</button>\n                <button type=\"button\" class=\"";
__o+="pz-chip-item "+__esc(regraAtual == "CadUnico" ? "ativa" : "");
__o+="\" data-campo=\"regraRetirada\"";
__o+=__attr("data-valor",RegraRetiradaAnuncio.CadUnico);
__o+=">CAD Único</button>\n            </div>\n        </form>\n\n        <section>\n            ";
if (semNaRegiao) {
__o+="<div class=\"alert alert-info py-2 text-center\">\n                    Nenhum anúncio encontrado em <strong>";
__o+=__esc(localAtual);
__o+="</strong>. Mostrando os mais próximos de você.\n                </div>";
__o+="\n";
}
__o+="\n\n            ";
if (!Model.Destaques.Any() && !Model.Anuncios.Any() && !estabelecimentos.Any()) {
__o+="<div class=\"alert alert-light border text-center py-4 text-muted\">\n                    Nenhum anúncio foi encontrado com os filtros selecionados.\n                </div>";
__o+="\n";
}
else {
__o+="<div class=\"grade-anuncios\">\n                    ";
for (const anuncio of Model.Anuncios) {
__o+="<div class=\"col\">\n                            ";
__o+=__partial("_CardAnuncio",anuncio,ctx);
__o+="\n                        </div>";
__o+="\n";
}
__o+="\n                </div>";
__o+="\n";
}
__o+="\n        </section>\n\n        <aside id=\"painelDetalhesAnuncio\" class=\"area-detalhes-painel d-none\">\n            <div class=\"card border-0 shadow-sm\">\n                <div class=\"card-body\"></div>\n            </div>\n        </aside>\n    </div>\n</div>\n\n";
secoes.Scripts=(function(){let __o="";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/painel-anuncio.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/home.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
return __o;})();
return {html:__o,layout:Layout,secoes};
};
Views["Home/Privacy"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
ViewData["Title"] = "Privacidade";
Layout = User.IsInRole("Estabelecimento") ? "_LayoutPainel" : "_Layout";
__o+="\n\n<div class=\"mx-auto py-3\" style=\"max-width:720px;\">\n    <h2 class=\"mb-3\">Política de Privacidade</h2>\n    ";
__o+=__partial("_Privacidade",undefined,ctx);
__o+="\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Home/Termos"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
ViewData["Title"] = "Termo de Adesão";
Layout = User.IsInRole("Estabelecimento") ? "_LayoutPainel" : "_Layout";
__o+="\n\n<div class=\"mx-auto py-3\" style=\"max-width:720px;\">\n    <h2 class=\"mb-1\">Termo de Adesão</h2>\n    <p class=\"text-muted\">Última atualização: ";
__o+=__esc(FormatarData(TermoAdesao.Versao));
__o+="</p>\n    <div>";
__o+=__esc(HtmlString(TERMO_TEXTO));
__o+="</div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Home/_Hero"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var parceiros = ViewBag.Parceiros ?? [];
__o+="\n\n<section class=\"pz-hero\" id=\"pzHero\"";
__o+=__attr("data-fundo-retrato",Url.Content("~/img/nova-home/data-fundo-retrato-02.jpg"));
__o+=__attr("data-fundo",Url.Content("~/img/nova-home/data-fundo-03.jpg"));
__o+=">\n    <div class=\"pz-hero-texto\">\n        <img src=\"";
__o+=__esc(BASE)+"img/logo-pague-zero-animado.svg";
__o+="\" alt=\"\" class=\"pz-hero-logo\" />\n        <h1 class=\"pz-hero-titulo\" id=\"pzHeroTitulo\">Pague <span>Zero</span></h1>\n        <p class=\"pz-hero-frase\">Produtos próximos ao vencimento viram doação em vez de lixo.<span class=\"pz-hero-frase-2\"> Quem doa anuncia, quem precisa retira com um código.</span></p>\n        <div class=\"pz-hero-botoes\">\n            <button type=\"button\" class=\"pz-hero-btn\" data-instalar>Instalar</button>\n            <button type=\"button\" class=\"pz-hero-btn cheio\" id=\"pzHeroLogin\">Login</button>\n        </div>\n    </div>\n\n    <div class=\"pz-carrossel\" id=\"pzCarrossel\" tabindex=\"0\" aria-label=\"Estabelecimentos\">\n        ";
for (const loja of parceiros) {
if (!string.IsNullOrEmpty(loja.ImagemCaminho)) {
__o+="<a class=\"pz-carrossel-item\"";
__o+=__attr("aria-label",loja.NomeEstabelecimento);
__o+=" href=\"";
__o+=__esc(Url.Action("Perfil","Estabelecimentos",{"id":loja.Id}));
__o+="\">\n                    <img";
__o+=__attr("src",Imagem(loja.ImagemCaminho));
__o+=" alt=\"\" draggable=\"false\" />\n                </a>";
__o+="\n";
}
}
__o+="\n    </div>\n</section>\n";
return {html:__o,layout:Layout,secoes};
};
Views["Home/_Passos"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<section class=\"pz-passos\" aria-label=\"Como usar o Pague Zero\"><div class=\"pz-pino\"><div class=\"pz-palco\"><div class=\"pz-linha\" id=\"pzLinha\"><div class=\"pz-fundo-pilula\"></div><div class=\"pz-miolo\"><ol class=\"pz-pontos\">\n<li class=\"pz-ponto\"><div class=\"pz-fig pz-redondo\"><iframe class=\"pz-anim\" data-cena=\"0\" title=\"Login\" scrolling=\"no\" tabindex=\"-1\"></iframe></div><i class=\"pz-bolinha\"></i><b class=\"pz-rotulo\">Login</b></li>\n<li class=\"pz-ponto\"><div class=\"pz-fig pz-livre\"><iframe class=\"pz-anim\" data-cena=\"1\" title=\"Escolher produto\" scrolling=\"no\" tabindex=\"-1\"></iframe></div><i class=\"pz-bolinha\"></i><b class=\"pz-rotulo\">Escolher produto</b></li>\n<li class=\"pz-ponto\"><div class=\"pz-fig pz-onda\"><iframe class=\"pz-anim\" data-cena=\"2\" title=\"Retirar no estabelecimento\" scrolling=\"no\" tabindex=\"-1\"></iframe></div><i class=\"pz-bolinha\"></i><b class=\"pz-rotulo\">Retirar no estabelecimento</b></li>\n<li class=\"pz-ponto\"><div class=\"pz-fig pz-quadrado\"><iframe class=\"pz-anim\" data-cena=\"3\" title=\"Avaliar\" scrolling=\"no\" tabindex=\"-1\"></iframe></div><i class=\"pz-bolinha\"></i><b class=\"pz-rotulo\">Avaliar</b></li>\n<svg class=\"pz-curva\" aria-hidden=\"true\"><path pathLength=\"3\" /></svg></ol></div><p class=\"pz-frase\">Produtos perto do vencimento viram doação, não lixo.</p></div></div></div></section>\n\n<script type=\"text/plain\" id=\"pzAnim0\"><!DOCTYPE html>\n<html lang=\"pt-BR\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>Jornada Pague Zero — Animação Completa</title>\n  <style id=\"pz-tailwind\">*,:after,:before{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }::backdrop{--tw-border-spacing-x:0;--tw-border-spacing-y:0;--tw-translate-x:0;--tw-translate-y:0;--tw-rotate:0;--tw-skew-x:0;--tw-skew-y:0;--tw-scale-x:1;--tw-scale-y:1;--tw-pan-x: ;--tw-pan-y: ;--tw-pinch-zoom: ;--tw-scroll-snap-strictness:proximity;--tw-gradient-from-position: ;--tw-gradient-via-position: ;--tw-gradient-to-position: ;--tw-ordinal: ;--tw-slashed-zero: ;--tw-numeric-figure: ;--tw-numeric-spacing: ;--tw-numeric-fraction: ;--tw-ring-inset: ;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-color:rgba(59,130,246,.5);--tw-ring-offset-shadow:0 0 #0000;--tw-ring-shadow:0 0 #0000;--tw-shadow:0 0 #0000;--tw-shadow-colored:0 0 #0000;--tw-blur: ;--tw-brightness: ;--tw-contrast: ;--tw-grayscale: ;--tw-hue-rotate: ;--tw-invert: ;--tw-saturate: ;--tw-sepia: ;--tw-drop-shadow: ;--tw-backdrop-blur: ;--tw-backdrop-brightness: ;--tw-backdrop-contrast: ;--tw-backdrop-grayscale: ;--tw-backdrop-hue-rotate: ;--tw-backdrop-invert: ;--tw-backdrop-opacity: ;--tw-backdrop-saturate: ;--tw-backdrop-sepia: ;--tw-contain-size: ;--tw-contain-layout: ;--tw-contain-paint: ;--tw-contain-style: }/*! tailwindcss v3.4.17 | MIT License | https://tailwindcss.com*/*,:after,:before{box-sizing:border-box;border:0 solid #e5e7eb}:after,:before{--tw-content:\"\"}:host,html{line-height:1.5;-webkit-text-size-adjust:100%;-moz-tab-size:4;-o-tab-size:4;tab-size:4;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent}body{margin:0;line-height:inherit}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,pre,samp{font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-feature-settings:normal;font-variation-settings:normal;font-size:1em}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative;vertical-align:baseline}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}button,input,optgroup,select,textarea{font-family:inherit;font-feature-settings:inherit;font-variation-settings:inherit;font-size:100%;font-weight:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;margin:0;padding:0}button,select{text-transform:none}button,input:where([type=button]),input:where([type=reset]),input:where([type=submit]){-webkit-appearance:button;background-color:transparent;background-image:none}:-moz-focusring{outline:auto}:-moz-ui-invalid{box-shadow:none}progress{vertical-align:baseline}::-webkit-inner-spin-button,::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}blockquote,dd,dl,figure,h1,h2,h3,h4,h5,h6,hr,p,pre{margin:0}fieldset{margin:0}fieldset,legend{padding:0}menu,ol,ul{list-style:none;margin:0;padding:0}dialog{padding:0}textarea{resize:vertical}input::-moz-placeholder,textarea::-moz-placeholder{opacity:1;color:#9ca3af}input::placeholder,textarea::placeholder{opacity:1;color:#9ca3af}[role=button],button{cursor:pointer}:disabled{cursor:default}audio,canvas,embed,iframe,img,object,svg,video{display:block;vertical-align:middle}img,video{max-width:100%;height:auto}[hidden]:where(:not([hidden=until-found])){display:none}.pointer-events-none{pointer-events:none}.absolute{position:absolute}.relative{position:relative}.-right-1{right:-.25rem}.-top-1{top:-.25rem}.bottom-3{bottom:.75rem}.left-1\\/2{left:50%}.top-0{top:0}.z-30{z-index:30}.-mt-5{margin-top:-1.25rem}.mt-1{margin-top:.25rem}.inline-block{display:inline-block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.h-0\\.5{height:.125rem}.h-1\\.5{height:.375rem}.h-24{height:6rem}.h-36{height:9rem}.h-4{height:1rem}.h-5{height:1.25rem}.h-7{height:1.75rem}.h-8{height:2rem}.h-\\[390px\\]{height:390px}.h-full{height:100%}.w-1\\.5{width:.375rem}.w-24{width:6rem}.w-28{width:7rem}.w-4{width:1rem}.w-5{width:1.25rem}.w-7{width:1.75rem}.w-8{width:2rem}.w-\\[72\\%\\]{width:72%}.w-full{width:100%}.max-w-\\[740px\\]{max-width:740px}.max-w-\\[780px\\]{max-width:780px}.max-w-\\[800px\\]{max-width:800px}.max-w-\\[960px\\]{max-width:960px}.flex-1{flex:1 1 0%}.shrink-0{flex-shrink:0}.-translate-x-1\\/2{--tw-translate-x:-50%}.-translate-x-1\\/2,.scale-\\[1\\.03\\]{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.scale-\\[1\\.03\\]{--tw-scale-x:1.03;--tw-scale-y:1.03}.transform{transform:translate(var(--tw-translate-x),var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))}.grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.justify-start{justify-content:flex-start}.justify-center{justify-content:center}.justify-between{justify-content:space-between}.gap-0{gap:0}.gap-1{gap:.25rem}.gap-1\\.5{gap:.375rem}.gap-2{gap:.5rem}.gap-3{gap:.75rem}.overflow-hidden,.truncate{overflow:hidden}.truncate{text-overflow:ellipsis;white-space:nowrap}.rounded-2xl{border-radius:1rem}.rounded-full{border-radius:9999px}.rounded-b-2xl{border-bottom-right-radius:1rem;border-bottom-left-radius:1rem}.rounded-b-lg{border-bottom-right-radius:.5rem;border-bottom-left-radius:.5rem}.rounded-t-3xl{border-top-left-radius:1.5rem;border-top-right-radius:1.5rem}.rounded-t-sm{border-top-left-radius:.125rem;border-top-right-radius:.125rem}.border{border-width:1px}.border-2{border-width:2px}.border-\\[6px\\]{border-width:6px}.border-b{border-bottom-width:1px}.border-emerald-200{--tw-border-opacity:1;border-color:rgb(167 243 208/var(--tw-border-opacity,1))}.border-emerald-500{--tw-border-opacity:1;border-color:rgb(16 185 129/var(--tw-border-opacity,1))}.border-slate-200{--tw-border-opacity:1;border-color:rgb(226 232 240/var(--tw-border-opacity,1))}.border-slate-800{--tw-border-opacity:1;border-color:rgb(30 41 59/var(--tw-border-opacity,1))}.bg-amber-400{--tw-bg-opacity:1;background-color:rgb(251 191 36/var(--tw-bg-opacity,1))}.bg-amber-600{--tw-bg-opacity:1;background-color:rgb(217 119 6/var(--tw-bg-opacity,1))}.bg-emerald-50\\/40{background-color:rgba(236,253,245,.4)}.bg-emerald-500{--tw-bg-opacity:1;background-color:rgb(16 185 129/var(--tw-bg-opacity,1))}.bg-emerald-600{--tw-bg-opacity:1;background-color:rgb(5 150 105/var(--tw-bg-opacity,1))}.bg-lime-500{--tw-bg-opacity:1;background-color:rgb(132 204 22/var(--tw-bg-opacity,1))}.bg-orange-200{--tw-bg-opacity:1;background-color:rgb(254 215 170/var(--tw-bg-opacity,1))}.bg-orange-500{--tw-bg-opacity:1;background-color:rgb(249 115 22/var(--tw-bg-opacity,1))}.bg-rose-500{--tw-bg-opacity:1;background-color:rgb(244 63 94/var(--tw-bg-opacity,1))}.bg-slate-300\\/60{background-color:rgba(203,213,225,.6)}.bg-slate-500{--tw-bg-opacity:1;background-color:rgb(100 116 139/var(--tw-bg-opacity,1))}.bg-slate-600{--tw-bg-opacity:1;background-color:rgb(71 85 105/var(--tw-bg-opacity,1))}.bg-slate-600\\/80{background-color:rgba(71,85,105,.8)}.bg-slate-800{--tw-bg-opacity:1;background-color:rgb(30 41 59/var(--tw-bg-opacity,1))}.bg-transparent{background-color:transparent}.bg-white{--tw-bg-opacity:1;background-color:rgb(255 255 255/var(--tw-bg-opacity,1))}.bg-gradient-to-b{background-image:linear-gradient(to bottom,var(--tw-gradient-stops))}.bg-gradient-to-r{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.from-emerald-200{--tw-gradient-from:#a7f3d0 var(--tw-gradient-from-position);--tw-gradient-to:rgba(167,243,208,0) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to)}.from-slate-300{--tw-gradient-from:#cbd5e1 var(--tw-gradient-from-position);--tw-gradient-to:rgba(203,213,225,0) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to)}.via-slate-400{--tw-gradient-to:rgba(148,163,184,0) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-from),#94a3b8 var(--tw-gradient-via-position),var(--tw-gradient-to)}.to-slate-500{--tw-gradient-to:#64748b var(--tw-gradient-to-position)}.to-teal-100{--tw-gradient-to:#ccfbf1 var(--tw-gradient-to-position)}.p-2{padding:.5rem}.p-2\\.5{padding:.625rem}.p-3{padding:.75rem}.p-4{padding:1rem}.px-1{padding-left:.25rem;padding-right:.25rem}.px-2{padding-left:.5rem;padding-right:.5rem}.px-3{padding-left:.75rem;padding-right:.75rem}.px-3\\.5{padding-left:.875rem;padding-right:.875rem}.px-4{padding-left:1rem;padding-right:1rem}.py-0\\.5{padding-top:.125rem;padding-bottom:.125rem}.py-1{padding-top:.25rem;padding-bottom:.25rem}.py-1\\.5{padding-top:.375rem;padding-bottom:.375rem}.py-2{padding-top:.5rem;padding-bottom:.5rem}.pt-1{padding-top:.25rem}.text-5xl{font-size:3rem;line-height:1}.text-\\[11px\\]{font-size:11px}.text-\\[9px\\]{font-size:9px}.text-sm{font-size:.875rem;line-height:1.25rem}.text-xs{font-size:.75rem;line-height:1rem}.font-black{font-weight:900}.font-bold{font-weight:700}.font-extrabold{font-weight:800}.font-semibold{font-weight:600}.text-emerald-700{--tw-text-opacity:1;color:rgb(4 120 87/var(--tw-text-opacity,1))}.text-emerald-800{--tw-text-opacity:1;color:rgb(6 95 70/var(--tw-text-opacity,1))}.text-slate-600{--tw-text-opacity:1;color:rgb(71 85 105/var(--tw-text-opacity,1))}.text-slate-800{--tw-text-opacity:1;color:rgb(30 41 59/var(--tw-text-opacity,1))}.text-slate-900{--tw-text-opacity:1;color:rgb(15 23 42/var(--tw-text-opacity,1))}.text-white{--tw-text-opacity:1;color:rgb(255 255 255/var(--tw-text-opacity,1))}.opacity-0{opacity:0}.shadow{--tw-shadow:0 1px 3px 0 rgba(0,0,0,.1),0 1px 2px -1px rgba(0,0,0,.1);--tw-shadow-colored:0 1px 3px 0 var(--tw-shadow-color),0 1px 2px -1px var(--tw-shadow-color)}.shadow,.shadow-2xl{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px rgba(0,0,0,.25);--tw-shadow-colored:0 25px 50px -12px var(--tw-shadow-color)}.shadow-lg{--tw-shadow:0 10px 15px -3px rgba(0,0,0,.1),0 4px 6px -4px rgba(0,0,0,.1);--tw-shadow-colored:0 10px 15px -3px var(--tw-shadow-color),0 4px 6px -4px var(--tw-shadow-color)}.shadow-lg,.shadow-sm{box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 2px 0 rgba(0,0,0,.05);--tw-shadow-colored:0 1px 2px 0 var(--tw-shadow-color)}.shadow-xl{--tw-shadow:0 20px 25px -5px rgba(0,0,0,.1),0 8px 10px -6px rgba(0,0,0,.1);--tw-shadow-colored:0 20px 25px -5px var(--tw-shadow-color),0 8px 10px -6px var(--tw-shadow-color);box-shadow:var(--tw-ring-offset-shadow,0 0 #0000),var(--tw-ring-shadow,0 0 #0000),var(--tw-shadow)}.ring-2{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow,0 0 #0000)}.ring-emerald-300{--tw-ring-opacity:1;--tw-ring-color:rgb(110 231 183/var(--tw-ring-opacity,1))}.drop-shadow-md{--tw-drop-shadow:drop-shadow(0 4px 3px rgba(0,0,0,.07)) drop-shadow(0 2px 2px rgba(0,0,0,.06))}.drop-shadow-md,.filter{filter:var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow)}.transition{transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,-webkit-backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter;transition-property:color,background-color,border-color,text-decoration-color,fill,stroke,opacity,box-shadow,transform,filter,backdrop-filter,-webkit-backdrop-filter;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.transition-all{transition-property:all;transition-timing-function:cubic-bezier(.4,0,.2,1);transition-duration:.15s}.duration-300{transition-duration:.3s}.ease-in-out{transition-timing-function:cubic-bezier(.4,0,.2,1)}@media (min-width:640px){.sm\\:-mt-7{margin-top:-1.75rem}.sm\\:flex{display:flex}.sm\\:h-\\[420px\\]{height:420px}.sm\\:p-3{padding:.75rem}.sm\\:p-4{padding:1rem}.sm\\:text-xs{font-size:.75rem;line-height:1rem}}</style>\n  <link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n  <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n  <link href=\"https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@700;800&display=swap\" rel=\"stylesheet\">\n  <style>\n    * { box-sizing: border-box; }\n    body {\n      font-family: 'Inter', sans-serif;\n      margin: 0;\n      min-height: 100vh;\n      background: transparent;\n      color: #0f172a;\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      overflow-x: hidden;\n    }\n\n    /* Palco principal 16:9 com fundo transparente */\n    .cinema-frame {\n      position: relative;\n      width: 100%;\n      max-width: 960px;\n      aspect-ratio: 16 / 9;\n      min-height: 360px;\n      background: transparent;\n      border-radius: 28px;\n      overflow: hidden;\n    }\n\n    /* Camadas de cena com transição suave */\n    .scene-layer {\n      position: absolute;\n      inset: 0;\n      opacity: 0;\n      transform: scale(0.98) translateY(8px);\n      pointer-events: none;\n      transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);\n      display: flex;\n      align-items: center;\n      justify-content: center;\n    }\n    .scene-layer.active {\n      opacity: 1;\n      transform: scale(1) translateY(0);\n      pointer-events: auto;\n      z-index: 10;\n    }\n\n    /* Piscar olhos */\n    .eyelid-blink {\n      transform-box: fill-box;\n      transform-origin: center top;\n      animation: blinkAnim 4.8s ease-in-out infinite;\n    }\n    @keyframes blinkAnim {\n      0%, 45%, 49%, 93%, 97%, 100% { transform: scaleY(0); }\n      47%, 95% { transform: scaleY(1); }\n    }\n\n    /* Flutuação suave dos balões */\n    .float-slow {\n      animation: floatSlow 4.2s ease-in-out infinite;\n    }\n    @keyframes floatSlow {\n      0%, 100% { transform: translateY(0px); }\n      50% { transform: translateY(-4px); }\n    }\n\n    /* Cartão de etapa com barra de progresso verde integrada e recorte letra-a-letra */\n    .step-pill {\n      position: relative;\n      overflow: hidden;\n      background: #f1f5f9;\n      color: #0f172a;\n      border: 1px solid #cbd5e1;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      transition: border-color 0.25s ease;\n    }\n    .step-pill .pill-fill {\n      position: absolute;\n      inset: 0;\n      background: #059669;\n      width: 0%;\n      z-index: 1;\n      overflow: hidden;\n      display: flex;\n      align-items: center;\n      justify-content: flex-start;\n      white-space: nowrap;\n      pointer-events: none;\n    }\n    .step-pill .pill-label-dark {\n      position: relative;\n      z-index: 0;\n      color: #0f172a;\n      white-space: nowrap;\n    }\n    .step-pill .pill-label-light {\n      position: relative;\n      z-index: 2;\n      color: #ffffff;\n      white-space: nowrap;\n      padding: 0.375rem 0.875rem;\n      pointer-events: none;\n    }\n    .step-pill.has-fill {\n      border-color: #10b981;\n    }\n    .step-pill.done {\n      border-color: #059669;\n    }\n  </style>\n<style id=\"pz-embed\">html,body{height:100%!important;min-height:0!important;margin:0!important;padding:0!important;background:transparent!important;overflow:hidden!important}body{display:block!important}header,footer,#controlBar{display:none!important}.cinema-frame{width:960px!important;max-width:none!important;height:540px!important;min-height:0!important;aspect-ratio:auto!important;border-radius:0!important}</style></head>\n<body class=\"p-2 sm:p-3 gap-0\">\n\n  @@EC@@ PALCO PRINCIPAL DA ANIMAÇÃO UNIFICADA -->\n  <main class=\"cinema-frame\" id=\"cinemaStage\">\n    @@EC@@ ============================================================\n         CENA 1: FAÇA LOGIN (fundo transparente, chão marcado)\n         ============================================================ -->\n    <section id=\"scene-0\" class=\"scene-layer active bg-transparent\">\n      <svg viewBox=\"0 0 900 506\" class=\"w-full h-full\" xmlns=\"http://www.w3.org/2000/svg\">\n        <defs>\n          <linearGradient id=\"s1Sweater\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#4fd1c5\" /><stop offset=\"100%\" stop-color=\"#1f7675\" /></linearGradient>\n          <radialGradient id=\"s1Skin\" cx=\"45%\" cy=\"38%\" r=\"65%\"><stop offset=\"0%\" stop-color=\"#fcd5bc\" /><stop offset=\"100%\" stop-color=\"#e09a74\" /></radialGradient>\n          <linearGradient id=\"s1Hair\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0%\" stop-color=\"#7b503e\" /><stop offset=\"100%\" stop-color=\"#3d241b\" /></linearGradient>\n          <filter id=\"bShadow\" x=\"-15%\" y=\"-15%\" width=\"130%\" height=\"140%\"><feDropShadow dx=\"0\" dy=\"10\" stdDeviation=\"12\" flood-color=\"#0f172a\" flood-opacity=\"0.12\" /></filter>\n        </defs>\n        @@EC@@ Cadeira -->\n        <path d=\"M210 250 C206 232 222 224 238 228 C258 232 268 256 272 290 L278 390 L226 390 Z\" fill=\"#5d708a\" />\n        @@EC@@ Mesa -->\n        <path d=\"M185 384 L380 356 L660 388 L430 426 Z\" fill=\"#f1f5f9\" />\n        <path d=\"M185 384 L430 426 L430 442 L185 400 Z\" fill=\"#cbd5e1\" />\n        <path d=\"M430 426 L660 388 L660 404 L430 442 Z\" fill=\"#94a3b8\" />\n\n        @@EC@@ Personagem sentado digitando (descido um pouco para aproximar da linha do tempo) -->\n        <g id=\"s1Char\" transform=\"translate(0, 18)\">\n          @@EC@@ Braço esquerdo atrás -->\n          <path d=\"M312 276 C336 286 350 320 364 358 L392 372 L378 386 L342 362 Z\" fill=\"#218380\" />\n          @@EC@@ Tronco -->\n          <path d=\"M248 282 C254 256 278 246 306 248 C334 250 348 266 352 294 L356 376 C356 382 324 390 296 390 C266 390 242 380 244 368 Z\" fill=\"url(#s1Sweater)\" />\n          @@EC@@ Pescoço conectado entre a cabeça e o suéter -->\n          <rect x=\"294\" y=\"218\" width=\"24\" height=\"38\" rx=\"9\" fill=\"#e5a27d\" />\n          @@EC@@ Cabeça -->\n          <g transform=\"translate(274, 152)\">\n            <circle cx=\"10\" cy=\"40\" r=\"10\" fill=\"#f0b18d\" />\n            <path d=\"M14 14 C16 -2 34 -10 52 -8 C68 -6 76 10 74 32 L70 54 C67 70 52 78 34 76 C18 74 10 60 12 40 Z\" fill=\"url(#s1Skin)\" />\n            @@EC@@ Cabelo encaixado bem rente à cabeça -->\n            <path d=\"M10 38 C4 20 8 -2 28 -11 C42 -17 56 -13 67 -7 C77 -10 85 -2 84 8 C83 14 75 18 65 16 C52 13 40 10 28 11 C17 12 13 21 12 34 Z\" fill=\"url(#s1Hair)\" />\n            @@EC@@ Óculos e olhos -->\n            <circle cx=\"38\" cy=\"36\" r=\"11\" stroke=\"#2d3748\" stroke-width=\"2.6\" fill=\"#fff\" fill-opacity=\"0.08\" />\n            <circle cx=\"62\" cy=\"36\" r=\"10\" stroke=\"#2d3748\" stroke-width=\"2.6\" fill=\"#fff\" fill-opacity=\"0.08\" />\n            <path d=\"M12 31 L27 35 M49 35 L52 35\" stroke=\"#2d3748\" stroke-width=\"2.2\" />\n            <ellipse cx=\"39\" cy=\"36\" rx=\"3\" ry=\"4\" fill=\"#1e293b\" />\n            <ellipse cx=\"62\" cy=\"36\" rx=\"2.8\" ry=\"3.8\" fill=\"#1e293b\" />\n            <rect class=\"eyelid-blink\" x=\"34\" y=\"30\" width=\"10\" height=\"12\" fill=\"#f0b18d\" />\n            <rect class=\"eyelid-blink\" x=\"57\" y=\"30\" width=\"10\" height=\"12\" fill=\"#f0b18d\" />\n            <path d=\"M36 56 C42 61 51 61 56 56\" stroke=\"#9b5842\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\" />\n          </g>\n          @@EC@@ Braço direito apoiado -->\n          <path d=\"M250 288 C236 312 232 346 244 374 L334 388 L334 364 L268 358 Z\" fill=\"#2fb3a6\" />\n          <circle cx=\"342\" cy=\"375\" r=\"10\" fill=\"url(#s1Skin)\" />\n        </g>\n\n        @@EC@@ Notebook -->\n        <g transform=\"translate(0, 18)\">\n          <path d=\"M342 384 L424 370 L534 386 L422 404 Z\" fill=\"#cbd5e1\" />\n          <path d=\"M430 304 C431 298 436 294 442 293 L548 278 C554 277 558 281 557 287 L542 372 C541 378 536 382 530 383 L420 398 Z\" fill=\"#b8c4d1\" stroke=\"#94a3b8\" stroke-width=\"1\" />\n          <circle cx=\"494\" cy=\"338\" r=\"9\" fill=\"#f8fafc\" opacity=\"0.85\" />\n        </g>\n\n        @@EC@@ Balão de LOGIN (maior e mais próximo da cena) -->\n        <g class=\"float-slow\" filter=\"url(#bShadow)\" transform=\"translate(0, 18)\">\n          <rect x=\"436\" y=\"70\" width=\"302\" height=\"224\" rx=\"26\" fill=\"#ffffff\" stroke=\"#10b981\" stroke-width=\"2.2\" />\n          <path d=\"M518 293 L504 322 L548 293 Z\" fill=\"#ffffff\" />\n          <text x=\"587\" y=\"108\" text-anchor=\"middle\" font-size=\"18\" font-weight=\"800\" letter-spacing=\"1.6\" fill=\"#0f172a\">LOGIN\n\n          @@EC@@ Campo Email -->\n          <rect id=\"s1EmailBox\" x=\"466\" y=\"126\" width=\"242\" height=\"42\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#14b8a6\" stroke-width=\"2\" />\n          <text id=\"s1EmailText\" x=\"484\" y=\"152\" font-size=\"14\" font-weight=\"600\" fill=\"#0f172a\">\n\n          @@EC@@ Campo Senha -->\n          <rect id=\"s1PassBox\" x=\"466\" y=\"178\" width=\"242\" height=\"42\" rx=\"12\" fill=\"#f8fafc\" stroke=\"#94a3b8\" stroke-width=\"1.6\" />\n          <text id=\"s1PassText\" x=\"484\" y=\"205\" font-size=\"17\" font-weight=\"800\" letter-spacing=\"2.5\" fill=\"#1e293b\">\n\n          @@EC@@ Botão ENTRAR -->\n          <rect id=\"s1Btn\" x=\"466\" y=\"232\" width=\"242\" height=\"42\" rx=\"13\" fill=\"#059669\" />\n          <text id=\"s1BtnText\" x=\"587\" y=\"258\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" letter-spacing=\"1.2\" fill=\"#ffffff\">ENTRAR\n\n          @@EC@@ Selo Check Verde (conclusão) -->\n          <g id=\"s1OkBadge\" opacity=\"0\" transform=\"translate(724, 80) scale(0.5)\">\n            <circle cx=\"0\" cy=\"0\" r=\"18\" fill=\"#10b981\" stroke=\"#fff\" stroke-width=\"3\" />\n            <path d=\"M-7 1 L-2 6 L8 -5\" stroke=\"#fff\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" />\n          </g>\n        </g>\n      </svg>\n    </section>\n\n    @@EC@@ ============================================================\n         CENA 2: ESCOLHENDO O PRODUTO (Notebook mais alto)\n         ============================================================ -->\n    <section id=\"scene-1\" class=\"scene-layer bg-transparent p-3 sm:p-4\">\n      <div class=\"w-full max-w-[780px] flex flex-col items-center\">\n        @@EC@@ Tampa / Tela do Notebook mais alta -->\n        <div class=\"w-full max-w-[740px] h-[390px] sm:h-[420px] bg-white rounded-t-3xl rounded-b-lg shadow-2xl border-[6px] border-slate-800 overflow-hidden flex flex-col relative\">\n          @@EC@@ Câmera discreta -->\n          <div class=\"bg-slate-800 h-4 flex items-center justify-center shrink-0\">\n            <span class=\"w-1.5 h-1.5 rounded-full bg-slate-500\"></span>\n          </div>\n          @@EC@@ Barra do App -->\n          <div class=\"bg-gradient-to-r from-emerald-200 to-teal-100 px-4 py-2 flex items-center justify-between border-b border-emerald-200\">\n            <div class=\"flex items-center gap-2\">\n              <div class=\"w-7 h-7 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-black shadow\">P</div>\n              <span class=\"font-extrabold text-emerald-800 text-sm\">Pague Zero</span>\n            </div>\n            <div class=\"hidden sm:flex items-center gap-1 bg-white px-2 py-1 rounded-full text-[11px] font-bold shadow-sm border border-emerald-200\">\n              <span class=\"px-3 py-0.5 rounded-full bg-amber-400 text-slate-900\">Mercados</span>\n              <span class=\"px-3 py-0.5 text-slate-600\">Drogarias</span>\n            </div>\n            <div class=\"flex items-center gap-2\">\n              <div id=\"s2CartIcon\" class=\"relative w-8 h-8 rounded-full bg-white border border-emerald-200 flex items-center justify-center text-emerald-700 shadow-sm\">\n                <svg class=\"w-4 h-4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" viewBox=\"0 0 24 24\"><path stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.3 2.3c-.6.6-.2 1.7.7 1.7H17m0 0a2 2 0 100 4 2 2 0 000-4z\" /></svg>\n                <span id=\"s2CartBadge\" class=\"absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center\">0</span>\n              </div>\n            </div>\n          </div>\n\n          @@EC@@ Grade de produtos ilustrados -->\n          <div class=\"flex-1 p-4 bg-emerald-50/40 grid grid-cols-3 gap-3 items-center relative\">\n            @@EC@@ Card 1 -->\n            <div class=\"bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm\">\n              <div class=\"h-36 bg-lime-500 flex items-center justify-center text-5xl\">🥬</div>\n              <div class=\"p-2.5\">\n                <p class=\"text-[11px] font-bold text-slate-800 truncate\">Alface Crespa</p>\n                <span class=\"inline-block mt-1 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-bold\">Vence amanhã</span>\n              </div>\n            </div>\n\n            @@EC@@ Card 2 (ALVO: Mistura para Bolo Chocolate) -->\n            <div id=\"s2TargetCard\" class=\"bg-white rounded-2xl border-2 border-slate-200 overflow-hidden shadow-sm transition-all duration-300 relative\">\n              <div class=\"h-36 bg-orange-200 flex items-center justify-center\">\n                <svg viewBox=\"0 0 120 90\" class=\"w-28 h-24\">\n                  <rect x=\"30\" y=\"10\" width=\"60\" height=\"72\" rx=\"8\" fill=\"#7f1d1d\" />\n                  <rect x=\"35\" y=\"15\" width=\"50\" height=\"62\" rx=\"5\" fill=\"#b91c1c\" />\n                  <rect x=\"40\" y=\"22\" width=\"40\" height=\"20\" rx=\"4\" fill=\"#fef3c7\" />\n                  <text x=\"60\" y=\"36\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"800\" fill=\"#7f1d1d\">BOLO\n                  <circle cx=\"60\" cy=\"58\" r=\"8\" fill=\"#ef4444\" />\n                </svg>\n              </div>\n              <div class=\"p-2.5\">\n                <p class=\"text-[11px] font-bold text-slate-900 truncate\">Mistura p/ Bolo</p>\n                <div class=\"flex items-center justify-between mt-1\">\n                  <span class=\"px-2 py-0.5 rounded-full bg-orange-500 text-white text-[9px] font-bold\">8 dias</span>\n                  <span id=\"s2AddBtn\" class=\"w-5 h-5 rounded-full bg-emerald-500 text-white text-xs font-bold flex items-center justify-center\">+</span>\n                </div>\n              </div>\n            </div>\n\n            @@EC@@ Card 3 -->\n            <div class=\"bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm\">\n              <div class=\"h-36 bg-amber-600 flex items-center justify-center text-5xl\">🥔</div>\n              <div class=\"p-2.5\">\n                <p class=\"text-[11px] font-bold text-slate-800 truncate\">Batata Inglesa</p>\n                <span class=\"inline-block mt-1 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[9px] font-bold\">3 dias</span>\n              </div>\n            </div>\n\n            @@EC@@ Toast de adição -->\n            <div id=\"s2Toast\" class=\"absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-lg opacity-0 transition-all duration-300\">\n              ✓ Produto adicionado ao carrinho!\n            </div>\n\n            @@EC@@ Cursor simulado -->\n            <svg id=\"s2Cursor\" viewBox=\"0 0 28 28\" class=\"w-7 h-7 absolute pointer-events-none drop-shadow-md z-30\" style=\"left: 20%; top: 75%; transition: all 0.7s cubic-bezier(0.22,1,0.36,1);\">\n              <path d=\"M4 2 L24 14 L15 16 L18 24 L14 26 L11 18 L4 22 Z\" fill=\"#0f172a\" stroke=\"#fff\" stroke-width=\"2\" stroke-linejoin=\"round\" />\n            </svg>\n          </div>\n        </div>\n        @@EC@@ Base e Borda do Teclado do Notebook -->\n        <div class=\"w-full max-w-[800px] h-5 bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 rounded-b-2xl rounded-t-sm shadow-xl flex flex-col items-center justify-start pt-1 relative\">\n          @@EC@@ Faixa representando as teclas -->\n          <div class=\"w-[72%] h-1.5 bg-slate-600/80 rounded-full flex items-center justify-center gap-1 px-2\">\n            <span class=\"h-0.5 flex-1 bg-slate-300/60 rounded-full\"></span>\n            <span class=\"h-0.5 flex-1 bg-slate-300/60 rounded-full\"></span>\n            <span class=\"h-0.5 flex-1 bg-slate-300/60 rounded-full\"></span>\n            <span class=\"h-0.5 flex-1 bg-slate-300/60 rounded-full\"></span>\n            <span class=\"h-0.5 flex-1 bg-slate-300/60 rounded-full\"></span>\n          </div>\n          @@EC@@ Recorte central (touchpad / abertura) -->\n          <div class=\"w-24 h-1.5 bg-slate-600 rounded-b-lg absolute top-0 left-1/2 -translate-x-1/2\"></div>\n        </div>\n      </div>\n    </section>\n\n    @@EC@@ ============================================================\n         CENA 3: PRATELEIRA APOIADA NO CHÃO + CAIXA MAIS ALTO + PZAB-4829\n         ============================================================ -->\n    <section id=\"scene-2\" class=\"scene-layer bg-transparent\">\n      <svg viewBox=\"0 0 900 506\" class=\"w-full h-full\" xmlns=\"http://www.w3.org/2000/svg\">\n        @@EC@@ Meia-parede e extensão arredondada do chão (amarelo de destaque) -->\n        <path d=\"M40 310 Q40 286 64 286 L836 286 Q860 286 860 310 L860 444 Q860 470 834 470 L66 470 Q40 470 40 444 Z\" fill=\"#fde68a\" fill-opacity=\"0.88\" stroke=\"#f59e0b\" stroke-width=\"2\" />\n        <ellipse cx=\"450\" cy=\"466\" rx=\"400\" ry=\"12\" fill=\"#475569\" opacity=\"0.24\" />\n\n        @@EC@@ Prateleiras bem cheias e apoiadas diretamente no chão (base em y=458) -->\n        <g opacity=\"0.98\">\n          @@EC@@ Prateleira Esquerda (pés encostados no chão y=458, sem pontas acima do nível 1) -->\n          <rect x=\"58\" y=\"156\" width=\"10\" height=\"302\" rx=\"4\" fill=\"#475569\" />\n          <rect x=\"276\" y=\"156\" width=\"10\" height=\"302\" rx=\"4\" fill=\"#475569\" />\n          <rect x=\"48\" y=\"454\" width=\"248\" height=\"10\" rx=\"5\" fill=\"#334155\" />\n          @@EC@@ Nível 1 -->\n          <rect x=\"58\" y=\"156\" width=\"228\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"72\" y=\"120\" width=\"24\" height=\"36\" rx=\"4\" fill=\"#facc15\" />\n          <rect x=\"102\" y=\"114\" width=\"24\" height=\"42\" rx=\"4\" fill=\"#10b981\" />\n          <rect x=\"132\" y=\"124\" width=\"26\" height=\"32\" rx=\"4\" fill=\"#3b82f6\" />\n          <rect x=\"164\" y=\"116\" width=\"24\" height=\"40\" rx=\"4\" fill=\"#fb7185\" />\n          <rect x=\"194\" y=\"122\" width=\"26\" height=\"34\" rx=\"4\" fill=\"#a78bfa\" />\n          <rect x=\"226\" y=\"118\" width=\"22\" height=\"38\" rx=\"4\" fill=\"#f97316\" />\n          <rect x=\"252\" y=\"126\" width=\"20\" height=\"30\" rx=\"4\" fill=\"#0ea5e9\" />\n          @@EC@@ Nível 2 (onde o pacote de bolo fica apoiado em y=226) -->\n          <rect x=\"58\" y=\"226\" width=\"228\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"72\" y=\"190\" width=\"24\" height=\"36\" rx=\"4\" fill=\"#fb923c\" />\n          <rect x=\"102\" y=\"186\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#22c55e\" />\n          <rect x=\"192\" y=\"188\" width=\"26\" height=\"38\" rx=\"4\" fill=\"#f43f5e\" />\n          <rect x=\"224\" y=\"192\" width=\"24\" height=\"34\" rx=\"4\" fill=\"#eab308\" />\n          <rect x=\"252\" y=\"186\" width=\"20\" height=\"40\" rx=\"4\" fill=\"#8b5cf6\" />\n          @@EC@@ Nível 3 -->\n          <rect x=\"58\" y=\"298\" width=\"228\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"72\" y=\"262\" width=\"26\" height=\"36\" rx=\"4\" fill=\"#0ea5e9\" />\n          <rect x=\"104\" y=\"256\" width=\"28\" height=\"42\" rx=\"4\" fill=\"#f59e0b\" />\n          <rect x=\"138\" y=\"264\" width=\"26\" height=\"34\" rx=\"4\" fill=\"#ec4899\" />\n          <rect x=\"170\" y=\"258\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#22c55e\" />\n          <rect x=\"202\" y=\"262\" width=\"28\" height=\"36\" rx=\"4\" fill=\"#3b82f6\" />\n          <rect x=\"236\" y=\"256\" width=\"32\" height=\"42\" rx=\"4\" fill=\"#fb7185\" />\n          @@EC@@ Nível 4 (extra para não ficar vazia) -->\n          <rect x=\"58\" y=\"378\" width=\"228\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"74\" y=\"340\" width=\"26\" height=\"38\" rx=\"4\" fill=\"#a855f7\" />\n          <rect x=\"106\" y=\"334\" width=\"30\" height=\"44\" rx=\"4\" fill=\"#10b981\" />\n          <rect x=\"142\" y=\"344\" width=\"28\" height=\"34\" rx=\"4\" fill=\"#f97316\" />\n          <rect x=\"176\" y=\"338\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#0ea5e9\" />\n          <rect x=\"208\" y=\"342\" width=\"30\" height=\"36\" rx=\"4\" fill=\"#facc15\" />\n          <rect x=\"242\" y=\"336\" width=\"28\" height=\"42\" rx=\"4\" fill=\"#ec4899\" />\n\n          @@EC@@ Prateleira Central (atrás do caixa, dando continuidade entre esquerda e direita) -->\n          <rect x=\"296\" y=\"156\" width=\"10\" height=\"302\" rx=\"4\" fill=\"#475569\" />\n          <rect x=\"578\" y=\"156\" width=\"10\" height=\"302\" rx=\"4\" fill=\"#475569\" />\n          <rect x=\"286\" y=\"454\" width=\"310\" height=\"10\" rx=\"5\" fill=\"#334155\" />\n          @@EC@@ Nível 1 -->\n          <rect x=\"296\" y=\"156\" width=\"292\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"312\" y=\"122\" width=\"26\" height=\"34\" rx=\"4\" fill=\"#3b82f6\" />\n          <rect x=\"344\" y=\"114\" width=\"28\" height=\"42\" rx=\"4\" fill=\"#f43f5e\" />\n          <rect x=\"378\" y=\"120\" width=\"26\" height=\"36\" rx=\"4\" fill=\"#22c55e\" />\n          <rect x=\"410\" y=\"116\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#f97316\" />\n          <rect x=\"444\" y=\"124\" width=\"26\" height=\"32\" rx=\"4\" fill=\"#a855f7\" />\n          <rect x=\"476\" y=\"114\" width=\"28\" height=\"42\" rx=\"4\" fill=\"#0ea5e9\" />\n          <rect x=\"510\" y=\"120\" width=\"28\" height=\"36\" rx=\"4\" fill=\"#eab308\" />\n          <rect x=\"544\" y=\"118\" width=\"26\" height=\"38\" rx=\"4\" fill=\"#10b981\" />\n          @@EC@@ Nível 2 -->\n          <rect x=\"296\" y=\"226\" width=\"292\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"314\" y=\"188\" width=\"28\" height=\"38\" rx=\"4\" fill=\"#f59e0b\" />\n          <rect x=\"348\" y=\"192\" width=\"26\" height=\"34\" rx=\"4\" fill=\"#8b5cf6\" />\n          <rect x=\"380\" y=\"186\" width=\"28\" height=\"40\" rx=\"4\" fill=\"#10b981\" />\n          <rect x=\"414\" y=\"190\" width=\"28\" height=\"36\" rx=\"4\" fill=\"#ec4899\" />\n          <rect x=\"448\" y=\"186\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#0ea5e9\" />\n          <rect x=\"480\" y=\"192\" width=\"28\" height=\"34\" rx=\"4\" fill=\"#f97316\" />\n          <rect x=\"514\" y=\"188\" width=\"26\" height=\"38\" rx=\"4\" fill=\"#22c55e\" />\n          <rect x=\"546\" y=\"190\" width=\"24\" height=\"36\" rx=\"4\" fill=\"#3b82f6\" />\n          @@EC@@ Nível 3 -->\n          <rect x=\"296\" y=\"298\" width=\"292\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"314\" y=\"260\" width=\"28\" height=\"38\" rx=\"4\" fill=\"#ec4899\" />\n          <rect x=\"348\" y=\"256\" width=\"26\" height=\"42\" rx=\"4\" fill=\"#0ea5e9\" />\n          <rect x=\"380\" y=\"262\" width=\"28\" height=\"36\" rx=\"4\" fill=\"#facc15\" />\n          <rect x=\"414\" y=\"258\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#22c55e\" />\n          <rect x=\"446\" y=\"262\" width=\"28\" height=\"36\" rx=\"4\" fill=\"#f43f5e\" />\n          <rect x=\"480\" y=\"256\" width=\"26\" height=\"42\" rx=\"4\" fill=\"#a855f7\" />\n          <rect x=\"512\" y=\"260\" width=\"28\" height=\"38\" rx=\"4\" fill=\"#fb923c\" />\n          <rect x=\"546\" y=\"258\" width=\"24\" height=\"40\" rx=\"4\" fill=\"#3b82f6\" />\n\n          @@EC@@ Prateleira Direita (pés encostados no chão y=458) -->\n          <rect x=\"596\" y=\"156\" width=\"10\" height=\"302\" rx=\"4\" fill=\"#475569\" />\n          <rect x=\"820\" y=\"156\" width=\"10\" height=\"302\" rx=\"4\" fill=\"#475569\" />\n          <rect x=\"586\" y=\"454\" width=\"254\" height=\"10\" rx=\"5\" fill=\"#334155\" />\n          @@EC@@ Nível 1 -->\n          <rect x=\"596\" y=\"156\" width=\"234\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"610\" y=\"120\" width=\"24\" height=\"36\" rx=\"4\" fill=\"#fb923c\" />\n          <rect x=\"640\" y=\"114\" width=\"26\" height=\"42\" rx=\"4\" fill=\"#22c55e\" />\n          <rect x=\"672\" y=\"122\" width=\"26\" height=\"34\" rx=\"4\" fill=\"#3b82f6\" />\n          <rect x=\"704\" y=\"116\" width=\"24\" height=\"40\" rx=\"4\" fill=\"#facc15\" />\n          <rect x=\"734\" y=\"124\" width=\"26\" height=\"32\" rx=\"4\" fill=\"#ec4899\" />\n          <rect x=\"766\" y=\"118\" width=\"24\" height=\"38\" rx=\"4\" fill=\"#10b981\" />\n          <rect x=\"794\" y=\"122\" width=\"22\" height=\"34\" rx=\"4\" fill=\"#8b5cf6\" />\n          @@EC@@ Nível 2 -->\n          <rect x=\"596\" y=\"226\" width=\"234\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"612\" y=\"190\" width=\"24\" height=\"36\" rx=\"4\" fill=\"#8b5cf6\" />\n          <rect x=\"642\" y=\"186\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#0ea5e9\" />\n          <rect x=\"674\" y=\"192\" width=\"26\" height=\"34\" rx=\"4\" fill=\"#facc15\" />\n          <rect x=\"736\" y=\"188\" width=\"26\" height=\"38\" rx=\"4\" fill=\"#f43f5e\" />\n          <rect x=\"768\" y=\"192\" width=\"24\" height=\"34\" rx=\"4\" fill=\"#10b981\" />\n          <rect x=\"796\" y=\"186\" width=\"22\" height=\"40\" rx=\"4\" fill=\"#fb923c\" />\n          @@EC@@ Nível 3 -->\n          <rect x=\"596\" y=\"298\" width=\"234\" height=\"8\" rx=\"4\" fill=\"#64748b\" />\n          <rect x=\"612\" y=\"262\" width=\"28\" height=\"36\" rx=\"4\" fill=\"#f97316\" />\n          <rect x=\"646\" y=\"256\" width=\"26\" height=\"42\" rx=\"4\" fill=\"#22c55e\" />\n          <rect x=\"678\" y=\"264\" width=\"28\" height=\"34\" rx=\"4\" fill=\"#3b82f6\" />\n          <rect x=\"712\" y=\"258\" width=\"26\" height=\"40\" rx=\"4\" fill=\"#eab308\" />\n          <rect x=\"744\" y=\"262\" width=\"28\" height=\"36\" rx=\"4\" fill=\"#a855f7\" />\n          <rect x=\"778\" y=\"256\" width=\"36\" height=\"42\" rx=\"4\" fill=\"#f43f5e\" />\n        </g>\n\n        @@EC@@ Atendente (subido levemente para acompanhar o caixa mais alto) -->\n        <g transform=\"translate(0, -10)\">\n          <path d=\"M674 282 C678 250 698 238 725 238 C752 238 772 250 776 282 L782 352 L668 352 Z\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" />\n          <path d=\"M694 260 L756 260 L766 352 L684 352 Z\" fill=\"#047857\" />\n          @@EC@@ Braço esquerdo do atendente que pega o produto no final da esteira -->\n          <g id=\"s4CashierArm\" transform=\"translate(682, 272) rotate(12)\">\n            <rect x=\"-86\" y=\"-10\" width=\"90\" height=\"20\" rx=\"10\" fill=\"#f8fafc\" stroke=\"#cbd5e1\" stroke-width=\"1.2\" />\n            <circle cx=\"-88\" cy=\"0\" r=\"10\" fill=\"#f6c7a8\" stroke=\"#d99773\" stroke-width=\"1\" />\n          </g>\n          <g id=\"s4CashierHead\">\n            <rect x=\"713\" y=\"214\" width=\"24\" height=\"28\" rx=\"9\" fill=\"#d99773\" />\n            <path d=\"M692 160 C692 140 706 130 725 130 C744 130 758 140 758 160 L756 196 C754 214 742 224 725 224 C708 224 696 214 694 196 Z\" fill=\"#f6c7a8\" />\n            <path d=\"M688 162 C690 138 706 126 725 126 C744 126 760 138 762 162 Z\" fill=\"#059669\" />\n            <ellipse cx=\"712\" cy=\"182\" rx=\"3.2\" ry=\"4\" fill=\"#1e293b\" />\n            <ellipse cx=\"738\" cy=\"182\" rx=\"3.2\" ry=\"4\" fill=\"#1e293b\" />\n            <path d=\"M710 202 C716 208 728 208 734 202\" stroke=\"#8c4e38\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\" />\n          </g>\n        </g>\n\n        @@EC@@ Balcão do caixa + Esteira (azul suavizado, superfície em y=326) -->\n        <g id=\"s4Counter\">\n          <rect x=\"296\" y=\"338\" width=\"528\" height=\"128\" rx=\"18\" fill=\"#3b82f6\" stroke=\"#2563eb\" stroke-width=\"1.6\" />\n          <rect x=\"296\" y=\"384\" width=\"528\" height=\"18\" fill=\"#2563eb\" />\n          <path d=\"M286 336 C286 330 291 326 298 326 L822 326 C829 326 834 330 834 336 L834 342 L286 342 Z\" fill=\"#60a5fa\" stroke=\"#3b82f6\" stroke-width=\"1.2\" />\n          <rect x=\"304\" y=\"326\" width=\"276\" height=\"10\" rx=\"4\" fill=\"#0f172a\" />\n          <line id=\"s4BeltLines\" x1=\"314\" y1=\"331\" x2=\"570\" y2=\"331\" stroke=\"#64748b\" stroke-width=\"2.2\" stroke-dasharray=\"12 16\" stroke-linecap=\"round\" stroke-dashoffset=\"0\" />\n          @@EC@@ Monitor do caixa -->\n          <rect x=\"642\" y=\"276\" width=\"84\" height=\"38\" rx=\"6\" fill=\"#1e293b\" />\n          <rect x=\"648\" y=\"282\" width=\"72\" height=\"26\" rx=\"4\" fill=\"#0f172a\" />\n          <rect x=\"676\" y=\"314\" width=\"16\" height=\"12\" fill=\"#475569\" />\n        </g>\n\n        @@EC@@ Cliente: mão de TRÁS pega o produto na prateleira e coloca na esteira; mão da FRENTE já começa segurando o celular -->\n        <g id=\"s4CustomerWalk\" transform=\"translate(-32, 0)\">\n          <g transform=\"translate(0, 4)\">\n            <rect x=\"190\" y=\"348\" width=\"26\" height=\"106\" rx=\"10\" fill=\"#334155\" />\n            <rect x=\"220\" y=\"348\" width=\"26\" height=\"106\" rx=\"10\" fill=\"#1e293b\" />\n            @@EC@@ Braço de TRÁS (começa recolhido; só estende para pegar o bolo, levantar e levar à esteira) -->\n            <g id=\"s4ReachArm\" transform=\"translate(244, 248) rotate(68)\">\n              <rect x=\"-10\" y=\"-11\" width=\"90\" height=\"22\" rx=\"11\" fill=\"#218380\" />\n              <circle cx=\"82\" cy=\"0\" r=\"10.5\" fill=\"url(#s1Skin)\" stroke=\"#d58e68\" stroke-width=\"0.9\" />\n            </g>\n            <path d=\"M180 256 C184 232 198 224 220 224 C242 224 256 234 258 258 L254 352 C254 356 182 356 182 352 Z\" fill=\"url(#s1Sweater)\" />\n            <rect x=\"209\" y=\"206\" width=\"24\" height=\"26\" rx=\"9\" fill=\"#e5a27d\" />\n            @@EC@@ Cabeça -->\n            <g>\n              <circle cx=\"192\" cy=\"186\" r=\"10\" fill=\"#f0b18d\" />\n              <path d=\"M200 154 C202 138 219 130 237 132 C255 134 264 148 262 170 L258 198 C255 216 239 225 221 223 C203 221 194 207 196 184 Z\" fill=\"url(#s1Skin)\" />\n              <path d=\"M196 178 C190 160 194 138 212 131 C226 126 240 129 252 134 C262 128 272 133 274 142 C275 148 268 154 258 154 C247 154 236 150 226 151 C214 152 206 160 202 172 Z\" fill=\"url(#s1Hair)\" />\n              <circle cx=\"222\" cy=\"186\" r=\"11\" stroke=\"#2d3748\" stroke-width=\"2.6\" fill=\"none\" />\n              <circle cx=\"247\" cy=\"186\" r=\"10\" stroke=\"#2d3748\" stroke-width=\"2.6\" fill=\"none\" />\n              <path d=\"M194 180 L210 184 M233 185 L237 185\" stroke=\"#2d3748\" stroke-width=\"2.4\" />\n              <ellipse cx=\"222\" cy=\"186\" rx=\"3.2\" ry=\"4\" fill=\"#1e293b\" />\n              <ellipse cx=\"246\" cy=\"186\" rx=\"3\" ry=\"3.8\" fill=\"#1e293b\" />\n              <path d=\"M221 206 C226 211 234 211 239 207\" stroke=\"#9b5842\" stroke-width=\"2.1\" stroke-linecap=\"round\" fill=\"none\" />\n            </g>\n            @@EC@@ Braço da FRENTE (visível desde o começo): já segura o celular e depois estende para mostrar o código -->\n            <g id=\"s4PhoneArm\" transform=\"translate(212, 248) rotate(55)\" opacity=\"1\">\n              <rect x=\"-8\" y=\"-10\" width=\"90\" height=\"22\" rx=\"11\" fill=\"#2fb3a6\" />\n              <circle cx=\"88\" cy=\"1\" r=\"10\" fill=\"url(#s1Skin)\" />\n              <rect x=\"86\" y=\"-44\" width=\"32\" height=\"52\" rx=\"6\" fill=\"#1e293b\" />\n              <rect x=\"89\" y=\"-39\" width=\"26\" height=\"42\" rx=\"3\" fill=\"#d1fae5\" />\n            </g>\n          </g>\n        </g>\n\n        @@EC@@ Única caixa de bolo: começa apoiada exatamente sobre a prateleira nível 2 (base em y=226 -> y=164) -->\n        <g id=\"s4BoloBox\" transform=\"translate(136, 164)\">\n          <rect x=\"0\" y=\"0\" width=\"48\" height=\"62\" rx=\"6\" fill=\"#7f1d1d\" stroke=\"#450a0a\" stroke-width=\"1.4\" />\n          <rect x=\"4\" y=\"4\" width=\"40\" height=\"54\" rx=\"4\" fill=\"#991b1b\" />\n          <rect x=\"6\" y=\"8\" width=\"36\" height=\"18\" rx=\"3\" fill=\"#fef3c7\" />\n          <text x=\"24\" y=\"20.5\" text-anchor=\"middle\" font-size=\"6.8\" font-weight=\"800\" fill=\"#7f1d1d\">BOLO\n          <circle cx=\"24\" cy=\"40\" r=\"4.5\" fill=\"#ef4444\" />\n        </g>\n\n        @@EC@@ Balão do Código (maior, 4 letras - 4 números, sem QR Code) -->\n        <g id=\"s4CodeBubble\" class=\"float-slow\" filter=\"url(#bShadow)\" opacity=\"0\">\n          <rect x=\"292\" y=\"34\" width=\"298\" height=\"148\" rx=\"24\" fill=\"#ffffff\" stroke=\"#10b981\" stroke-width=\"2\" />\n          <path d=\"M352 181 L342 208 L378 181 Z\" fill=\"#ffffff\" />\n          <text x=\"441\" y=\"68\" text-anchor=\"middle\" font-size=\"13.5\" font-weight=\"800\" letter-spacing=\"1.4\" fill=\"#0f172a\">CÓDIGO DO CARRINHO\n          <rect id=\"s4CodeRect\" x=\"320\" y=\"82\" width=\"242\" height=\"48\" rx=\"13\" fill=\"#f0fdfa\" stroke=\"#14b8a6\" stroke-width=\"2\" />\n          <text x=\"441\" y=\"114\" text-anchor=\"middle\" font-family=\"'JetBrains Mono', monospace\" font-size=\"25\" font-weight=\"800\" letter-spacing=\"1.8\" fill=\"#059669\">PZAB-4829\n          <rect id=\"s4StatusBg\" x=\"366\" y=\"142\" width=\"150\" height=\"24\" rx=\"12\" fill=\"#fef3c7\" />\n          <text id=\"s4StatusText\" x=\"441\" y=\"157.5\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"700\" fill=\"#b45309\">Pegando na prateleira...\n          <g id=\"s4OkSeal\" opacity=\"0\" transform=\"translate(578, 44) scale(0.4)\">\n            <circle cx=\"0\" cy=\"0\" r=\"16\" fill=\"#10b981\" stroke=\"#fff\" stroke-width=\"2.5\" />\n            <path d=\"M-6.5 0.5 L-1.5 5.5 L7 -4.5\" stroke=\"#fff\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" />\n          </g>\n        </g>\n      </svg>\n    </section>\n\n    @@EC@@ ============================================================\n         CENA 4: SAINDO DO MERCADO E AVALIANDO (Cores mais vivas)\n         ============================================================ -->\n    <section id=\"scene-3\" class=\"scene-layer bg-transparent\">\n      <svg viewBox=\"0 0 900 506\" class=\"w-full h-full\" xmlns=\"http://www.w3.org/2000/svg\">\n        @@EC@@ Calçada mais marcada (sem contorno externo em volta da tela) -->\n        <path d=\"M30 416 L870 416 L870 434 C870 451.67 855.67 466 838 466 L62 466 C44.33 466 30 451.67 30 434 Z\" fill=\"#cbd5e1\" opacity=\"0.9\" />\n        <line x1=\"30\" y1=\"416\" x2=\"870\" y2=\"416\" stroke=\"#64748b\" stroke-width=\"2.5\" />\n        @@EC@@ Fachada do Supermercado com parede mais viva -->\n        <rect x=\"74\" y=\"114\" width=\"350\" height=\"302\" rx=\"18\" fill=\"#fef3c7\" stroke=\"#f59e0b\" stroke-width=\"2.5\" />\n        @@EC@@ Folhetinho de promoção reto na parede ao lado da porta -->\n        <g id=\"s5PromoPoster\" transform=\"translate(96, 224)\">\n          <rect x=\"0\" y=\"0\" width=\"76\" height=\"96\" rx=\"7\" fill=\"#ffffff\" stroke=\"#059669\" stroke-width=\"2\" />\n          <rect x=\"0\" y=\"0\" width=\"76\" height=\"22\" rx=\"7\" fill=\"#059669\" />\n          <rect x=\"0\" y=\"14\" width=\"76\" height=\"8\" fill=\"#059669\" />\n          <text x=\"38\" y=\"14.5\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"800\" fill=\"#ffffff\" letter-spacing=\"0.6\">PROMO\n          <text x=\"38\" y=\"38\" text-anchor=\"middle\" font-size=\"8.2\" font-weight=\"700\" fill=\"#065f46\">Aqui tem\n          <text x=\"38\" y=\"50\" text-anchor=\"middle\" font-size=\"9.2\" font-weight=\"800\" fill=\"#047857\">Pague Zero\n          <rect x=\"10\" y=\"58\" width=\"56\" height=\"28\" rx=\"6\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\" stroke-width=\"1.2\" />\n          <text x=\"38\" y=\"77\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"900\" fill=\"#059669\">0,00\n        </g>\n        <rect x=\"190\" y=\"198\" width=\"180\" height=\"218\" rx=\"10\" fill=\"#7dd3fc\" stroke=\"#0284c7\" stroke-width=\"2\" />\n        <rect x=\"224\" y=\"202\" width=\"112\" height=\"212\" fill=\"#e0f2fe\" />\n        @@EC@@ Porta elétrica de correr (duas folhas que se fecham após o personagem sair) -->\n        <rect id=\"s5DoorLeft\" x=\"192\" y=\"202\" width=\"46\" height=\"212\" rx=\"4\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.6\" />\n        <rect id=\"s5DoorRight\" x=\"322\" y=\"202\" width=\"46\" height=\"212\" rx=\"4\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.6\" />\n        @@EC@@ Placa apoiada diretamente no topo do edifício -->\n        <rect x=\"122\" y=\"76\" width=\"254\" height=\"44\" rx=\"14\" fill=\"#047857\" />\n        <rect x=\"128\" y=\"82\" width=\"242\" height=\"32\" rx=\"10\" fill=\"#10b981\" />\n        <text x=\"249\" y=\"104\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" letter-spacing=\"1.8\" fill=\"#ffffff\">MERCADO\n        @@EC@@ Toldo conectado exatamente ao topo do edifício (y=114) -->\n        <path d=\"M74 114 L424 114 L434 156 L64 156 Z\" fill=\"#059669\" />\n        <path d=\"M122 114 L168 114 L164 156 L116 156 Z\" fill=\"#fde047\" />\n        <path d=\"M214 114 L260 114 L260 156 L212 156 Z\" fill=\"#fde047\" />\n        <path d=\"M306 114 L352 114 L356 156 L308 156 Z\" fill=\"#fde047\" />\n        <path d=\"M64 156 Q89 168 116 156 Q140 168 164 156 Q188 168 212 156 Q236 168 260 156 Q284 168 308 156 Q332 168 356 156 Q380 168 404 156 Q419 164 434 156\" fill=\"#047857\" />\n\n        @@EC@@ Arbustos e matinhos na beira da calçada ao lado direito do supermercado -->\n        <g id=\"s5Bushes\">\n          @@EC@@ Arbusto 1 (logo após o prédio) -->\n          <ellipse cx=\"478\" cy=\"402\" rx=\"34\" ry=\"22\" fill=\"#059669\" />\n          <ellipse cx=\"456\" cy=\"408\" rx=\"22\" ry=\"15\" fill=\"#10b981\" />\n          <ellipse cx=\"504\" cy=\"407\" rx=\"24\" ry=\"16\" fill=\"#047857\" />\n          <ellipse cx=\"476\" cy=\"394\" rx=\"20\" ry=\"13\" fill=\"#34d399\" opacity=\"0.55\" />\n          @@EC@@ Matinhos intermediários -->\n        @@EC@@ 2 arbustos maiores e mais orgânicos na beira da calçada ao lado direito do supermercado -->\n        <g id=\"s5Bushes\">\n          @@EC@@ Arbusto 1 (maior, logo após o prédio) -->\n          <path d=\"M466 416 C452 416 446 402 454 390 C452 372 468 358 486 362 C498 346 528 348 538 368 C554 370 562 386 554 402 C558 411 550 416 540 416 Z\" fill=\"#15803d\" />\n          <path d=\"M474 416 C468 405 472 392 484 384 C494 370 518 370 528 386 C538 392 542 405 534 416 Z\" fill=\"#16a34a\" />\n          <path d=\"M492 372 C504 360 522 362 530 374\" stroke=\"#4ade80\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0.45\" />\n\n          @@EC@@ Arbusto 2 (maior, fechando a lateral direita) -->\n          <path d=\"M686 416 C670 416 664 400 674 386 C672 364 694 348 718 352 C734 334 770 338 782 362 C802 364 814 384 804 404 C808 412 800 416 788 416 Z\" fill=\"#15803d\" />\n          <path d=\"M698 416 C690 403 696 388 712 378 C726 362 756 364 768 382 C780 390 784 404 774 416 Z\" fill=\"#16a34a\" />\n          <path d=\"M726 364 C742 350 764 354 774 368\" stroke=\"#4ade80\" stroke-width=\"4.5\" stroke-linecap=\"round\" fill=\"none\" opacity=\"0.45\" />\n        </g>\n        @@EC@@ Samambaias no chão ao lado direito do supermercado -->\n        <g id=\"s5Ferns\">\n          @@EC@@ Samambaia 1 -->\n          <g transform=\"translate(512, 416)\">\n            <ellipse cx=\"0\" cy=\"0\" rx=\"22\" ry=\"5\" fill=\"#065f46\" opacity=\"0.25\" />\n            <path d=\"M0 0 Q-28 -14 -46 -32\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q-22 -28 -32 -54\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q-4 -36 -6 -64\" stroke=\"#22c55e\" stroke-width=\"4.2\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q18 -34 28 -58\" stroke=\"#16a34a\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q30 -18 48 -34\" stroke=\"#15803d\" stroke-width=\"4\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M-16 -12 L-24 -10 M-28 -22 L-36 -22 M-12 -28 L-20 -32 M-22 -42 L-30 -44 M0 -36 L-8 -40 M2 -50 L10 -52 M14 -30 L22 -32 M22 -44 L14 -48 M20 -15 L28 -13 M34 -24 L42 -24\" stroke=\"#4ade80\" stroke-width=\"3.2\" stroke-linecap=\"round\" />\n          </g>\n          @@EC@@ Samambaia 2 -->\n          <g transform=\"translate(744, 416)\">\n            <ellipse cx=\"0\" cy=\"0\" rx=\"25\" ry=\"5.5\" fill=\"#065f46\" opacity=\"0.25\" />\n            <path d=\"M0 0 Q-32 -16 -52 -36\" stroke=\"#15803d\" stroke-width=\"4.2\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q-24 -32 -36 -60\" stroke=\"#16a34a\" stroke-width=\"4.2\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q-2 -40 -4 -70\" stroke=\"#22c55e\" stroke-width=\"4.5\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q20 -36 32 -62\" stroke=\"#16a34a\" stroke-width=\"4.2\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M0 0 Q34 -20 54 -38\" stroke=\"#15803d\" stroke-width=\"4.2\" stroke-linecap=\"round\" fill=\"none\" />\n            <path d=\"M-18 -14 L-26 -12 M-32 -25 L-40 -25 M-14 -32 L-22 -36 M-24 -46 L-32 -48 M0 -40 L-9 -44 M2 -55 L11 -57 M16 -34 L24 -36 M25 -48 L16 -52 M22 -17 L30 -15 M38 -27 L46 -27\" stroke=\"#4ade80\" stroke-width=\"3.5\" stroke-linecap=\"round\" />\n          </g>\n        </g>\n\n        @@EC@@ Personagem saindo com sacola e celular -->\n        <g id=\"s5Char\" transform=\"translate(290, 146)\">\n          <g id=\"s5LegB\" transform=\"translate(24, 176)\">\n            <rect x=\"-12\" y=\"0\" width=\"24\" height=\"92\" rx=\"11\" fill=\"#1e293b\" />\n            <path d=\"M-14 90 L26 90 L26 102 L-14 102 Z\" fill=\"#e2e8f0\" />\n          </g>\n          <g transform=\"translate(44, 88)\">\n            <path d=\"M-6 -8 C16 -2 32 10 46 22 C50 26 48 34 42 36 L20 26 C8 16 -4 8 -12 4 Z\" fill=\"#218380\" />\n            <circle cx=\"48\" cy=\"28\" r=\"9\" fill=\"url(#s1Skin)\" />\n            <rect x=\"44\" y=\"-14\" width=\"28\" height=\"46\" rx=\"5\" fill=\"#1e293b\" transform=\"rotate(14 58 9)\" />\n            <rect x=\"47\" y=\"-9\" width=\"22\" height=\"36\" rx=\"3\" fill=\"#d1fae5\" transform=\"rotate(14 58 9)\" />\n          </g>\n          <g id=\"s5LegF\" transform=\"translate(38, 176)\">\n            <rect x=\"-12\" y=\"0\" width=\"24\" height=\"92\" rx=\"11\" fill=\"#334155\" />\n            <path d=\"M-14 90 L26 90 L26 102 L-14 102 Z\" fill=\"#f8fafc\" />\n          </g>\n          <path d=\"M4 90 C6 68 18 60 32 60 C46 60 58 68 60 90 L57 178 C57 183 7 183 7 178 Z\" fill=\"url(#s1Sweater)\" />\n          <rect x=\"22\" y=\"46\" width=\"20\" height=\"20\" rx=\"8\" fill=\"#e5a27d\" />\n          <g transform=\"translate(-2, 2) rotate(5 34 52)\">\n            <circle cx=\"8\" cy=\"36\" r=\"9.5\" fill=\"#f0b18d\" />\n            <path d=\"M12 12 C14 -4 30 -12 48 -10 C64 -8 72 8 69 30 L64 52 C61 68 46 75 30 72 C15 69 8 55 10 36 Z\" fill=\"url(#s1Skin)\" />\n            <path d=\"M6 36 C-2 18 2 -8 22 -17 C36 -23 50 -20 62 -15 C74 -21 86 -13 87 -2 C88 5 80 12 70 11 C58 10 46 6 34 6 C20 6 14 16 12 30 Z\" fill=\"url(#s1Hair)\" />\n            <circle cx=\"30\" cy=\"36\" r=\"11\" stroke=\"#2d3748\" stroke-width=\"2.5\" fill=\"none\" />\n            <circle cx=\"54\" cy=\"36\" r=\"10\" stroke=\"#2d3748\" stroke-width=\"2.5\" fill=\"none\" />\n            <path d=\"M6 31 L19 35 M41 35 L44 35\" stroke=\"#2d3748\" stroke-width=\"2.4\" />\n            <ellipse cx=\"32\" cy=\"36\" rx=\"3\" ry=\"3.8\" fill=\"#1e293b\" />\n            <ellipse cx=\"54\" cy=\"36\" rx=\"2.8\" ry=\"3.6\" fill=\"#1e293b\" />\n            <path d=\"M31 56 C37 61 46 61 51 56\" stroke=\"#9b5842\" stroke-width=\"2.2\" stroke-linecap=\"round\" fill=\"none\" />\n          </g>\n          @@EC@@ Braço com sacola verde -->\n          <g transform=\"translate(14, 86)\">\n            <rect x=\"-11\" y=\"-6\" width=\"22\" height=\"72\" rx=\"11\" fill=\"#2fb3a6\" />\n            <circle cx=\"0\" cy=\"72\" r=\"9.5\" fill=\"url(#s1Skin)\" />\n            <g transform=\"translate(-28, 72)\">\n              <path d=\"M14 10 C14 -6 42 -6 42 10\" stroke=\"#047857\" stroke-width=\"3.5\" fill=\"none\" stroke-linecap=\"round\" />\n              <path d=\"M6 12 L50 12 L55 68 C55.5 73 51 77 46 77 L10 77 C5 77 0.5 73 1 68 Z\" fill=\"#10b981\" stroke=\"#065f46\" stroke-width=\"1.3\" />\n              <circle cx=\"28\" cy=\"44\" r=\"10\" fill=\"#ecfdf5\" />\n              <path d=\"M23.5 44.2 L26.8 47.5 L33 40.8\" stroke=\"#059669\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" />\n            </g>\n          </g>\n        </g>\n\n        @@EC@@ Balão de Doação Recebida + 5 Estrelas -->\n        <g class=\"float-slow\" filter=\"url(#bShadow)\">\n          <rect x=\"492\" y=\"72\" width=\"276\" height=\"174\" rx=\"24\" fill=\"#ffffff\" stroke=\"#e2e8f0\" stroke-width=\"1.6\" />\n          <path d=\"M528 245 L502 276 L556 245 Z\" fill=\"#ffffff\" />\n          <rect x=\"528\" y=\"94\" width=\"204\" height=\"34\" rx=\"17\" fill=\"#ecfdf5\" stroke=\"#a7f3d0\" stroke-width=\"1.3\" />\n          <circle cx=\"548\" cy=\"111\" r=\"10\" fill=\"#10b981\" />\n          <path d=\"M543.5 111.2 L546.7 114.4 L552.8 108\" stroke=\"#ffffff\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" />\n          <text x=\"566\" y=\"115.5\" font-size=\"13.5\" font-weight=\"800\" fill=\"#065f46\">Doação recebida\n          <text x=\"630\" y=\"152\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"600\" fill=\"#64748b\">Avalie o estabelecimento\n\n          @@EC@@ 5 Estrelas -->\n          <g transform=\"translate(542, 182)\">\n            <path id=\"s5Star0\" transform=\"translate(0, 0)\" d=\"M0 -13 L3.8 -4.4 L13 -3.5 L6.1 2.7 L8.1 11.8 L0 7.1 L-8.1 11.8 L-6.1 2.7 L-13 -3.5 L-3.8 -4.4 Z\" fill=\"#e2e8f0\" stroke=\"#cbd5e1\" stroke-width=\"1.4\" stroke-linejoin=\"round\" />\n            <path id=\"s5Star1\" transform=\"translate(44, 0)\" d=\"M0 -13 L3.8 -4.4 L13 -3.5 L6.1 2.7 L8.1 11.8 L0 7.1 L-8.1 11.8 L-6.1 2.7 L-13 -3.5 L-3.8 -4.4 Z\" fill=\"#e2e8f0\" stroke=\"#cbd5e1\" stroke-width=\"1.4\" stroke-linejoin=\"round\" />\n            <path id=\"s5Star2\" transform=\"translate(88, 0)\" d=\"M0 -13 L3.8 -4.4 L13 -3.5 L6.1 2.7 L8.1 11.8 L0 7.1 L-8.1 11.8 L-6.1 2.7 L-13 -3.5 L-3.8 -4.4 Z\" fill=\"#e2e8f0\" stroke=\"#cbd5e1\" stroke-width=\"1.4\" stroke-linejoin=\"round\" />\n            <path id=\"s5Star3\" transform=\"translate(132, 0)\" d=\"M0 -13 L3.8 -4.4 L13 -3.5 L6.1 2.7 L8.1 11.8 L0 7.1 L-8.1 11.8 L-6.1 2.7 L-13 -3.5 L-3.8 -4.4 Z\" fill=\"#e2e8f0\" stroke=\"#cbd5e1\" stroke-width=\"1.4\" stroke-linejoin=\"round\" />\n            <path id=\"s5Star4\" transform=\"translate(176, 0)\" d=\"M0 -13 L3.8 -4.4 L13 -3.5 L6.1 2.7 L8.1 11.8 L0 7.1 L-8.1 11.8 L-6.1 2.7 L-13 -3.5 L-3.8 -4.4 Z\" fill=\"#e2e8f0\" stroke=\"#cbd5e1\" stroke-width=\"1.4\" stroke-linejoin=\"round\" />\n          </g>\n\n          <g id=\"s5SentBadge\" transform=\"translate(630, 220)\" opacity=\"0\">\n            <rect x=\"-80\" y=\"-12\" width=\"160\" height=\"24\" rx=\"12\" fill=\"#d1fae5\" />\n            <text x=\"0\" y=\"4\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"700\" fill=\"#047857\">Avaliação enviada ✓\n          </g>\n        </g>\n      </svg>\n    </section>\n  </main>\n\n  @@EC@@ Barra de Etapas com a linha do tempo passando pelos próprios botões (letra-a-letra) -->\n  <header class=\"w-full max-w-[960px] flex flex-wrap items-center justify-center gap-2 px-1 -mt-5 sm:-mt-7\">\n    <nav class=\"flex flex-wrap items-center justify-center gap-1.5 text-[11px] sm:text-xs font-semibold\">\n      <button onclick=\"jumpToScene(0)\" id=\"pill-0\" class=\"step-pill px-3.5 py-1.5 rounded-full\">\n        <span class=\"pill-label-dark\">1. Login</span>\n        <span class=\"pill-fill\" id=\"fill-0\"><span class=\"pill-label-light\">1. Login</span></span>\n      </button>\n      <button onclick=\"jumpToScene(1)\" id=\"pill-1\" class=\"step-pill px-3.5 py-1.5 rounded-full\">\n        <span class=\"pill-label-dark\">2. Escolher Produto</span>\n        <span class=\"pill-fill\" id=\"fill-1\"><span class=\"pill-label-light\">2. Escolher Produto</span></span>\n      </button>\n      <button onclick=\"jumpToScene(2)\" id=\"pill-2\" class=\"step-pill px-3.5 py-1.5 rounded-full\">\n        <span class=\"pill-label-dark\">3. Retirar no estabelecimento</span>\n        <span class=\"pill-fill\" id=\"fill-2\"><span class=\"pill-label-light\">3. Retirar no estabelecimento</span></span>\n      </button>\n      <button onclick=\"jumpToScene(3)\" id=\"pill-3\" class=\"step-pill px-3.5 py-1.5 rounded-full\">\n        <span class=\"pill-label-dark\">4. Avaliar</span>\n        <span class=\"pill-fill\" id=\"fill-3\"><span class=\"pill-label-light\">4. Avaliar</span></span>\n      </button>\n    </nav>\n  </header>\n\n  <script>\n    // Duração de cada cena (ms) = Total 16.4s em loop contínuo (4 cenas)\n    const SCENES = [\n      { id: 'scene-0', duration: 2900 }, // 1. Faça login (um pouco mais rápido)\n      { id: 'scene-1', duration: 3800 }, // 2. Escolher produto\n      { id: 'scene-2', duration: 5200 }, // 3. Pegar na prateleira ao lado do caixa + Código\n      { id: 'scene-3', duration: 4500 }  // 4. Sair e avaliar\n    ];\n    const TOTAL_MS = SCENES.reduce((a, s) => a + s.duration, 0);\n\n    let elapsed = 0;\n    let isPlaying = true;\n    let speed = 1;\n    let lastTs = null;\n    let activeIdx = 0;\n\n    function setActiveScene(idx) {\n      if (idx === activeIdx) return;\n      activeIdx = idx;\n      SCENES.forEach((s, i) => {\n        const sceneEl = document.getElementById(s.id);\n        if (sceneEl) sceneEl.classList.toggle('active', i === idx);\n      });\n    }\n\n    function updateProgressPills(idx, p) {\n      SCENES.forEach((s, i) => {\n        const pillEl = document.getElementById(`pill-${i}`);\n        const fillEl = document.getElementById(`fill-${i}`);\n        if (!pillEl || !fillEl) return;\n        if (i < idx) {\n          fillEl.style.width = '100%';\n          pillEl.classList.add('done');\n          pillEl.classList.remove('has-fill');\n        } else if (i === idx) {\n          fillEl.style.width = `${(p * 100).toFixed(2)}%`;\n          pillEl.classList.toggle('done', p >= 0.99);\n          pillEl.classList.toggle('has-fill', p > 0 && p < 0.99);\n        } else {\n          fillEl.style.width = '0%';\n          pillEl.classList.remove('done', 'has-fill');\n        }\n      });\n    }\n\n    function updateSceneAnimations(idx, p) {\n      // CENA 1: Login digitando no balão (ritmo ligeiramente mais rápido)\n      if (idx === 0) {\n        const targetEmail = 'usuario@email.com';\n        const targetPass = '••••••••';\n        const emailText = document.getElementById('s1EmailText');\n        const passText = document.getElementById('s1PassText');\n        const emailBox = document.getElementById('s1EmailBox');\n        const passBox = document.getElementById('s1PassBox');\n        const btn = document.getElementById('s1Btn');\n        const btnText = document.getElementById('s1BtnText');\n        const okBadge = document.getElementById('s1OkBadge');\n\n        if (p < 0.34) {\n          const t = p / 0.34;\n          if (emailText) emailText.textContent = targetEmail.slice(0, Math.floor(t * targetEmail.length));\n          if (passText) passText.textContent = '';\n          if (emailBox) emailBox.setAttribute('stroke', '#14b8a6');\n          if (passBox) passBox.setAttribute('stroke', '#94a3b8');\n          if (btn) btn.setAttribute('fill', '#059669');\n          if (btnText) btnText.textContent = 'ENTRAR';\n          if (okBadge) {\n            okBadge.setAttribute('opacity', '0');\n            okBadge.setAttribute('transform', 'translate(724, 80) scale(0.5)');\n          }\n        } else if (p < 0.62) {\n          const t = (p - 0.34) / 0.28;\n          if (emailText) emailText.textContent = targetEmail;\n          if (passText) passText.textContent = targetPass.slice(0, Math.floor(t * targetPass.length));\n          if (emailBox) emailBox.setAttribute('stroke', '#94a3b8');\n          if (passBox) passBox.setAttribute('stroke', '#14b8a6');\n          if (btn) btn.setAttribute('fill', '#059669');\n          if (btnText) btnText.textContent = 'ENTRAR';\n          if (okBadge) okBadge.setAttribute('opacity', '0');\n        } else {\n          if (emailText) emailText.textContent = targetEmail;\n          if (passText) passText.textContent = targetPass;\n          if (passBox) passBox.setAttribute('stroke', '#94a3b8');\n          if (btn) btn.setAttribute('fill', '#10b981');\n          if (btnText) btnText.textContent = 'ACESSO OK';\n          if (okBadge) {\n            okBadge.setAttribute('opacity', '1');\n            okBadge.setAttribute('transform', 'translate(724, 80) scale(1)');\n          }\n        }\n      }\n\n      // CENA 2: Escolhendo o produto no catálogo\n      if (idx === 1) {\n        const cursor = document.getElementById('s2Cursor');\n        const targetCard = document.getElementById('s2TargetCard');\n        const cartBadge = document.getElementById('s2CartBadge');\n        const toast = document.getElementById('s2Toast');\n\n        if (p < 0.35) {\n          if (cursor) { cursor.style.left = '20%'; cursor.style.top = '75%'; }\n          if (targetCard) targetCard.classList.remove('border-emerald-500', 'ring-2', 'ring-emerald-300', 'scale-[1.03]');\n          if (cartBadge) cartBadge.textContent = '0';\n          if (toast) toast.style.opacity = '0';\n        } else if (p < 0.6) {\n          if (cursor) { cursor.style.left = '52%'; cursor.style.top = '52%'; }\n          if (targetCard) targetCard.classList.add('border-emerald-500', 'ring-2', 'ring-emerald-300', 'scale-[1.03]');\n        } else {\n          if (cursor) { cursor.style.left = '58%'; cursor.style.top = '64%'; }\n          if (cartBadge) cartBadge.textContent = '1';\n          if (toast) toast.style.opacity = '1';\n        }\n      }\n\n      // CENA 3: Mão de trás pega o produto na prateleira e coloca na esteira; mão da frente já segura o celular desde o início e depois estende para mostrar o código\n      if (idx === 2) {\n        const boloBox = document.getElementById('s4BoloBox');\n        const beltLines = document.getElementById('s4BeltLines');\n        const customerWalk = document.getElementById('s4CustomerWalk');\n        const reachArm = document.getElementById('s4ReachArm');\n        const phoneArm = document.getElementById('s4PhoneArm');\n        const codeBubble = document.getElementById('s4CodeBubble');\n        const cashierArm = document.getElementById('s4CashierArm');\n\n        let charX = -32;       // começa mais à esquerda, perto da prateleira\n        let reachAngle = 68;   // braço de trás começa recolhido ao lado do corpo\n        let phoneAngle = 45;   // braço da frente visível segurando o celular desde o começo\n        let cashierArmAngle = 26;\n        let phoneOpacity = 1;\n        let bubbleOpacity = 0;\n        let bx = 136;\n        let by = 164;          // apoiado exatamente na prateleira nível 2 (y=226)\n        let beltOffset = 0;\n\n        if (p < 0.14) {\n          // 1) Aguarda com o braço recolhido e só no final deste trecho estende até o pacote na prateleira\n          const t = Math.max(0, (p - 0.05) / 0.09);\n          const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;\n          charX = -32;\n          reachAngle = 68 - ease * 215; // 68° (recolhido) -> -147° (alcança a prateleira)\n          phoneAngle = 45;\n          bx = 136;\n          by = 164;\n        } else if (p < 0.24) {\n          // 2) Segura e LEVANTA o pacote da prateleira (sem pular!)\n          const t = (p - 0.14) / 0.10;\n          const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;\n          charX = -32;\n          reachAngle = -147 + ease * 32; // levanta o braço mantendo o contato com o pacote\n          phoneAngle = 45;\n          const rad = (reachAngle * Math.PI) / 180;\n          const handX = charX + 244 + Math.cos(rad) * 82;\n          const handY = 248 + Math.sin(rad) * 82;\n          bx = handX - 24;\n          by = handY - 31;\n        } else if (p < 0.36) {\n          // 3) Anda um pouco para frente carregando o pacote levantado até o início da esteira\n          const t = (p - 0.24) / 0.12;\n          const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;\n          charX = -32 + ease * 42;\n          reachAngle = -115 + ease * 123;\n          phoneAngle = 45;\n          const rad = (reachAngle * Math.PI) / 180;\n          const handX = charX + 244 + Math.cos(rad) * 82;\n          const handY = 248 + Math.sin(rad) * 82;\n          bx = handX - 24;\n          by = handY - 31;\n        } else if (p < 0.48) {\n          // 4) Abaixa o braço de trás e deposita o pacote na esteira (y=264 -> base em 326)\n          const t = (p - 0.36) / 0.12;\n          const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;\n          charX = 10;\n          reachAngle = 8 + ease * 24;\n          phoneAngle = 45;\n          const rad = (reachAngle * Math.PI) / 180;\n          const handX = charX + 244 + Math.cos(rad) * 82;\n          const handY = 248 + Math.sin(rad) * 82;\n          bx = handX - 24 + ease * (306 - (handX - 24));\n          by = handY - 31 + ease * (264 - (handY - 31));\n        } else if (p < 0.60) {\n          // 5) Pacote desliza na esteira, braço de trás recolhe e a mão da FRENTE estende o celular\n          const tSlide = (p - 0.48) / 0.34;\n          const tArm = (p - 0.48) / 0.12;\n          charX = 10;\n          reachAngle = 32 + tArm * 36;\n          phoneAngle = 45 - tArm * 55;\n          phoneOpacity = 1;\n          bubbleOpacity = Math.min(1, tArm * 1.2);\n          bx = 306 + Math.min(1, tSlide) * 212;\n          by = 264;\n          beltOffset = -(Math.min(1, tSlide) * 220);\n        } else {\n          // 6) Celular estendido com a mão da frente, balão visível e validação do código PZAB-4829\n          // Após o produto chegar ao fim da esteira, o atendente estica o braço e pega o pacote na mão\n          const tSlide = Math.min(1, (p - 0.48) / 0.24);\n          charX = 10;\n          reachAngle = 68;\n          phoneAngle = -10;\n          phoneOpacity = 1;\n          bubbleOpacity = 1;\n          bx = 306 + tSlide * 212;\n          by = 264;\n          beltOffset = -(tSlide * 220);\n\n          if (p >= 0.72 && p < 0.84) {\n            const tGrab = (p - 0.72) / 0.12;\n            cashierArmAngle = 26 - tGrab * 30;\n          } else if (p >= 0.84) {\n            const tLift = Math.min(1, (p - 0.84) / 0.12);\n            cashierArmAngle = -4 + tLift * 18;\n            const radC = (cashierArmAngle * Math.PI) / 180;\n            const handCX = 682 - Math.cos(radC) * 88;\n            const handCY = 262 - Math.sin(radC) * 88;\n            bx = handCX - 24;\n            by = handCY - 31;\n          }\n        }\n\n        if (customerWalk) customerWalk.setAttribute('transform', `translate(${charX.toFixed(1)}, 0)`);\n        if (reachArm) reachArm.setAttribute('transform', `translate(244, 248) rotate(${reachAngle.toFixed(1)})`);\n        if (cashierArm) cashierArm.setAttribute('transform', `translate(682, 272) rotate(${cashierArmAngle.toFixed(1)})`);\n        if (phoneArm) {\n          phoneArm.setAttribute('transform', `translate(212, 248) rotate(${phoneAngle.toFixed(1)})`);\n          phoneArm.setAttribute('opacity', phoneOpacity.toFixed(2));\n        }\n        if (codeBubble) codeBubble.setAttribute('opacity', bubbleOpacity.toFixed(2));\n        if (beltLines) beltLines.setAttribute('stroke-dashoffset', beltOffset.toFixed(1));\n        if (boloBox) boloBox.setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`);\n\n        const ok = p >= 0.78;\n        document.getElementById('s4CodeRect').setAttribute('fill', ok ? '#ecfdf5' : '#f0fdfa');\n      }\n\n      // CENA 4: Saindo e avaliando (com porta elétrica fechando)\n      if (idx === 3) {\n        const cx = 290 + Math.min(1, p / 0.85) * 105;\n        const swing = Math.sin(p * Math.PI * 8) * 15 * (1 - Math.max(0, (p - 0.8) * 5));\n        document.getElementById('s5Char').setAttribute('transform', `translate(${cx.toFixed(1)}, 146)`);\n        document.getElementById('s5LegB').setAttribute('transform', `translate(24, 176) rotate(${(-swing).toFixed(1)})`);\n        document.getElementById('s5LegF').setAttribute('transform', `translate(38, 176) rotate(${swing.toFixed(1)})`);\n        // Fechamento suave da porta de correr elétrica após a saída\n        const doorClose = Math.max(0, Math.min(1, (p - 0.18) / 0.35));\n        const doorLeft = document.getElementById('s5DoorLeft');\n        const doorRight = document.getElementById('s5DoorRight');\n        if (doorLeft && doorRight) {\n          const w = 46 + doorClose * 42;\n          doorLeft.setAttribute('width', w.toFixed(1));\n          doorRight.setAttribute('x', (322 - doorClose * 42).toFixed(1));\n          doorRight.setAttribute('width', w.toFixed(1));\n        }\n        for (let i = 0; i < 5; i++) {\n          const filled = p >= 0.16 + i * 0.12;\n          const el = document.getElementById(`s5Star${i}`);\n          el.setAttribute('fill', filled ? '#fbbf24' : '#e2e8f0');\n          el.setAttribute('stroke', filled ? '#f59e0b' : '#cbd5e1');\n        }\n        document.getElementById('s5SentBadge').setAttribute('opacity', p >= 0.78 ? '1' : '0');\n      }\n    }\n\n    function loop(ts) {\n      if (lastTs === null) lastTs = ts;\n      const dt = Math.min(64, ts - lastTs);\n      lastTs = ts;\n\n      if (isPlaying) elapsed = (elapsed + dt * speed) % TOTAL_MS;\n\n      let acc = 0;\n      for (let i = 0; i < SCENES.length; i++) {\n        if (elapsed < acc + SCENES[i].duration) {\n          const localP = (elapsed - acc) / SCENES[i].duration;\n          setActiveScene(i);\n          updateProgressPills(i, localP);\n          updateSceneAnimations(i, localP);\n          break;\n        }\n        acc += SCENES[i].duration;\n      }\n\n      requestAnimationFrame(loop);\n    }\n\n    function jumpToScene(idx) {\n      let acc = 0;\n      for (let i = 0; i < idx; i++) {\n        acc += SCENES[i].duration;\n      }\n      elapsed = acc;\n      setActiveScene(idx);\n      updateProgressPills(idx, 0);\n      updateSceneAnimations(idx, 0);\n    }\n\n    function togglePlay() {\n      isPlaying = !isPlaying;\n      const label = document.getElementById('playLabel');\n      if (label) label.textContent = isPlaying ? 'Pausar' : 'Reproduzir';\n    }\n\n    function setSpeed(val, btnEl) {\n      speed = val;\n      document.querySelectorAll('.spd-btn').forEach(b => {\n        b.classList.remove('bg-white', 'text-emerald-700', 'shadow-sm');\n        b.classList.add('text-slate-600');\n      });\n      if (btnEl) {\n        btnEl.classList.remove('text-slate-600');\n        btnEl.classList.add('bg-white', 'text-emerald-700', 'shadow-sm');\n      }\n    }\n\n    function restartAll() {\n      elapsed = 0;\n      setActiveScene(0);\n      updateProgressPills(0, 0);\n      updateSceneAnimations(0, 0);\n      if (!isPlaying) togglePlay();\n    }\n\n    window.addEventListener('load', () => requestAnimationFrame(loop));\n  @@ES@@>\n</body>\n</html></script>\n";
return {html:__o,layout:Layout,secoes};
};
Views["Insights/Index"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
ViewData["Title"] = "Visão Geral";
Layout = "_LayoutPainel";
var aba = ViewBag.Aba;
var nomeAba = ViewBag.NomeAba;
var periodo = ViewBag.Periodo;
var rotulos = ViewBag.Rotulos;
var valores = ViewBag.Valores;
var cartoes = ViewBag.Cartoes;
var ehAvaliacoes = aba == "avaliacoes";
var meuId = User.Id || 0;
var notaMedia = ViewBag.NotaMedia || 0;
var totalAv = ViewBag.TotalAvaliacoes || 0;
var distribuicao = ViewBag.Distribuicao || [0, 0, 0, 0, 0];
var comentarios = ViewBag.Comentarios || [];
var cheias = Math.round(notaMedia);
var estrelas = "★".repeat(cheias) + "☆".repeat(5 - cheias);
var maximo = Math.max.apply(null, valores) === 0 ? 1 : Math.max.apply(null, valores);
var abas = [
        { Item1: "doacoes", Item2: "Doações" },
        { Item1: "anuncios", Item2: "Anúncios" },
        { Item1: "acessos", Item2: "Acessos" },
        { Item1: "avaliacoes", Item2: "Avaliações" }
    ];
var indiceAba = abas.findIndex(function (x) { return x.Item1 === aba; });
var opcoes = [
        { Item1: "24h", Item2: "24 horas" },
        { Item1: "7d", Item2: "7 dias" },
        { Item1: "1m", Item2: "1 mês" },
        { Item1: "1a", Item2: "1 ano" }
    ];
function NomeCurto() { return abas[indiceAba].Item2; }

    function RotuloPeriodo(p) { return opcoes.find(function (x) { return x.Item1 === p; }).Item2; }

    var colunaCartao = ehAvaliacoes ? "col-6" : "col-6 col-lg-3";
function Botao(p) {
        return p == periodo
            ? "btn rounded-pill btn-success fw-semibold px-4"
            : "btn rounded-pill btn-light border fw-semibold px-4";
    }

    function ClasseCartao(ativo) {
        return ativo
            ? "d-block h-100 text-decoration-none bg-body-tertiary border border-success rounded-4 px-3 py-2"
            : "d-block h-100 text-decoration-none bg-body-tertiary border rounded-4 px-3 py-2";
    }

    function TextoTendencia(t) {
        return t == "up"
            ? "Maior que o período anterior"
            : t == "down" ? "Menor que o período anterior" : "Igual ao período anterior";
    }

    function Seta(t)
    {
        var cor, desenho;

        var animLinha = "<animate attributeName=\"stroke-dashoffset\" values=\"1;0;0\" keyTimes=\"0;0.25;1\" dur=\"2.5s\" repeatCount=\"1\" fill=\"freeze\"></animate>";
        var animPonta = "<animate attributeName=\"stroke-dashoffset\" values=\"1;1;0;0\" keyTimes=\"0;0.25;0.33;1\" dur=\"2.5s\" repeatCount=\"1\" fill=\"freeze\"></animate>";
        var tracos = "pathLength=\"1\" stroke-dasharray=\"1\"";

        var setaCima = "<polyline " + tracos + " points=\"3,16.5 8.5,10.5 12.5,14 21,4.5\">" + animLinha + "</polyline>"
                        + "<polyline " + tracos + " points=\"15,4.5 21,4.5 21,10.5\">" + animPonta + "</polyline>";

        if (t == "up")
        {
            cor = "text-success";
            desenho = setaCima;
        }
        else if (t == "down")
        {
            cor = "text-danger";
            desenho = "<g transform=\"scale(1,-1) translate(0,-24)\">" + setaCima + "</g>";
        }
        else
        {
            cor = "text-warning";
            desenho = "<path " + tracos + " d=\"M5 9h14M5 15h14\">" + animLinha + "</path>";
        }

        return HtmlString("<span class=\"" + cor + "\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">" + desenho + "</svg></span>");
    }

    function N(d) { return String(Math.round(d * 100) / 100); }
    var n = valores.length;
var pontos = [];
for (var i = 0; i < n; i++) {
var x = n == 1 ? 500 : i * 1000.0 / (n - 1);
var y = 280 - (valores[i] * 250.0 / maximo);
pontos.push(N(x) + "," + N(y));
}
var linha = pontos.join(" ");
var area = "0,300 " + linha + " 1000,300";
var marcas = [0, maximo];
if (maximo >= 4) {
marcas.push(Math.floor(maximo / 2));
}
marcas = marcas.filter(function (v, i) { return marcas.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
function PosicaoY(v) { return 280 - (v * 250.0 / maximo); }

__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/notificacoes.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/filtros.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/insights.css"+"?v=1";
__o+="\" />\n\n<div class=\"pz-i-pagina\"";
__o+=__attr("data-aba",aba);
__o+=__attr("data-periodo",periodo);
__o+=">\n\n    <div class=\"pz-i-topo\">\n        <h4 class=\"fw-bold mb-0\">Visão Geral</h4>\n\n        <nav class=\"";
__o+="pz-i-abas aba-"+__esc(indiceAba);
__o+="\">\n            <span class=\"pz-i-indicador\"></span>\n            ";
for (const item of abas) {
__o+="<a";
__o+=__attr("data-aba",item.Item1);
__o+=" class=\"";
__o+="pz-i-aba "+__esc(item.Item1 == aba ? "ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Index",null,{"aba":item.Item1}));
__o+="\">";
__o+=__esc(item.Item2);
__o+="</a>";
__o+="\n";
}
__o+="\n        </nav>\n    </div>\n\n    <div class=\"card bg-white border rounded-4 mb-2 flex-shrink-0 pz-i-bloco\">\n        <div class=\"card-body p-2\">\n            <div class=\"row g-2\">\n\n                <div";
__o+=__attr("class",ehAvaliacoes ? "col-12 col-lg-7" : "col-12");
__o+=">\n                    <div class=\"row g-2\">\n                        ";
for (const c of cartoes) {
__o+="<div";
__o+=__attr("class",colunaCartao);
__o+=">\n                                <a";
__o+=__attr("href",ehAvaliacoes ? null : Url.Action("Index", { aba: aba, periodo: c.Periodo }));
__o+=__attr("class",ClasseCartao(!ehAvaliacoes && c.Periodo == periodo));
__o+=__attr("title",TextoTendencia(c.Tendencia));
__o+=">\n                                    <div class=\"d-flex justify-content-between align-items-start\">\n                                        <div class=\"fs-3 fw-bold text-success lh-1\">";
__o+=__esc(c.Atual);
__o+="</div>\n                                        ";
__o+=__esc(Seta(c.Tendencia));
__o+="\n                                    </div>\n                                    <div class=\"small text-muted mt-1\">\n                                        <span class=\"pz-i-titulo-longo\">";
__o+=__esc(c.Titulo);
__o+="</span>\n                                        <span class=\"pz-i-titulo-curto\">";
__o+=__esc(NomeCurto());
__o+=" ";
__o+=__esc(RotuloPeriodo(c.Periodo));
__o+="</span>\n                                    </div>\n                                </a>\n                            </div>";
__o+="\n";
}
__o+="\n                    </div>\n                </div>\n\n                ";
if (ehAvaliacoes) {
__o+="<div class=\"col-12 col-lg-5\">\n                        <div class=\"bg-body-tertiary border rounded-4 px-3 py-2 h-100 d-flex flex-column justify-content-center\">\n                            <div class=\"d-flex align-items-baseline gap-2 mb-1 flex-wrap\">\n                                <span class=\"fs-3 fw-bold lh-1\">";
__o+=__esc(notaMedia.toFixed(1));
__o+="</span>\n                                <span class=\"pz-i-estrelas m-0\">";
__o+=__esc(estrelas);
__o+="</span>\n                                <span class=\"small text-muted\">(";
__o+=__esc(totalAv);
__o+=" avaliações)</span>\n                            </div>\n\n                            ";
for (var e = 5; e >= 1; e--) {
var q = distribuicao[e - 1];
var pct = totalAv == 0 ? 0 : Math.floor(q * 100 / totalAv);
__o+="<div class=\"d-flex align-items-center gap-2\" style=\"font-size:11px;\">\n                                    <span class=\"text-nowrap\" style=\"width:28px;\">";
__o+=__esc(e);
__o+=" ★</span>\n                                    <div class=\"progress flex-grow-1\" style=\"height:5px;\">\n                                        <div class=\"progress-bar bg-warning\" style=\"";
__o+="width:"+__esc(pct)+"%;";
__o+="\"></div>\n                                    </div>\n                                    <span class=\"text-end\" style=\"width:22px;\">";
__o+=__esc(q);
__o+="</span>\n                                </div>";
__o+="\n";
}
__o+="\n                        </div>\n                    </div>";
__o+="\n";
}
__o+="\n\n            </div>\n        </div>\n    </div>\n\n    ";
if (ehAvaliacoes) {
__o+="<div class=\"pz-i-coment\" id=\"pzComentarios\"";
__o+=__attr("data-url-reagir",Url.Action("Reagir", "Avaliacoes"));
__o+=__attr("data-url-responder",Url.Action("Responder", "Avaliacoes"));
__o+=__attr("data-url-excluir-resposta",Url.Action("ExcluirResposta", "Avaliacoes"));
__o+=">\n\n            <div class=\"pz-n-card pz-n-conteudo pz-i-coment-card\">\n                <div class=\"pz-i-coment-grade\">\n                    <aside class=\"pz-i-filtros-caixa\">\n                        <div class=\"pz-f-barra pz-f-fixa\">\n                            <input type=\"search\" id=\"filtroBusca\" class=\"form-control pz-n-busca\" placeholder=\"Buscar comentários\" />\n\n                            <button type=\"button\" id=\"botaoFiltros\" class=\"pz-f-botao\" aria-label=\"Filtros\" aria-expanded=\"false\">\n                                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                                    <path d=\"M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z\" />\n                                </svg>\n                            </button>\n                        </div>\n\n                        <div class=\"pz-f-painel pz-f-recolhivel\" id=\"painelFiltros\">\n                            <h6 class=\"pz-n-titulo pz-n-primeiro\">Filtros:</h6>\n                            <label class=\"pz-n-opcao pz-n-todas\">\n                                <input type=\"checkbox\" id=\"filtroTodas\" checked />\n                                Todas\n                            </label>\n\n                            <h6 class=\"pz-n-titulo\">Situação:</h6>\n                            <label class=\"pz-n-opcao\">\n                                <input type=\"checkbox\" class=\"filtro-situacao\" value=\"respondida\" />\n                                Respondidas\n                            </label>\n                            <label class=\"pz-n-opcao\">\n                                <input type=\"checkbox\" class=\"filtro-situacao\" value=\"pendente\" />\n                                Não respondidas\n                            </label>\n\n                            <h6 class=\"pz-n-titulo\">Nota:</h6>\n                            <div class=\"pz-i-notas\">\n                                ";
for (var e = 5; e >= 1; e--) {
__o+="<label class=\"pz-i-nota\">\n                                        <input type=\"checkbox\" class=\"filtro-nota\"";
__o+=__attr("value",e);
__o+=" />\n                                        ";
__o+=__esc(e);
__o+=" ★\n                                    </label>";
__o+="\n";
}
__o+="\n                            </div>\n                        </div>\n                    </aside>\n\n                    <div class=\"pz-i-coment-lado\">\n                        <p class=\"pz-n-contagem\"><span id=\"totalComentarios\">";
__o+=__esc(comentarios.length);
__o+="</span> comentários</p>\n\n                        <div class=\"pz-n-rolagem\" id=\"listaComentarios\">\n                            ";
for (const a of comentarios) {
var autor = (a.Beneficiario && a.Beneficiario.NomeUsuario) || "Beneficiário";
var positivas = a.Reacoes.filter(function (r) { return r.Positiva; }).length;
var negativas = a.Reacoes.filter(function (r) { return !r.Positiva; }).length;
var minha = a.Reacoes.find(function (r) { return r.Papel == "Estabelecimento" && r.UsuarioId == meuId; }) || null;
var respondida = !string.IsNullOrEmpty(a.Resposta);
__o+="<article class=\"pz-i-comentario\"";
__o+=__attr("data-id",a.Id);
__o+=__attr("data-nota",a.Nota);
__o+=__attr("data-respondida",respondida ? "1" : "0");
__o+=__attr("data-busca",autor + " " + a.Comentario + " " + (a.Resposta || ""));
__o+=">\n                                    <div class=\"pz-i-cabecalho\">\n                                        <div>\n                                            <strong>";
__o+=__esc(autor);
__o+="</strong>\n                                            <span class=\"pz-i-estrelas\">";
__o+=__esc("★".repeat(a.Nota) + "☆".repeat(5 - a.Nota));
__o+="</span>\n                                        </div>\n                                        <small class=\"pz-i-data\">";
__o+=__esc(FormatarData(a.DataAvaliacao) + " " + String(a.DataAvaliacao).slice(11, 16));
__o+="</small>\n                                    </div>\n\n                                    <p class=\"pz-i-texto\">";
__o+=__esc(a.Comentario);
__o+="</p>\n\n                                    <div class=\"pz-i-acoes\">\n                                        <button type=\"button\" data-reacao=\"true\" class=\"";
__o+="pz-i-reacao "+__esc(minha != null && minha.Positiva ? "ativo-positiva" : "");
__o+="\">\n                                            👍 <span class=\"pz-i-contagem\">";
__o+=__esc(positivas);
__o+="</span>\n                                        </button>\n                                        <button type=\"button\" data-reacao=\"false\" class=\"";
__o+="pz-i-reacao "+__esc(minha != null && !minha.Positiva ? "ativo-negativa" : "");
__o+="\">\n                                            👎 <span class=\"pz-i-contagem\">";
__o+=__esc(negativas);
__o+="</span>\n                                        </button>\n                                        <button type=\"button\" class=\"pz-i-responder btn btn-sm btn-light border rounded-pill fw-semibold\"";
__o+=__attr("hidden",respondida);
__o+=">Responder</button>\n                                    </div>\n\n                                    <div class=\"pz-i-resposta\"";
__o+=__attr("hidden",!respondida);
__o+=">\n                                        <div class=\"pz-i-resposta-topo\">\n                                            <strong>Resposta do estabelecimento</strong>\n                                            <small class=\"pz-i-resposta-data pz-i-data\">";
__o+=__esc(a.DataResposta ? FormatarData(a.DataResposta) + " " + String(a.DataResposta).slice(11, 16) : "");
__o+="</small>\n                                        </div>\n                                        <p class=\"pz-i-resposta-texto\">";
__o+=__esc(a.Resposta);
__o+="</p>\n                                        <button type=\"button\" class=\"pz-i-excluir-resposta\">Excluir resposta</button>\n                                    </div>\n\n                                    <div class=\"pz-i-form-resposta\" hidden>\n                                        <textarea class=\"form-control\" maxlength=\"500\" rows=\"3\" placeholder=\"Escreva sua resposta\"></textarea>\n                                        <div class=\"d-flex justify-content-end gap-2 mt-2\">\n                                            <button type=\"button\" class=\"pz-i-cancelar btn btn-sm btn-light border rounded-pill\">Cancelar</button>\n                                            <button type=\"button\" class=\"pz-i-enviar btn btn-sm btn-success rounded-pill\">Enviar</button>\n                                        </div>\n                                    </div>\n                                </article>";
__o+="\n";
}
__o+="\n\n                            <p id=\"semComentarios\" class=\"pz-n-vazio\"";
__o+=__attr("hidden",comentarios.length > 0);
__o+=">Nenhum comentário por aqui.</p>\n                        </div>\n                    </div>\n                </div>\n            </div>\n        </div>";
__o+="\n";
}
else {
__o+="<div class=\"card bg-white border rounded-4 pz-i-grafico pz-i-bloco\">\n            <div class=\"card-body p-2\">\n\n                <div class=\"d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2 px-1 pz-i-cabecalho-grafico\">\n                    <h5 class=\"fw-semibold mb-0\">";
__o+=__esc(nomeAba);
__o+=" ao longo do tempo</h5>\n\n                    <div class=\"pz-i-linha-filtros\">\n                        <div class=\"d-flex gap-2 pz-i-periodos\">\n                            ";
for (const o of opcoes) {
__o+="<a";
__o+=__attr("class",Botao(o.Item1));
__o+=" href=\"";
__o+=__esc(Url.Action("Index",null,{"aba":aba,"periodo":o.Item1}));
__o+="\">";
__o+=__esc(o.Item2);
__o+="</a>";
__o+="\n";
}
__o+="\n                        </div>\n\n                        ";
if (aba == "doacoes") {
__o+="<form method=\"post\" target=\"_blank\" action=\"";
__o+=__esc(Url.Action("GerarRelatorio",null,{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n                                <input type=\"hidden\" name=\"periodo\"";
__o+=__attr("value",periodo);
__o+=" />\n                                <button type=\"submit\" class=\"pz-i-exportar btn rounded-pill btn-light border text-success fw-semibold d-flex align-items-center gap-2\" aria-label=\"Exportar\">\n                                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\"><path d=\"M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5m-8.5 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3\" /></svg>\n                                    <span class=\"pz-i-exportar-texto\">Exportar</span>\n                                </button>\n                            </form>";
__o+="\n";
}
__o+="\n                    </div>\n                </div>\n\n                <div class=\"d-flex flex-column bg-body-tertiary border rounded-4 p-2 pz-i-caixa\">\n\n                    <div class=\"pz-i-area d-flex flex-grow-1\">\n                        <div class=\"position-relative flex-grow-1\">\n                            <svg viewBox=\"0 0 1000 300\" preserveAspectRatio=\"none\" class=\"position-absolute top-0 start-0 w-100 h-100 text-success\">\n                                ";
for (const m of marcas) {
__o+="<line x1=\"0\" x2=\"1000\"";
__o+=__attr("y1",N(PosicaoY(m)));
__o+=__attr("y2",N(PosicaoY(m)));
__o+=" stroke=\"currentColor\" stroke-opacity=\"0.15\" stroke-width=\"1\" vector-effect=\"non-scaling-stroke\" />";
__o+="\n";
}
__o+="\n                                <polygon";
__o+=__attr("points",area);
__o+=" fill=\"currentColor\" fill-opacity=\"0.2\" />\n                                <polyline";
__o+=__attr("points",linha);
__o+=" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" vector-effect=\"non-scaling-stroke\" stroke-linejoin=\"round\" />\n                            </svg>\n\n                            <div class=\"position-absolute top-0 bottom-0 start-0 end-0 d-flex\">\n                                ";
for (var i = 0; i < n; i++) {
__o+="<div class=\"flex-fill h-100\" title=\"";
__o+=__esc(rotulos[i])+": "+__esc(valores[i]);
__o+="\"></div>";
__o+="\n";
}
__o+="\n                            </div>\n                        </div>\n\n                        <div class=\"pz-i-eixo\">\n                            ";
for (const m of marcas) {
__o+="<span style=\"";
__o+="top:"+__esc(N(PosicaoY(m) / 3))+"%;";
__o+="\">";
__o+=__esc(m);
__o+="</span>";
__o+="\n";
}
__o+="\n                        </div>\n                    </div>\n\n                    <div class=\"d-flex mt-1\">\n                        <div class=\"d-flex flex-fill\">\n                            ";
for (var i = 0; i < rotulos.length; i++) {
__o+="<div class=\"flex-fill text-center text-muted\" style=\"font-size:10px;\">\n                                    ";
__o+=__esc(rotulos.length <= 12 || i % 4 == 0 ? rotulos[i] : "");
__o+="\n                                </div>";
__o+="\n";
}
__o+="\n                        </div>\n                        <div class=\"pz-i-eixo-folga\"></div>\n                    </div>\n\n                </div>\n\n            </div>\n        </div>";
__o+="\n";
}
__o+="\n\n</div>\n\n";
secoes.Scripts=(function(){let __o="";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/insights.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
return __o;})();
return {html:__o,layout:Layout,secoes};
};
Views["Notas/Index"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
ViewData["Title"] = "Notas";
Layout = "_LayoutPainel";
__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/notas.css"+"?v=1";
__o+="\" />\n\n<div class=\"pz-nt-pagina\" id=\"notasPagina\">\n    <div class=\"pz-nt-topo\">\n        <h4 class=\"pz-nt-titulo\">Notas</h4>\n\n        <button type=\"button\" class=\"pz-nt-nova-topo\" data-nova-nota aria-label=\"Nova nota\">\n            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path d=\"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4\" />\n            </svg>\n            <span>Nova nota</span>\n        </button>\n    </div>\n\n    <div class=\"pz-nt-grade\">\n        <div class=\"pz-nt-lateral\">\n            <div class=\"pz-nt-barra\">\n                <div class=\"pz-nt-campo-busca\">\n                    <input type=\"search\" id=\"notasBusca\" class=\"pz-nt-busca\" placeholder=\"Buscar nota\" />\n\n                    <button type=\"button\" id=\"notasPin\" class=\"pz-nt-pin\" aria-pressed=\"false\" aria-label=\"Buscar dentro da nota aberta\" title=\"Buscar dentro da nota aberta\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M4.146.146A.5.5 0 0 1 4.5 0h7a.5.5 0 0 1 .5.5c0 .68-.342 1.174-.646 1.479-.126.125-.25.224-.354.298v4.431l.078.048c.203.127.476.314.751.555C12.36 7.775 13 8.527 13 9.5a.5.5 0 0 1-.5.5h-4v4.5c0 .276-.224 1.5-.5 1.5s-.5-1.224-.5-1.5V10h-4a.5.5 0 0 1-.5-.5c0-.973.64-1.725 1.17-2.189A6 6 0 0 1 5 6.708V2.277a3 3 0 0 1-.354-.298C4.342 1.674 4 1.179 4 .5a.5.5 0 0 1 .146-.354\" />\n                        </svg>\n                    </button>\n                </div>\n\n                <button type=\"button\" class=\"pz-nt-botao pz-nt-cinza pz-nt-botao-barra\" data-nova-nota aria-label=\"Nova nota\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4\" />\n                    </svg>\n                </button>\n            </div>\n\n            <div class=\"pz-nt-lista\" id=\"notasLista\"></div>\n        </div>\n\n        <div class=\"pz-nt-editor\">\n            <div class=\"pz-nt-editor-topo\">\n                <button type=\"button\" id=\"notasVoltar\" class=\"pz-nt-voltar\" aria-label=\"Voltar para a lista de notas\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path fill-rule=\"evenodd\" d=\"M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0\" />\n                    </svg>\n                </button>\n\n                <input type=\"text\" id=\"notaTitulo\" class=\"pz-nt-campo-titulo\" placeholder=\"Título\" maxlength=\"100\" />\n\n                <span id=\"notasContagem\" class=\"pz-nt-contagem\" hidden></span>\n            </div>\n\n            <textarea id=\"notaTexto\" class=\"pz-nt-texto\" placeholder=\"Escreva suas notas aqui\"></textarea>\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Notificacoes/Index"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
ViewData["Title"] = "Notificações";
Layout = "_LayoutPainel";
var categorias = ["Ajustes", "Anúncio", "Doação", "Perfil", "Segurança"];
Model.forEach(function (n) {
        var nome = n.Categoria || "Geral";

        if (!categorias.includes(nome)) {
            categorias.push(nome);
        }
    });
var prazo = ViewBag.Prazo;
var ultimoDia = null;
function NomeDia(d) { var dif = Math.round((Hoje() - ParseData(d)) / 86400000); return dif === 0 ? "Hoje" : dif === 1 ? "Ontem" : FormatarData(d); }

__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/notificacoes.css"+"?v=1";
__o+="\" />\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/filtros.css"+"?v=1";
__o+="\" />\n\n<style>\n    .pz-n-filtro-titulo {\n        display: none;\n    }\n\n    .pz-n-fundo {\n        display: none;\n    }\n\n    .pz-n-tabela .pz-n-dia {\n        display: none;\n    }\n\n    .pz-n-seg {\n        display: inline;\n    }\n\n    @media (max-width: 767.98px) {\n        body .pz-n-pagina {\n            height: auto;\n        }\n\n        body .pz-n-topo {\n            flex-wrap: nowrap;\n            margin-bottom: 4px;\n        }\n\n        body .pz-n-filtro-titulo {\n            display: flex;\n            align-items: center;\n            justify-content: center;\n            flex-shrink: 0;\n            width: 40px;\n            height: 40px;\n            padding: 0;\n            border: 0;\n            border-radius: 50%;\n            background-color: #e9ecef;\n            color: #333333;\n        }\n\n            body .pz-n-filtro-titulo.ativo {\n                background-color: #03a057;\n                color: #ffffff;\n            }\n\n        body.dark-mode .pz-n-filtro-titulo {\n            background-color: #383838;\n            color: #eeeeee;\n        }\n\n            body.dark-mode .pz-n-filtro-titulo.ativo {\n                background-color: #03a057;\n                color: #ffffff;\n            }\n\n        body .pz-n-fundo:not([hidden]) {\n            position: fixed;\n            inset: 0;\n            z-index: 1050;\n            display: block;\n            background-color: rgba(0, 0, 0, 0.5);\n        }\n\n        body .pz-n-lateral > .pz-f-painel.aberto {\n            position: fixed;\n            top: 50%;\n            left: 50%;\n            z-index: 1051;\n            display: flex;\n            flex-direction: column;\n            gap: 8px;\n            width: min(92vw, 360px);\n            max-height: 80vh;\n            padding: 12px;\n            overflow-y: auto;\n            border-radius: 24px;\n            background-color: #f8f9fa;\n            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.3);\n            transform: translate(-50%, -50%);\n        }\n\n        body.dark-mode .pz-n-lateral > .pz-f-painel.aberto {\n            background-color: #1f1f1f;\n        }\n\n        body .pz-n-grade {\n            gap: 6px;\n        }\n\n        body .pz-n-lateral > .pz-f-barra {\n            display: none;\n        }\n\n        body .pz-n-card.pz-n-conteudo,\n        body.dark-mode .pz-n-card.pz-n-conteudo {\n            padding: 0;\n            border: 0;\n            border-radius: 0;\n            background-color: transparent;\n        }\n\n        body .pz-n-contagem {\n            margin-bottom: 4px;\n            font-size: 0.8rem;\n        }\n\n        body .pz-n-seg {\n            display: none;\n        }\n\n        body .pz-n-tabela .pz-n-dia {\n            display: block;\n        }\n\n            body .pz-n-tabela .pz-n-dia td {\n                display: block;\n                padding: 0;\n                border: 0;\n                color: #777777;\n                font-size: 0.75rem;\n                font-weight: 600;\n                text-align: center;\n            }\n\n            body .pz-n-tabela .pz-n-dia {\n                margin: 12px 0 6px;\n            }\n\n        body .pz-n-tabela .pz-n-linha {\n            display: flex;\n            flex-direction: column;\n            align-items: stretch;\n            width: fit-content;\n            max-width: 88%;\n            margin: 0 auto 6px;\n            padding: 8px 12px 5px;\n            border: 0;\n            border-radius: 16px;\n            background-color: #ffffff;\n            box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n            text-align: left;\n        }\n\n            body .pz-n-tabela .pz-n-linha[hidden] {\n                display: none;\n            }\n\n            body .pz-n-tabela .pz-n-linha td:nth-child(1),\n            body .pz-n-tabela .pz-n-linha td:nth-child(3) {\n                display: none;\n            }\n\n            body .pz-n-tabela .pz-n-linha td:nth-child(4) {\n                order: 1;\n                flex: none;\n                margin: 0;\n                font-size: 0.9rem;\n                font-weight: 400;\n                color: inherit;\n                text-align: left;\n            }\n\n            body .pz-n-tabela .pz-n-linha td:nth-child(2) {\n                order: 2;\n                align-self: flex-end;\n                margin-top: 2px;\n                font-size: 0.68rem;\n                color: #888888;\n            }\n\n                body .pz-n-tabela .pz-n-linha td:nth-child(2)::before {\n                    content: none;\n                    margin: 0;\n                }\n\n        body.dark-mode .pz-n-tabela .pz-n-linha {\n            border: 0;\n            background-color: #2b2b2b;\n            box-shadow: none;\n        }\n\n            body.dark-mode .pz-n-tabela .pz-n-linha td:nth-child(2),\n            body.dark-mode .pz-n-tabela .pz-n-dia td {\n                color: #bbbbbb;\n            }\n    }\n</style>\n\n<div class=\"pz-n-pagina\">\n    <div class=\"pz-n-topo\">\n        <h4>Notificações</h4>\n\n        <button type=\"button\" id=\"botaoFiltrosTitulo\" class=\"pz-n-filtro-titulo\" aria-label=\"Filtros\">\n            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path d=\"M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z\" />\n            </svg>\n        </button>\n    </div>\n\n    <div class=\"pz-n-grade\">\n        <div class=\"pz-n-lateral\">\n            <div class=\"pz-n-card pz-f-barra\">\n                <input type=\"search\" id=\"filtroBusca\" class=\"form-control pz-n-busca\" placeholder=\"Buscar notificações\" />\n\n                <button type=\"button\" id=\"botaoFiltros\" class=\"pz-f-botao\" aria-label=\"Filtros\" aria-expanded=\"false\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z\" />\n                    </svg>\n                </button>\n            </div>\n\n            <div class=\"pz-f-painel\" id=\"painelFiltros\">\n                <div class=\"pz-n-card pz-n-categorias\">\n                    <h6 class=\"pz-n-titulo pz-n-primeiro\">Filtros:</h6>\n                    <label class=\"pz-n-opcao pz-n-todas\">\n                        <input type=\"checkbox\" id=\"filtroTodas\" checked />\n                        Todas\n                    </label>\n\n                    <h6 class=\"pz-n-titulo\">Categorias:</h6>\n                    ";
for (const categoria of categorias) {
__o+="<label class=\"pz-n-opcao\">\n                            <input type=\"checkbox\" class=\"filtro-categoria\"";
__o+=__attr("value",categoria);
__o+=" />\n                            ";
__o+=__esc(categoria);
__o+="\n                        </label>";
__o+="\n";
}
__o+="\n                </div>\n\n                <div class=\"pz-n-card\">\n                    <h6 class=\"pz-n-titulo pz-n-primeiro\">Filtrar por data</h6>\n                    <input type=\"date\" id=\"filtroData\" class=\"form-control pz-n-data\" />\n                </div>\n            </div>\n        </div>\n\n        <div class=\"pz-n-card pz-n-conteudo\">\n            <p class=\"pz-n-contagem\"><span id=\"totalNotificacoes\">";
__o+=__esc(Model.length);
__o+="</span> notificações</p>\n\n            <div class=\"pz-n-rolagem\">\n                <table class=\"pz-n-tabela\">\n                    <thead>\n                        <tr>\n                            <th>Data</th>\n                            <th>Hora</th>\n                            <th>Categoria</th>\n                            <th>Notificação</th>\n                        </tr>\n                    </thead>\n                    <tbody>\n                        ";
for (const n of Model) {
var categoria = n.Categoria || "Geral";
var dia = n.DataNotificacao.slice(0, 10);
if (ultimoDia != dia) {
__o+="<tr class=\"pz-n-dia\"><td colspan=\"4\">";
__o+=__esc(NomeDia(dia));
__o+="</td></tr>";
__o+="\n";
ultimoDia = dia;
}
__o+="<tr class=\"pz-n-linha\"";
__o+=__attr("data-categoria",categoria);
__o+=__attr("data-data",n.DataNotificacao.slice(0, 10));
__o+=">\n                                <td>";
__o+=__esc(FormatarData(n.DataNotificacao));
__o+="</td>\n                                <td>";
__o+=__esc(n.DataNotificacao.slice(11, 16));
__o+="<span class=\"pz-n-seg\">";
__o+=__esc(n.DataNotificacao.slice(16, 19));
__o+="</span></td>\n                                <td>";
__o+=__esc(categoria);
__o+="</td>\n                                <td>\n                                    <strong>";
__o+=__esc(n.Titulo);
__o+="</strong>\n                                    ";
if (!string.IsNullOrEmpty(n.Texto)) {
__o+="<div class=\"pz-n-detalhe\">";
__o+=__esc(n.Texto);
__o+="</div>";
__o+="\n";
}
__o+="\n                                </td>\n                            </tr>";
__o+="\n";
}
__o+="\n                    </tbody>\n                </table>\n\n                <p id=\"semNotificacoes\" class=\"pz-n-vazio\"";
__o+=__attr("hidden",Model.length > 0);
__o+=">Nenhuma notificação por aqui.</p>\n\n                ";
if (prazo > 0) {
__o+="<p class=\"pz-n-aviso\">\n                        As notificações são excluídas automaticamente após ";
__o+=__esc(prazo);
__o+=" dias.\n                        Você pode mudar isso em <a href=\"";
__o+=__esc(Url.Action("Ajustes","Estabelecimentos",{}));
__o+="#notificacoes\">Ajustes</a>.\n                    </p>";
__o+="\n";
}
__o+="\n            </div>\n        </div>\n    </div>\n</div>\n\n";
secoes.Scripts=(function(){let __o="";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/notificacoes-estabelecimento.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
__o+="<script>\n        (function () {\n            var corpo = document.querySelector('.pz-n-tabela tbody');\n            var botaoTitulo = document.getElementById('botaoFiltrosTitulo');\n            var botaoOriginal = document.getElementById('botaoFiltros');\n            var painel = document.getElementById('painelFiltros');\n            var fundo = document.createElement('div');\n\n            fundo.className = 'pz-n-fundo';\n            fundo.hidden = true;\n            document.body.appendChild(fundo);\n\n            function ajustarDias() {\n                corpo.querySelectorAll('.pz-n-dia').forEach(function (dia) {\n                    var visivel = false;\n                    var proximo = dia.nextElementSibling;\n\n                    while (proximo && !proximo.classList.contains('pz-n-dia')) {\n                        if (proximo.offsetParent !== null) {\n                            visivel = true;\n                        }\n\n                        proximo = proximo.nextElementSibling;\n                    }\n\n                    dia.classList.toggle('pz-oculto-busca', !visivel);\n                });\n            }\n\n            function sincronizar() {\n                var aberto = painel.classList.contains('aberto');\n\n                fundo.hidden = !aberto;\n                botaoTitulo.classList.toggle('ativo', aberto);\n            }\n\n            botaoTitulo.addEventListener('click', function () {\n                botaoOriginal.click();\n            });\n\n            fundo.addEventListener('click', function () {\n                botaoOriginal.click();\n            });\n\n            new MutationObserver(sincronizar).observe(painel, {\n                attributes: true,\n                attributeFilter: ['class']\n            });\n\n            new MutationObserver(ajustarDias).observe(corpo, {\n                attributes: true,\n                subtree: true,\n                attributeFilter: ['hidden', 'style', 'class']\n            });\n\n            ajustarDias();\n        })();\n    </script>";
__o+="\n";
return __o;})();
return {html:__o,layout:Layout,secoes};
};
Views["Perfil/Index"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Beneficiario";
__o+="\n";
ViewData["Title"] = "Meu perfil";
__o+="\n\n<div class=\"mx-auto py-3\" style=\"max-width:640px;\">\n    <h3 class=\"mb-4\">Meu perfil</h3>\n\n    ";
__o+=__partial("_FormPerfil",Model,ctx);
__o+="\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Perfil/_FormPerfil"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Beneficiario";
__o+="\n";
var editando = ViewData["Editando"] || false;
var oculto = editando ? "" : "d-none";
var temFoto = !string.IsNullOrEmpty(Model.ImagemCaminho);
var inicial = string.IsNullOrWhiteSpace(Model.NomeCompleto) ? "?" : Model.NomeCompleto.trim().substring(0, 1).toUpperCase();
__o+="\n\n<style>\n    .pz-form-perfil fieldset.pz-campos[disabled] {\n        display: none;\n    }\n\n    .pz-perfil-topo {\n        display: flex;\n        flex-direction: column;\n        align-items: center;\n        margin-bottom: 20px;\n    }\n\n    .pz-foto-wrap {\n        position: relative;\n        width: 96px;\n        height: 96px;\n    }\n\n    .pz-foto {\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        width: 96px;\n        height: 96px;\n        overflow: hidden;\n        border-radius: 50%;\n        background-color: #e8f0eb;\n        color: #03a057;\n        font-size: 2.2rem;\n        font-weight: 700;\n    }\n\n    .pz-foto-img {\n        width: 100%;\n        height: 100%;\n        object-fit: cover;\n    }\n\n    .pz-foto-lapis {\n        position: absolute;\n        right: -2px;\n        bottom: -2px;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        width: 32px;\n        height: 32px;\n        padding: 0;\n        border: 2px solid #ffffff;\n        border-radius: 50%;\n        background-color: #03a057;\n        color: #ffffff;\n    }\n\n    .pz-perfil-nome {\n        margin: 12px 0 0;\n        font-size: 1.15rem;\n        font-weight: 700;\n        text-align: center;\n    }\n\n    .pz-foto-erro {\n        margin: 6px 0 0;\n        color: #e5383b;\n        font-size: 0.85rem;\n        text-align: center;\n    }\n\n    .pz-excluir-conta {\n        display: none;\n        margin-top: 24px;\n        padding-top: 12px;\n        border-top: 1px solid #e4e4e4;\n        text-align: center;\n    }\n\n        .pz-excluir-conta.em-edicao,\n        .pz-usuario.editando .pz-excluir-conta {\n            display: block;\n        }\n\n        .pz-excluir-conta summary {\n            display: inline-block;\n            color: #e5383b;\n            font-size: 0.85rem;\n            font-weight: 600;\n            cursor: pointer;\n            list-style: none;\n        }\n\n            .pz-excluir-conta summary::-webkit-details-marker {\n                display: none;\n            }\n\n    .pz-excluir-form {\n        margin-top: 12px;\n        text-align: left;\n    }\n\n        .pz-excluir-form p {\n            margin: 0 0 10px;\n            color: #777777;\n            font-size: 0.85rem;\n            text-align: center;\n        }\n\n        .pz-excluir-form .form-control {\n            margin-bottom: 10px;\n        }\n\n    body.dark-mode .pz-foto {\n        background-color: #2a2a2a;\n    }\n\n    body.dark-mode .pz-foto-lapis {\n        border-color: #1e1e1e;\n    }\n\n    body.dark-mode .pz-excluir-conta {\n        border-top-color: #3c3c3c;\n    }\n\n    body.dark-mode .pz-excluir-form p {\n        color: #bbbbbb;\n    }\n</style>\n\n";
if (TempData["Sucesso"] != null) {
__o+="<div class=\"alert alert-success\">";
__o+=__esc(TempData["Sucesso"]);
__o+="</div>";
__o+="\n";
}
__o+="\n\n";
if (TempData["Erro"] != null) {
__o+="<div class=\"alert alert-danger\">";
__o+=__esc(TempData["Erro"]);
__o+="</div>";
__o+="\n";
}
__o+="\n\n<form method=\"post\" enctype=\"multipart/form-data\" class=\"pz-form-perfil p-2\" action=\"";
__o+=__esc(Url.Action("Index","Perfil",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n    <div class=\"";
__o+="text-danger "+__esc(__classeResumo(ModelState,"All"));
__o+="\" data-valmsg-summary=\"true\">";
__o+=__resumoValidacao(ModelState,"All");
__o+="</div>\n\n    <input type=\"hidden\" name=\"senhaAtual\" value=\"\" />\n\n    <div class=\"pz-perfil-topo\">\n        <div class=\"pz-foto-wrap\">\n            <div class=\"pz-foto\">\n                <img class=\"";
__o+="pz-foto-img "+__esc(temFoto ? "" : "d-none");
__o+="\"";
__o+=__attr("src",temFoto ? Imagem(Model.ImagemCaminho) : "");
__o+=" alt=\"Foto de perfil\" />\n                <span class=\"";
__o+="pz-foto-inicial "+__esc(temFoto ? "d-none" : "");
__o+="\">";
__o+=__esc(inicial);
__o+="</span>\n            </div>\n            <button type=\"button\" class=\"";
__o+="pz-foto-lapis pz-edicao "+__esc(oculto);
__o+="\" aria-label=\"Trocar foto\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"15\" height=\"15\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path d=\"M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325\" />\n                </svg>\n            </button>\n            <input type=\"file\" name=\"Imagem\" accept=\".png,.jpg,.jpeg\" hidden />\n        </div>\n        <p class=\"pz-foto-erro\" hidden></p>\n        <h5 class=\"pz-perfil-nome\">";
__o+=__esc(Model.NomeCompleto);
__o+="</h5>\n    </div>\n\n    <fieldset class=\"pz-campos\"";
__o+=__attr("disabled",!editando);
__o+=">\n        <div class=\"row g-3\">\n            <div class=\"col-12\">\n                <label class=\"form-label\"";
__o+=" for=\"NomeCompleto\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"NomeCompleto"));
__o+="</label>\n                <input class=\"";
__o+="form-control"+__esc(__classeCampo(ModelState,"NomeCompleto"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"NomeCompleto",["class"]);
__o+=" />\n            </div>\n            <div class=\"col-md-6\">\n                <label class=\"form-label\">Nome de usuário</label>\n                <input class=\"form-control\"";
__o+=__attr("value",Model.NomeUsuario);
__o+=" disabled />\n            </div>\n            <div class=\"col-md-6\">\n                <label class=\"form-label\"";
__o+=" for=\"EmailUsuario\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"EmailUsuario"));
__o+="</label>\n                <input class=\"";
__o+="form-control"+__esc(__classeCampo(ModelState,"EmailUsuario"));
__o+="\"";
__o+=Campos.input(ModeloTipo,Model,"EmailUsuario",["class"]);
__o+=" />\n            </div>\n            <div class=\"";
__o+="col-12 text-center pz-edicao "+__esc(oculto);
__o+="\">\n                <button type=\"button\" class=\"btn btn-light border rounded-pill px-4 pz-alterar-senha\">Alterar senha</button>\n            </div>\n            <div class=\"col-12 pz-nova-senha d-none\">\n                <label for=\"novaSenha\" class=\"form-label\">Nova senha</label>\n                <input id=\"novaSenha\" name=\"novaSenha\" type=\"password\" class=\"form-control\" autocomplete=\"new-password\" />\n            </div>\n            <div class=\"col-12 pz-confirmar-senha d-none\">\n                <label for=\"confirmarSenha\" class=\"form-label\">Confirmar nova senha</label>\n                <input id=\"confirmarSenha\" name=\"confirmarSenha\" type=\"password\" class=\"form-control\" autocomplete=\"new-password\" />\n            </div>\n        </div>\n    </fieldset>\n\n    <div class=\"text-center mt-4\">\n        <button type=\"button\" class=\"";
__o+="btn btn-success BotaoVerde pz-editar "+__esc(editando ? "d-none" : "");
__o+="\">Editar perfil</button>\n        <button type=\"submit\" class=\"";
__o+="btn btn-success BotaoVerde pz-salvar "+__esc(oculto);
__o+="\" disabled>Salvar</button>\n        <button type=\"button\" class=\"";
__o+="btn btn-light BotaoCinza border rounded-pill px-4 ms-2 pz-cancelar "+__esc(oculto);
__o+="\">Cancelar</button>\n    </div>\n\n    <div class=\"";
__o+="text-center mt-4 pt-3 border-top pz-tema "+__esc(editando ? "d-none" : "");
__o+="\">\n        <label class=\"form-label d-block fw-semibold mb-2\">Aparência</label>\n        <div class=\"d-inline-flex bg-light border p-1 rounded-pill\" role=\"group\" aria-label=\"Seleção de Tema\">\n            <button type=\"button\" id=\"btn-theme-light\" class=\"btn btn-theme-toggle rounded-pill px-4 py-2 fw-medium border-0\">Claro</button>\n            <button type=\"button\" id=\"btn-theme-dark\" class=\"btn btn-theme-toggle rounded-pill px-4 py-2 fw-medium border-0\">Escuro</button>\n        </div>\n    </div>\n</form>\n\n<details class=\"";
__o+="pz-excluir-conta "+__esc(editando ? "em-edicao" : "");
__o+="\">\n    <summary>Excluir conta</summary>\n\n    <form method=\"post\" class=\"pz-excluir-form\" action=\"";
__o+=__esc(Url.Action("Excluir","Perfil",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n        <p>Seus dados são apagados e essa ação não pode ser desfeita. Digite sua senha atual para confirmar.</p>\n        <input type=\"password\" name=\"senhaAtual\" class=\"form-control\" placeholder=\"Senha atual\" autocomplete=\"current-password\" required />\n        <button type=\"submit\" class=\"btn btn-danger rounded-pill w-100\">Excluir minha conta</button>\n    </form>\n</details>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_Acesso"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="LoginViewModel";
__o+="\n<div class=\"login-conteudo w-100 px-4\">\n    <div class=\"text-center mb-3\">\n        <img src=\"";
__o+=__esc(BASE)+"img/logo-pague-zero-animado.svg";
__o+="\" alt=\"Logo Pague Zero\" style=\"width:40px;height:40px;\" />\n        <h2 class=\"Font1 mt-2 mb-0\">Pague Zero</h2>\n        <h4 class=\"Font2\">Doe antes de vencer.</h4>\n    </div>\n\n    <form id=\"formLogin\" method=\"post\" action=\"";
__o+=__esc(Url.Action("Login","Conta",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n        <div class=\"form-group FontCinza\">\n            <label class=\"control-label\"";
__o+=" for=\"Identificador\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Identificador"));
__o+="</label>\n            <input class=\"";
__o+="form-control Camp_Login"+__esc(__classeCampo(ModelState,"Identificador"));
__o+="\" autocomplete=\"username\"";
__o+=Campos.input(ModeloTipo,Model,"Identificador",["class","autocomplete"]);
__o+=" />\n            <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Identificador"));
__o+="\" data-valmsg-for=\"Identificador\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Identificador"])||"");
__o+="</span>\n        </div>\n\n        <div class=\"form-group FontCinza mt-2\">\n            <label class=\"control-label\"";
__o+=" for=\"Senha\">";
__o+=__esc(Campos.rotulo(ModeloTipo,"Senha"));
__o+="</label>\n            <div class=\"position-relative w-100\">\n                <input type=\"password\" class=\"";
__o+="form-control Camp_Login pe-5"+__esc(__classeCampo(ModelState,"Senha"));
__o+="\" id=\"inputSenha\" autocomplete=\"current-password\"";
__o+=Campos.input(ModeloTipo,Model,"Senha",["type","class","id","autocomplete"]);
__o+=" />\n                <button type=\"button\" class=\"btn btn-link text-secondary p-0 border-0 position-absolute end-0 top-50 translate-middle-y me-3\" id=\"btnToggleSenha\" style=\"z-index: 5; text-decoration: none;\">\n                    <svg id=\"iconeOlho\" xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z\" />\n                        <path d=\"M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0\" />\n                    </svg>\n                </button>\n            </div>\n            <span class=\"";
__o+="text-danger "+__esc(__classeValidacao(ModelState,"Senha"));
__o+="\" data-valmsg-for=\"Senha\" data-valmsg-replace=\"true\">";
__o+=__esc((ModelState&&ModelState["Senha"])||"");
__o+="</span>\n        </div>\n\n        ";
var erro = ViewData["Erro"];
__o+="\n        ";
if (typeof erro === "string") {
__o+="<p class=\"text-danger text-center small mt-3 mb-0\">";
__o+=__esc(erro);
__o+="</p>";
__o+="\n";
}
__o+="\n\n        <div class=\"form-group d-flex justify-content-center\">\n            <input type=\"submit\" value=\"Entrar\" class=\"btn btn-success mt-3 BotaoVerde\" />\n        </div>\n    </form>\n\n    ";
__o+=__partial("_BotaoGoogle","login",ctx);
__o+="\n\n    <p class=\"d-flex align-items-center justify-content-center mt-3 mb-0\">\n        Ainda não tem conta?\n        <a href=\"#\" data-abrir-cadastro class=\"Link_verde ms-1\">Criar conta</a>\n    </p>\n\n    <p class=\"pz-links-legais\">\n        <a target=\"_blank\" rel=\"noopener\" href=\"";
__o+=__esc(Url.Action("Termos","Home",{}));
__o+="\">Termos de uso</a>\n        <span aria-hidden=\"true\">&bull;</span>\n        <a target=\"_blank\" rel=\"noopener\" href=\"";
__o+=__esc(Url.Action("Privacy","Home",{}));
__o+="\">Privacidade</a>\n    </p>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_AvisoInatividade"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="\n";
var mostrar = false;
var ehEstabelecimento = User.IsInRole("Estabelecimento");
var ehBeneficiario = User.IsInRole("Beneficiario");
if (ehEstabelecimento || ehBeneficiario) {
var tipo = ehEstabelecimento ? "Estabelecimento" : "Beneficiario";
var visto = Dados.inatividades.some(i => i.Tipo == tipo && i.PerfilId == User.Id && i.AvisoVisto);
mostrar = !visto;
}
__o+="\n\n";
if (mostrar) {
__o+="<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/denuncias.css"+"?v=1";
__o+="\" />";
__o+="\n";
__o+="<div id=\"avisoInatividade\" class=\"pz-termo-fundo\" style=\"z-index:3100\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"avisoInatividadeTitulo\">\n        <div class=\"pz-termo-caixa\">\n            <h4 id=\"avisoInatividadeTitulo\">Perfis inativos</h4>\n\n            <p class=\"pz-mestre-texto\">Perfis inativos por 1 ano são excluídos automaticamente, junto com todos os dados.</p>\n\n            ";
if (ehEstabelecimento) {
__o+="<p class=\"pz-mestre-aviso\">Você pode alterar esse tempo para 3 ou 6 meses em Ajustes &gt; Privacidade.</p>";
__o+="\n";
}
__o+="\n\n            <input type=\"hidden\" id=\"avisoInatividadeToken\"";
__o+=__attr("value",Antiforgery.GetAndStoreTokens(Context).RequestToken);
__o+=" />\n\n            <div class=\"pz-termo-botoes\">\n                <button type=\"button\" id=\"avisoInatividadeOk\" class=\"pz-termo-aceitar\">Entendi</button>\n            </div>\n        </div>\n    </div>";
__o+="\n";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/aviso-inatividade.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
}
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_BarraBusca"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<div class=\"pz-barra pz-barra-busca\">\n    <button type=\"button\" class=\"pz-circulo pz-fechar-busca\" aria-label=\"Fechar pesquisa\">\n        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n            <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\" />\n        </svg>\n    </button>\n    <input type=\"text\" class=\"pz-busca-input\" placeholder=\"Buscar produtos ou estabelecimentos\" maxlength=\"80\" autocomplete=\"off\" />\n    <button type=\"button\" class=\"pz-circulo pz-buscar\" aria-label=\"Pesquisar\">\n        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n            <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n        </svg>\n    </button>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_BotaoGoogle"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="string";
__o+="\n";
var tipo = Model == "login" ? null : Model;
var texto = tipo == null ? "Entrar com o Google" : "Cadastrar com o Google";
__o+="\n\n<div class=\"mt-3\">\n    <a class=\"d-flex align-items-center justify-content-center gap-2 rounded-pill py-2 text-decoration-none\" style=\"background-color:#ffffff;color:#3c4043;border:1px solid #dadce0;font-weight:500;\" href=\"";
__o+=__esc(Url.Action("GoogleEntrar","Conta",{"tipo":tipo}));
__o+="\">\n        <svg width=\"18\" height=\"18\" viewBox=\"0 0 48 48\" aria-hidden=\"true\">\n            <path fill=\"#EA4335\" d=\"M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z\" />\n            <path fill=\"#4285F4\" d=\"M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z\" />\n            <path fill=\"#FBBC05\" d=\"M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z\" />\n            <path fill=\"#34A853\" d=\"M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z\" />\n        </svg>\n        <span>";
__o+=__esc(texto);
__o+="</span>\n    </a>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_CardAnuncio"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Anuncio";
__o+="\n";
var dias = Dias(Model.DataVencimento);
__o+="\n\n<div class=\"pz-anuncio h-100 btn-detalhes-anuncio\"";
__o+=__attr("data-id",Model.Id);
__o+=">\n    ";
if (!string.IsNullOrEmpty(Model.ImagemCaminho)) {
__o+="<div class=\"anuncio-imagem pz-anuncio-imagem\">\n            <img";
__o+=__attr("src",Imagem(Model.ImagemCaminho));
__o+=__attr("alt",Model.Nome);
__o+=" />\n        </div>";
__o+="\n";
}
__o+="\n    <div class=\"pz-anuncio-corpo\">\n        <h5 class=\"pz-anuncio-nome\">";
__o+=__esc(Model.Nome);
__o+="</h5>\n        <p class=\"pz-anuncio-loja\">";
__o+=__esc(Model.Estabelecimento.NomeEstabelecimento);
__o+="</p>\n        <div class=\"pz-anuncio-rodape\">\n            <span class=\"pz-anuncio-qtd\">";
__o+=__esc(Model.Quantidade);
__o+="<span class=\"pz-un\"> un.</span></span>\n            <span class=\"";
__o+="badge pz-anuncio-selo text-bg-"+__esc(dias <= 5 ? "danger" : dias <= 10 ? "warning" : "success");
__o+="\">\n                ";
if (dias == 0) {
__o+="Vence hoje";
}
else if (dias == 1) {
__o+="Vence amanhã";
}
else {
__o+="<span class=\"pz-selo-prefixo\">Vence em </span>";
__o+="\n";
__o+=__esc(dias);
__o+=" dias";
}
__o+="\n            </span>\n            ";
if (User.IsInRole("Beneficiario") || !(User.Identity?.IsAuthenticated ?? false)) {
__o+="<button type=\"button\" class=\"pz-anuncio-mais btn-adicionar-carrinho d-inline-flex align-items-center justify-content-center p-0\"";
__o+=__attr("data-id",Model.Id);
__o+=" aria-label=\"Adicionar ao carrinho\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n                        <path d=\"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4\" />\n                    </svg>\n                </button>";
__o+="\n";
}
__o+="\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_CardDestaque"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="Anuncio";
__o+="\n";
var dias = Dias(Model.DataVencimento);
var cor = dias <= 5 ? "danger" : dias <= 10 ? "warning" : "success";
var texto = dias == 0 ? "Vence hoje" : dias == 1 ? "Vence amanhã" : "Vence em " + dias + " dias";
__o+="\n\n<div class=\"pz-destaque btn-detalhes-anuncio\"";
__o+=__attr("data-id",Model.Id);
__o+=">\n    ";
if (!string.IsNullOrEmpty(Model.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(Model.ImagemCaminho));
__o+=__attr("alt",Model.Nome);
__o+=" class=\"pz-destaque-foto\" />";
__o+="\n";
}
__o+="\n\n    <div class=\"pz-destaque-topo\">\n        <div class=\"d-flex align-items-center gap-2\">\n            <span class=\"pz-destaque-info\">";
__o+=__esc(Model.Quantidade);
__o+="<span class=\"pz-un\"> un.</span></span>\n            ";
if (User.IsInRole("Beneficiario") || !(User.Identity?.IsAuthenticated ?? false)) {
__o+="<button type=\"button\" class=\"pz-destaque-mais btn-adicionar-carrinho d-inline-flex align-items-center justify-content-center p-0\"";
__o+=__attr("data-id",Model.Id);
__o+=" aria-label=\"Adicionar ao carrinho\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n                        <path d=\"M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4\" />\n                    </svg>\n                </button>";
__o+="\n";
}
__o+="\n        </div>\n        <span class=\"";
__o+="pz-destaque-info text-bg-"+__esc(cor);
__o+="\">";
__o+=__esc(texto);
__o+="</span>\n    </div>\n\n    <div class=\"pz-destaque-base\">\n        <div class=\"pz-destaque-loja\">";
__o+=__esc(Model.Estabelecimento.NomeEstabelecimento);
__o+="</div>\n        <div class=\"pz-destaque-nome\">";
__o+=__esc(Model.Nome);
__o+="</div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_Comprovante"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var primeiro = Model[0];
var dataHora = primeiro.DataResgatado ? FormatarData(primeiro.DataResgatado) + " às " + String(primeiro.DataResgatado).slice(11, 16) : "-";
var estabelecimento = primeiro.Anuncio.Estabelecimento.NomeEstabelecimento || "-";
var beneficiario = primeiro.Carrinho.Beneficiario.NomeCompleto || "-";
var codigo = primeiro.Carrinho.Codigo || "-";
var produtos = [];
Model.forEach(function (i) {
        var g = produtos.find(function (p) { return p.Item.AnuncioId == i.AnuncioId; });
        if (g) { g.Qtd++; } else { produtos.push({ Item: i, Qtd: 1 }); }
    });
var textoCompartilhar = "Comprovante de doação - Pague Zero\n"
        + "Data: " + dataHora + "\n"
        + "Estabelecimento: " + estabelecimento + "\n"
        + "Retirado por: " + beneficiario + "\n"
        + "Código do carrinho: " + codigo + "\n"
        + "Produtos: " + produtos.map(function (p) { return p.Item.Anuncio.Nome + " (" + p.Qtd + " un.)"; }).join(", ");
__o+="\n\n<style>\n    @media print {\n        html, body {\n            height: 0 !important;\n            overflow: hidden !important;\n        }\n\n            body * {\n                visibility: hidden;\n            }\n\n        #comprovante, #comprovante * {\n            visibility: visible;\n        }\n\n        #comprovante {\n            position: fixed;\n            top: 0;\n            left: 0;\n            right: 0;\n            margin: 0 auto;\n            width: 460px;\n            transform: scale(1.4);\n            transform-origin: top center;\n            border: 1px solid #ced4da;\n        }\n\n            #comprovante, #comprovante * {\n                -webkit-print-color-adjust: exact;\n                print-color-adjust: exact;\n            }\n\n                #comprovante .btn-close {\n                    display: none;\n                }\n    }\n</style>\n\n<div class=\"modal fade\" id=\"modalComprovante\" tabindex=\"-1\" aria-hidden=\"true\">\n    <div class=\"modal-dialog modal-dialog-centered modal-dialog-scrollable\">\n        <div class=\"modal-content border-0 rounded-4 overflow-hidden\">\n\n            <div class=\"modal-body p-0\">\n                <div id=\"comprovante\" class=\"bg-white\">\n\n                    <div class=\"bg-success text-white text-center py-4 px-3 position-relative\">\n                        <button type=\"button\" class=\"btn-close btn-close-white position-absolute top-0 end-0 m-3\" data-bs-dismiss=\"modal\" aria-label=\"Fechar\"></button>\n\n                        <div class=\"d-inline-flex align-items-center justify-content-center rounded-circle bg-white text-success mb-2\" style=\"width:60px;height:60px;\">\n                            <svg width=\"34\" height=\"34\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 12.5l4.5 4.5L19 7.5\"></path></svg>\n                        </div>\n                        <div class=\"fs-4 fw-bold\">Doação confirmada!</div>\n                        <div class=\"small opacity-75\">Comprovante de doação &middot; Pague Zero</div>\n                    </div>\n\n                    <div class=\"p-4\">\n                        <div class=\"row g-3\">\n                            <div class=\"col-6\">\n                                <div class=\"small text-muted\">Data e hora</div>\n                                <div class=\"fw-semibold\">";
__o+=__esc(dataHora);
__o+="</div>\n                            </div>\n                            <div class=\"col-6\">\n                                <div class=\"small text-muted\">Código do carrinho</div>\n                                <div class=\"fw-semibold font-monospace\">";
__o+=__esc(codigo);
__o+="</div>\n                            </div>\n                            <div class=\"col-6\">\n                                <div class=\"small text-muted\">Estabelecimento</div>\n                                <div class=\"fw-semibold\">";
__o+=__esc(estabelecimento);
__o+="</div>\n                            </div>\n                            <div class=\"col-6\">\n                                <div class=\"small text-muted\">Retirado por</div>\n                                <div class=\"fw-semibold\">";
__o+=__esc(beneficiario);
__o+="</div>\n                            </div>\n                        </div>\n\n                        <div class=\"my-3\" style=\"border-top:2px dashed #ced4da;\"></div>\n\n                        <div class=\"fw-bold mb-1\">Produtos doados</div>\n                        <div class=\"list-group list-group-flush\">\n                            ";
for (const p of produtos) {
__o+="<div class=\"list-group-item d-flex align-items-center gap-3 px-0\">\n                                    ";
if (!string.IsNullOrEmpty(p.Item.Anuncio.ImagemCaminho)) {
__o+="<img";
__o+=__attr("src",Imagem(p.Item.Anuncio.ImagemCaminho));
__o+=__attr("alt",p.Item.Anuncio.Nome);
__o+=" width=\"44\" height=\"44\" class=\"rounded object-fit-cover\" />";
__o+="\n";
}
else {
__o+="<div class=\"rounded bg-light border\" style=\"width:44px;height:44px;\"></div>";
__o+="\n";
}
__o+="\n\n                                    <div class=\"flex-fill\">\n                                        <div class=\"fw-semibold\">";
__o+=__esc(p.Item.Anuncio.Nome);
__o+="</div>\n                                        <div class=\"small text-muted\">";
__o+=__esc(p.Item.Anuncio.Categoria);
__o+="</div>\n                                    </div>\n\n                                    <div class=\"fw-semibold\">";
__o+=__esc(p.Qtd);
__o+=" un.</div>\n                                </div>";
__o+="\n";
}
__o+="\n                        </div>\n\n                        <div class=\"d-flex justify-content-between align-items-center bg-success-subtle rounded-3 px-3 py-2 mt-2\">\n                            <span class=\"fw-semibold\">Total de itens</span>\n                            <span class=\"fw-bold fs-5\">";
__o+=__esc(Model.length);
__o+=" un.</span>\n                        </div>\n\n                        <div class=\"my-3\" style=\"border-top:2px dashed #ced4da;\"></div>\n\n                        <p class=\"small text-muted text-center mb-0\">\n                            Este comprovante confirma a retirada dos produtos acima.<br />\n                            Obrigado por ajudar a reduzir o desperdício.\n                        </p>\n                    </div>\n                </div>\n            </div>\n\n            <div class=\"modal-footer border-0 pt-0 px-4 pb-4 gap-2\">\n                <button type=\"button\" class=\"btn btn-success rounded-pill flex-fill m-0\" onclick=\"window.print()\">Imprimir</button>\n                <button type=\"button\" id=\"btnCompartilhar\" class=\"btn btn-outline-success rounded-pill flex-fill m-0\"";
__o+=__attr("data-texto",textoCompartilhar);
__o+=">Compartilhar</button>\n                <button type=\"button\" class=\"btn btn-outline-secondary rounded-pill flex-fill m-0\" data-bs-dismiss=\"modal\">Fechar</button>\n            </div>\n\n        </div>\n    </div>\n</div>\n\n<script>\n    (function () {\n        var btn = document.getElementById('btnCompartilhar');\n        if (btn) {\n            btn.addEventListener('click', async function () {\n                var texto = btn.dataset.texto;\n                try {\n                    if (navigator.share) {\n                        await navigator.share({ title: 'Comprovante de doação', text: texto });\n                    } else {\n                        await navigator.clipboard.writeText(texto);\n                        btn.textContent = 'Copiado!';\n                        setTimeout(function () { btn.textContent = 'Compartilhar'; }, 2000);\n                    }\n                } catch (e) { }\n            });\n        }\n\n        window.addEventListener('load', function () {\n            var el = document.getElementById('modalComprovante');\n            if (el && window.bootstrap) {\n                new bootstrap.Modal(el).show();\n            }\n        });\n    })();\n</script>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_CookieConsentPartial"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="\n";
var showBanner = true;
var cookieString = ".AspNet.Consent=yes; expires=" + new Date(Date.now() + 365 * 86400000).toUTCString() + "; path=/; secure; samesite=none";
__o+="\n\n";
if (showBanner) {
__o+="<div id=\"cookieConsent\" class=\"aviso-dados\" role=\"alert\">\n        <p id=\"cookieTexto\">O Pague Zero usa cookies para manter você conectado e lembrar suas preferências.</p>\n        <p id=\"cookieLista\" hidden>Cookies usados: login (PagueZero.Auth), segurança dos formulários (Antiforgery) e esta confirmação (.AspNet.Consent). Também guardamos no seu aparelho o tema, o modo do menu e das notas.</p>\n        <div class=\"aviso-dados-botoes\">\n            <button type=\"button\" id=\"cookieQuais\" class=\"aviso-dados-secundario\" onclick=\"mostrarCookies()\">Quais?</button>\n            <button type=\"button\"";
__o+=__attr("data-cookie-string",cookieString);
__o+=" onclick=\"aceitarCookies(this)\">OK</button>\n        </div>\n    </div>";
__o+="\n";
__o+="<script>\n        function mostrarCookies() {\n            document.getElementById('cookieTexto').hidden = true;\n            document.getElementById('cookieLista').hidden = false;\n            document.getElementById('cookieQuais').remove();\n            if (window.pzCookieAjustar) {\n                window.pzCookieAjustar();\n            }\n        }\n\n        function aceitarCookies(botao) {\n            document.cookie = botao.dataset.cookieString;\n            var elemento = document.getElementById('cookieConsent');\n            if (elemento) {\n                elemento.remove();\n            }\n            if (window.pzEntrar && window.pzEstado && pzEstado.cookie()) {\n                window.pzEntrar();\n            }\n        }\n    </script>";
__o+="\n";
}
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_Ilha"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<div class=\"pz-ilha\" id=\"pzIlha\" aria-hidden=\"true\">\n    <button type=\"button\" class=\"pz-ilha-esq\" aria-label=\"Carrinho\">\n        <svg class=\"pz-ilha-cart\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2.5 3.5h2.6l2.1 11h10.2l2.1-8.2H6\" /><circle cx=\"9\" cy=\"19.5\" r=\"1.3\" fill=\"currentColor\" /><circle cx=\"17\" cy=\"19.5\" r=\"1.3\" fill=\"currentColor\" /></svg>\n        <svg class=\"pz-ilha-x\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 5l14 14M19 5L5 19\" /></svg>\n    </button>\n    <div class=\"pz-ilha-centro\">\n        <a class=\"pz-ilha-op pz-ilha-mercado\" href=\"";
__o+=__esc(Url.Action("Index","Home",{"categoriaEstabelecimento":"0"}));
__o+="\">Mercados</a>\n        <a class=\"pz-ilha-op pz-ilha-drogaria\" href=\"";
__o+=__esc(Url.Action("Index","Home",{"categoriaEstabelecimento":"1"}));
__o+="\">Drogarias</a>\n        <input type=\"text\" class=\"pz-ilha-campo\" placeholder=\"Buscar produtos e lojas\" maxlength=\"80\" autocomplete=\"off\" enterkeyhint=\"search\" />\n    </div>\n    <button type=\"button\" class=\"pz-ilha-lupa\" aria-label=\"Pesquisar\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\" /><path d=\"M15.5 15.5L21 21\" /></svg>\n    </button>\n</div>\n";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_Layout"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var naHome = ViewContext.RouteData.Values["controller"] == "Home";
__o+="\n\n<!DOCTYPE html>\n<html lang=\"pt-br\">\n<head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0, viewport-fit=cover\" />\n    <meta name=\"theme-color\" content=\"#03A057\" />\n    <title>";
__o+=__esc(ViewData["Title"]);
__o+=" - PagueZero</title>\n\n    <link rel=\"manifest\" href=\"";
__o+=__esc(BASE)+"manifest.json";
__o+="\" />\n    <link rel=\"icon\" type=\"image/x-icon\" href=\"";
__o+=__esc(BASE)+"favicon.ico?v=2";
__o+="\" />\n    <link rel=\"apple-touch-icon\" href=\"";
__o+=__esc(BASE)+"img/pwa/apple-touch-icon.png?v=3";
__o+="\" />\n\n    <link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/notyf/3.10.0/notyf.min.css\" />\n\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"lib/bootstrap/dist/css/bootstrap.min.css";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/site.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/carrinho.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"PagueZero.styles.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/Fontes.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/campos.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/Botao.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/menu.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/confirmacao.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/avaliacoes.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/aviso-dados.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/paisagem.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/visual.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/nova-home.css"+"?v=1";
__o+="\" />\n    <script src=\"";
__o+=__esc(BASE)+"js/mascaras.js"+"?v=1";
__o+="\"></script>\n</head>\n<body class=\"";
__o+="cabecalho-claro"+__esc(naHome ? " pz-hero-ativo pz-so-intro" : "");
__o+="\">\n    ";
__o+=__partial("_AvisoInatividade",undefined,ctx);
__o+="\n\n    <div class=\"container-fluid p-0\" id=\"paginaPrincipal\">\n        <div class=\"d-flex flex-column bg-light min-vh-100\">\n            ";
__o+=__partial("_Menu",undefined,ctx);
__o+="\n            <div class=\"container-fluid flex-grow-1\">\n                <main role=\"main\" class=\"pb-5\">\n                    ";
__o+=(RenderBody());
__o+="\n                </main>\n            </div>\n        </div>\n    </div>\n\n    ";
if (naHome) {
__o+=__partial("_CookieConsentPartial",undefined,ctx);
__o+="\n";
__o+=__partial("_Ilha",undefined,ctx);
__o+="\n";
}
__o+="\n\n    <script src=\"";
__o+=__esc(BASE)+"lib/jquery/dist/jquery.min.js";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"lib/bootstrap/dist/js/bootstrap.bundle.min.js";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/site.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/carrinho.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/painel-anuncio.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/auth.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/notificacoes.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/menu.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/confirmar-limpar.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/instalar.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/avaliacoes.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/denuncias.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/tema-barra.js"+"?v=1";
__o+="\"></script>\n\n    ";
__o+=(Component.InvokeAsync("Notyf"));
__o+="\n\n    ";
__o+=(RenderSection("Scripts"));
__o+="\n\n    <script src=\"";
__o+=__esc(BASE)+"js/nova-home.js"+"?v=1";
__o+="\"></script>\n\n    <script src=\"";
__o+=__esc(BASE)+"motor/shim.js";
__o+="\"></script>\n</body>\n</html>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_LayoutPainel"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var acao = ViewContext.RouteData.Values["action"];
var ctrl = ViewContext.RouteData.Values["controller"];
var ehAjustes = ctrl == "Estabelecimentos" && acao == "Ajustes";
var ehNotificacoes = ctrl == "Notificacoes";
var ehInsights = ctrl == "Insights";
var ehCadastro = ctrl == "Anuncios" && acao == "Create";
var ehDoacao = ctrl == "Doacao";
var ehMeus = ctrl == "Anuncios" && acao == "Index";
var ehNotas = ctrl == "Notas";
var telaBusca = ehInsights ? "insights"
        : ehCadastro ? "cadastro"
        : ehDoacao ? "doacao"
        : ehMeus ? "meus"
        : ehAjustes ? "ajustes"
        : ehNotificacoes ? "notificacoes"
        : "";
var textoBusca = ehInsights ? "Buscar na visão geral"
        : ehCadastro ? "Buscar no histórico"
        : ehDoacao ? "Buscar nas doações"
        : ehMeus ? "Buscar em anúncios"
        : ehAjustes ? "Buscar em ajustes"
        : ehNotificacoes ? "Buscar notificações"
        : "Pesquisar";
var fotoCaminho = null;
var idTexto = User.Id;
if (User.IsInRole("Estabelecimento")) {
var lojaLogada = Dados.estabelecimentos.find(function (e) { return e.Id === idTexto; });
fotoCaminho = lojaLogada ? lojaLogada.ImagemCaminho : null;
}
function Link(ativo) {
        return ativo
            ? "nav-link active d-flex align-items-center gap-2"
            : "nav-link text-dark d-flex align-items-center gap-2";
    }

    function IconeNav(arquivo) {
        return "--pz-icone:url('" + Url.Content("~/img/ico/icones-estaticos/icones-abas/" + arquivo) + "')";
    }

    function Icone(caminho, ativo) {
        var parado = Url.Content("~/img/ico/icones-estaticos/" + caminho);
        var animado = Url.Content("~/img/ico/icones-animados/" + caminho);

        if (!ativo)
            return HtmlString("<img src='" + parado + "' alt='' width='20' height='20' />");

        return HtmlString("<img src='" + animado + "' alt='' width='20' height='20' style='filter:brightness(0) invert(1);' onerror=\"this.onerror=null;this.src='" + parado + "'\" />");
    }

    var ajustesUrl = Url.Action("Ajustes", "Estabelecimentos");
var destinos = [
        { Url: ajustesUrl + "#perfil", Titulo: "Ajustes: Perfil", Texto: "Foto, dados, contato e endereço", Icone: "icones-dashboard/perfil.svg", Busca: "perfil foto nome email telefone cnpj endereco cep rua bairro cidade estado tipo mercado drogaria" },
        { Url: ajustesUrl + "#seguranca", Titulo: "Ajustes: Segurança", Texto: "Alterar senha e excluir conta", Icone: "icones-abas/seguranca.svg", Busca: "seguranca senha trocar alterar excluir apagar conta" },
        { Url: ajustesUrl + "#aparencia", Titulo: "Ajustes: Aparência", Texto: "Tema claro ou escuro", Icone: "icones-abas/sol.svg", Busca: "aparencia tema claro escuro modo noturno" },
        { Url: ajustesUrl + "#menu", Titulo: "Ajustes: Menu", Texto: "Menu flutuante, fixo ou lado do menu", Icone: "icones-dashboard/ajustes.svg", Busca: "menu flutuante fixo esquerda direita lado" },
        { Url: ajustesUrl + "#insights", Titulo: "Ajustes: Insights", Texto: "Período padrão de cada aba de Insights", Icone: "icones-dashboard/insights.svg", Busca: "insights periodo padrao 24h 7 dias mes ano" },
        { Url: ajustesUrl + "#notificacoes", Titulo: "Ajustes: Notificações", Texto: "Exclusão automática de notificações", Icone: "icones-dashboard/notificacoes.svg", Busca: "notificacoes prazo excluir automaticamente dias" },
        { Url: ajustesUrl + "#guia", Titulo: "Ajustes: Guia", Texto: "Tour guiado do sistema", Icone: "icones-abas/guia.svg", Busca: "guia tour tutorial ajuda" },
        { Url: ajustesUrl + "#suporte", Titulo: "Ajustes: Suporte", Texto: "E-mail, telefone e WhatsApp", Icone: "icones-abas/ouvidoria.svg", Busca: "suporte contato email telefone whatsapp ajuda" },
        { Url: ajustesUrl + "#privacidade", Titulo: "Ajustes: Privacidade", Texto: "Política de privacidade da aplicação", Icone: "icones-abas/pasta.svg", Busca: "privacidade dados termos politica" },
        { Url: ajustesUrl + "#instalacao", Titulo: "Ajustes: Instalação", Texto: "Instalar como aplicativo", Icone: "icones-abas/instalacao.svg", Busca: "instalacao instalar webapp aplicativo windows exe baixar" },
        { Url: Url.Action("Index", "Notificacoes"), Titulo: "Notificações", Texto: "Avisos e histórico do estabelecimento", Icone: "icones-dashboard/notificacoes.svg", Busca: "notificacoes avisos alertas historico" },
        { Url: Url.Action("Index", "Insights"), Titulo: "Início", Texto: "Doações, anúncios, acessos e avaliações", Icone: "icones-dashboard/insights.svg", Busca: "inicio visao geral insights graficos doacoes anuncios acessos avaliacoes comentarios" },
        { Url: Url.Action("Create", "Anuncios"), Titulo: "Cadastro de anúncio", Texto: "Criar um novo anúncio de doação", Icone: "icones-dashboard/cadastro.svg", Busca: "cadastro cadastrar criar novo anuncio produto" },
        { Url: Url.Action("Index", "Doacao"), Titulo: "Doação", Texto: "Confirmar doações com o código do carrinho", Icone: "icones-dashboard/doacao.svg", Busca: "doacao confirmar codigo carrinho comprovante historico" },
        { Url: Url.Action("Index", "Anuncios"), Titulo: "Meus anúncios", Texto: "Lista e perfil dos seus anúncios", Icone: "icones-dashboard/meus-anuncios.svg", Busca: "meus anuncios editar excluir lista perfil" },
        { Url: Url.Action("Index", "Notas"), Titulo: "Notas", Texto: "Anotações privadas do estabelecimento", Icone: "icones-abas/notas.svg", Busca: "notas anotacoes lembretes" }
    ];
__o+="\n<!DOCTYPE html>\n<html lang=\"pt-br\">\n<head>\n    <meta charset=\"utf-8\" />\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n    <meta name=\"theme-color\" content=\"#F8F9FA\" />\n    <title>";
__o+=__esc(ViewData["Title"]);
__o+=" - PagueZero</title>\n    <link rel=\"manifest\" href=\"";
__o+=__esc(BASE)+"manifest.json";
__o+="\" />\n    <link rel=\"icon\" type=\"image/x-icon\" href=\"";
__o+=__esc(BASE)+"favicon.ico?v=2";
__o+="\" />\n    <link rel=\"apple-touch-icon\" href=\"";
__o+=__esc(BASE)+"img/pwa/apple-touch-icon.png?v=2";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"lib/bootstrap/dist/css/bootstrap.min.css";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/Fontes.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/campos.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/Botao.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/site.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/carrinho.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/painel.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/painel-tela.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/painel-retrato.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/confirmacao.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/avaliacoes.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/tour.css"+"?v=1";
__o+="\" />\n    <link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/rolagem.css"+"?v=1";
__o+="\" />\n    <script src=\"";
__o+=__esc(BASE)+"js/mascaras.js"+"?v=1";
__o+="\"></script>\n    <style>\n        .nav-pills .nav-link {\n            transition: transform .15s ease, background-color .15s ease;\n        }\n\n            .nav-pills .nav-link:hover {\n                transform: scale(1.04);\n            }\n\n            .nav-pills .nav-link:not(.active):hover {\n                background-color: #E6F6EE !important;\n            }\n\n        aside .form-control:focus {\n            border-color: #03A057;\n            box-shadow: 0 0 0 .25rem rgba(3, 160, 87, .25);\n        }\n\n        input:-webkit-autofill,\n        input:-webkit-autofill:hover,\n        input:-webkit-autofill:focus,\n        input:-webkit-autofill:active,\n        textarea:-webkit-autofill,\n        textarea:-webkit-autofill:hover,\n        textarea:-webkit-autofill:focus,\n        select:-webkit-autofill,\n        select:-webkit-autofill:hover,\n        select:-webkit-autofill:focus {\n            -webkit-text-fill-color: #000000 !important;\n            caret-color: #000000 !important;\n            -webkit-box-shadow: 0 0 0 1000px #ffffff inset !important;\n            box-shadow: 0 0 0 1000px #ffffff inset !important;\n            transition: background-color 9999s ease-in-out 0s;\n        }\n\n        body.dark-mode input:-webkit-autofill,\n        body.dark-mode input:-webkit-autofill:hover,\n        body.dark-mode input:-webkit-autofill:focus,\n        body.dark-mode input:-webkit-autofill:active,\n        body.dark-mode textarea:-webkit-autofill,\n        body.dark-mode textarea:-webkit-autofill:hover,\n        body.dark-mode textarea:-webkit-autofill:focus,\n        body.dark-mode select:-webkit-autofill,\n        body.dark-mode select:-webkit-autofill:hover,\n        body.dark-mode select:-webkit-autofill:focus {\n            -webkit-text-fill-color: #ffffff !important;\n            caret-color: #ffffff !important;\n            -webkit-box-shadow: 0 0 0 1000px #2b2b2b inset !important;\n            box-shadow: 0 0 0 1000px #2b2b2b inset !important;\n        }\n    </style>\n</head>\n<body>\n    <script>\n        (function () {\n            var tema = localStorage.getItem('tema_paguezero') || localStorage.getItem('theme') || 'light';\n            document.body.classList.toggle('dark-mode', tema === 'dark');\n        })();\n    </script>\n\n    <input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n\n    ";
if (User.IsInRole("Estabelecimento")) {
__o+="<div id=\"tourDados\" hidden";
__o+=__attr("data-id",idTexto);
__o+=__attr("data-nome",User.Identity.Name);
__o+=__attr("data-logo",Url.Content("~/img/logo-pague-zero-animado.svg"));
__o+=__attr("data-insights",Url.Action("Index", "Insights"));
__o+=__attr("data-cadastro",Url.Action("Create", "Anuncios"));
__o+=__attr("data-doacao",Url.Action("Index", "Doacao"));
__o+=__attr("data-meus",Url.Action("Index", "Anuncios", {}));
__o+=__attr("data-notas",Url.Action("Index", "Notas"));
__o+=__attr("data-notificacoes",Url.Action("Index", "Notificacoes"));
__o+=__attr("data-ajustes",Url.Action("Ajustes", "Estabelecimentos"));
__o+="></div>";
__o+="\n";
}
__o+="\n\n    ";
__o+=__partial("_TermoAdesao",undefined,ctx);
__o+="\n\n    <script>\n        document.addEventListener('DOMContentLoaded', function () {\n            var claro = document.getElementById('btn-theme-light');\n            var escuro = document.getElementById('btn-theme-dark');\n\n            function aplicar(tema) {\n                document.body.classList.toggle('dark-mode', tema === 'dark');\n                localStorage.setItem('tema_paguezero', tema);\n\n                if (claro && escuro) {\n                    claro.classList.toggle('ativo', tema !== 'dark');\n                    escuro.classList.toggle('ativo', tema === 'dark');\n                }\n            }\n\n            aplicar(localStorage.getItem('tema_paguezero') || localStorage.getItem('theme') || 'light');\n\n            if (claro && escuro) {\n                claro.addEventListener('click', function () {\n                    aplicar('light');\n                });\n\n                escuro.addEventListener('click', function () {\n                    aplicar('dark');\n                });\n            }\n        });\n    </script>\n\n    <div id=\"painel\" class=\"pz-painel\" data-lado=\"esquerda\">\n        <div class=\"pz-coluna-menu\">\n            <aside class=\"pz-menu bg-white border rounded-4 shadow-sm\">\n\n                <div class=\"pz-perfil d-flex align-items-center justify-content-between gap-2\">\n                    <div class=\"pz-perfil-info d-flex align-items-center gap-2\" style=\"min-width:0;\">\n                        ";
if (!string.IsNullOrEmpty(fotoCaminho)) {
__o+="<img";
__o+=__attr("src",Url.Content(fotoCaminho));
__o+=" alt=\"\" class=\"pz-foto-menu flex-shrink-0\" />";
__o+="\n";
}
__o+="\n                        <div class=\"pz-nome\">\n                            <div class=\"pz-nome-texto\">";
__o+=__esc(User.Identity.Name);
__o+="</div>\n                        </div>\n                    </div>\n                    <a class=\"pz-sair d-flex align-items-center gap-1 text-danger text-decoration-none small fw-semibold\" data-confirmar data-confirmar-titulo=\"Sair da conta?\" data-confirmar-texto=\"Deseja realmente sair?\" data-confirmar-botao=\"Sair\" href=\"";
__o+=__esc(Url.Action("Logout","Estabelecimentos",{}));
__o+="\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path fill-rule=\"evenodd\" d=\"M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z\" />\n                            <path fill-rule=\"evenodd\" d=\"M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z\" />\n                        </svg>\n                        <span class=\"pz-texto\">Sair</span>\n                    </a>\n                </div>\n\n                <hr class=\"pz-linha-retrato\" />\n\n                <div class=\"pz-busca-campo\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n                        <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n                    </svg>\n                    <input type=\"search\" id=\"buscaMenu\" class=\"form-control form-control-sm\" placeholder=\"Buscar em todas as abas\" autocomplete=\"off\" />\n                </div>\n\n                <button type=\"button\" id=\"botaoBuscaMenu\" class=\"pz-busca-icone\" aria-label=\"Pesquisar\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n                    </svg>\n                </button>\n\n                <hr class=\"pz-linha-retrato\" />\n\n                <nav class=\"nav nav-pills flex-column\" style=\"--bs-nav-pills-link-active-bg:#03A057;\">\n                    <a";
__o+=__attr("class",Link(ehAjustes));
__o+=" href=\"";
__o+=__esc(Url.Action("Ajustes","Estabelecimentos",{}));
__o+="\">\n                        ";
__o+=__esc(Icone("icones-dashboard/ajustes.svg", ehAjustes));
__o+=" <span class=\"pz-texto\">Ajustes</span>\n                    </a>\n                    <a";
__o+=__attr("class",Link(ehNotificacoes));
__o+=" href=\"";
__o+=__esc(Url.Action("Index","Notificacoes",{}));
__o+="\">\n                        ";
__o+=__esc(Icone("icones-dashboard/notificacoes.svg", ehNotificacoes));
__o+=" <span class=\"pz-texto\">Notificações</span>\n                    </a>\n                    <hr class=\"my-2\" />\n                    <a";
__o+=__attr("class",Link(ehInsights));
__o+=" href=\"";
__o+=__esc(Url.Action("Index","Insights",{}));
__o+="\">\n                        ";
__o+=__esc(Icone("icones-dashboard/insights.svg", ehInsights));
__o+=" <span class=\"pz-texto\">Início</span>\n                    </a>\n                    <a";
__o+=__attr("class",Link(ehCadastro));
__o+=" href=\"";
__o+=__esc(Url.Action("Create","Anuncios",{}));
__o+="\">\n                        ";
__o+=__esc(Icone("icones-dashboard/cadastro.svg", ehCadastro));
__o+=" <span class=\"pz-texto\">Cadastro</span>\n                    </a>\n                    <a";
__o+=__attr("class",Link(ehDoacao));
__o+=" href=\"";
__o+=__esc(Url.Action("Index","Doacao",{}));
__o+="\">\n                        ";
__o+=__esc(Icone("icones-dashboard/doacao.svg", ehDoacao));
__o+=" <span class=\"pz-texto\">Doação</span>\n                    </a>\n                    <a";
__o+=__attr("class",Link(ehMeus));
__o+=" href=\"";
__o+=__esc(Url.Action("Index","Anuncios",{}));
__o+="\">\n                        ";
__o+=__esc(Icone("icones-dashboard/meus-anuncios.svg", ehMeus));
__o+=" <span class=\"pz-texto\">Meus anúncios</span>\n                    </a>\n                </nav>\n\n                <div class=\"";
__o+="card-anotacao "+__esc(ehNotas ? "pz-notas-aberta" : "");
__o+="\">\n                    <div class=\"pz-notas-cabecalho\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325\" />\n                        </svg>\n                        <span class=\"anotacao-titulo\">Notas</span>\n                    </div>\n\n                    ";
if (!ehNotas) {
__o+="<button type=\"button\" class=\"anotacao-lista\" id=\"notaMenuLista\" aria-label=\"Lista de notas\">\n                            <span class=\"pz-icone-lista\"></span>\n                        </button>";
__o+="\n";
__o+="<a class=\"anotacao-expandir\" aria-label=\"Abrir a aba de notas\" href=\"";
__o+=__esc(Url.Action("Index","Notas",{}));
__o+="\">\n                            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                                <path d=\"M5.828 10.172a.5.5 0 0 0-.707 0l-4.096 4.096V11.5a.5.5 0 0 0-1 0v3.975a.5.5 0 0 0 .5.5H4.5a.5.5 0 0 0 0-1H1.732l4.096-4.096a.5.5 0 0 0 0-.707m4.344-4.344a.5.5 0 0 0 .707 0l4.096-4.096V4.5a.5.5 0 1 0 1 0V.525a.5.5 0 0 0-.5-.5H11.5a.5.5 0 0 0 0 1h2.768l-4.096 4.096a.5.5 0 0 0 0 .707\" />\n                            </svg>\n                        </a>";
__o+="\n";
}
__o+="\n\n                    <textarea class=\"anotacao-campo\" id=\"notaMenuCampo\"></textarea>\n\n                    <div class=\"pz-notas-itens\" id=\"notaMenuItens\" hidden></div>\n\n                    <div class=\"pz-notas-aviso\">\n                        <img src=\"";
__o+=__esc(BASE)+"img/ico/icones-animados/icones-abas/notas.svg";
__o+="\" alt=\"\" width=\"72\" height=\"56\" />\n                        <p>Faça anotações privadas e individuais</p>\n                    </div>\n                </div>\n\n                <hr class=\"pz-linha-retrato\" />\n\n                <a class=\"";
__o+="pz-botao-notas "+__esc(ehNotas ? "ativo" : "");
__o+="\" aria-label=\"Notas\" href=\"";
__o+=__esc(Url.Action("Index","Notas",{}));
__o+="\">\n                    ";
__o+=__esc(Icone("icones-abas/notas.svg", ehNotas));
__o+=" <span class=\"pz-texto\">Notas</span>\n                </a>\n\n            </aside>\n        </div>\n\n        <main class=\"pz-conteudo-painel flex-grow-1 bg-light rounded-4 shadow-sm p-4\" style=\"min-width:0;\">\n            <section id=\"abaBusca\" class=\"pz-aba-busca\" hidden>\n                <h4 class=\"mb-3\">Resultados da pesquisa</h4>\n\n                ";
for (const d of destinos) {
__o+="<a class=\"pz-resultado\"";
__o+=__attr("href",d.Url);
__o+=" data-busca=\"";
__o+=__esc(d.Titulo)+" "+__esc(d.Texto)+" "+__esc(d.Busca);
__o+="\" hidden>\n                        <img";
__o+=__attr("src",Url.Content("~/img/ico/icones-animados/" + d.Icone));
__o+=" alt=\"\" width=\"36\" height=\"36\" />\n                        <span>\n                            <strong>";
__o+=__esc(d.Titulo);
__o+="</strong>\n                            <small>";
__o+=__esc(d.Texto);
__o+="</small>\n                        </span>\n                    </a>";
__o+="\n";
}
__o+="\n\n                <p id=\"semResultado\" class=\"pz-sem-resultado\" hidden>Nenhuma opção encontrada.</p>\n            </section>\n\n            <div id=\"conteudoPagina\">\n                ";
__o+=(RenderBody());
__o+="\n            </div>\n        </main>\n\n        <div class=\"pz-barra-inferior\" id=\"barraInferior\">\n            <input type=\"search\" id=\"campoBuscaInferior\" class=\"pz-campo-busca\" placeholder=\"Buscar em todas as abas\" autocomplete=\"off\" />\n\n            <button type=\"button\" id=\"botaoFecharBusca\" class=\"pz-botao-barra pz-fechar-busca\" aria-label=\"Fechar pesquisa\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path d=\"M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708\" />\n                </svg>\n            </button>\n\n            <button type=\"button\" id=\"botaoBusca\" class=\"pz-botao-barra pz-botao-busca-barra\" aria-label=\"Pesquisar\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n                </svg>\n            </button>\n\n            <button type=\"button\" id=\"botaoMenu\" class=\"pz-botao-barra pz-botao-menu\" aria-label=\"Mostrar ou ocultar o menu\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path fill-rule=\"evenodd\" d=\"M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5\" />\n                </svg>\n            </button>\n        </div>\n    </div>\n\n    <header class=\"pz-etopo\">\n        <a class=\"";
__o+="pz-etopo-sino "+__esc(ehNotificacoes ? "ativo" : "");
__o+="\" aria-label=\"Notificações\" href=\"";
__o+=__esc(Url.Action("Index","Notificacoes",{}));
__o+="\">\n            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path d=\"M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6\" />\n            </svg>\n        </a>\n        <div class=\"pz-etopo-busca\">\n            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\" aria-hidden=\"true\">\n                <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n            </svg>\n            <input type=\"search\" id=\"buscaTopo\" class=\"pz-etopo-campo\"";
__o+=__attr("data-tela",telaBusca);
__o+=__attr("placeholder",textoBusca);
__o+=" autocomplete=\"off\" enterkeyhint=\"search\" />\n        </div>\n        <a class=\"pz-etopo-sair\" aria-label=\"Sair\" data-confirmar data-confirmar-titulo=\"Sair da conta?\" data-confirmar-texto=\"Deseja realmente sair?\" data-confirmar-botao=\"Sair\" href=\"";
__o+=__esc(Url.Action("Logout","Estabelecimentos",{}));
__o+="\">\n            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path fill-rule=\"evenodd\" d=\"M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z\" />\n                <path fill-rule=\"evenodd\" d=\"M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z\" />\n            </svg>\n        </a>\n    </header>\n\n    <nav class=\"pz-enav\" aria-label=\"Navegação principal\">\n        <a class=\"";
__o+="pz-enav-item "+__esc(ehInsights ? "ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Index","Insights",{}));
__o+="\">\n            <span class=\"pz-enav-caixa\"><span class=\"pz-enav-icone\"";
__o+=__attr("style",IconeNav("nav-inicio.svg"));
__o+="></span></span>\n            <span class=\"pz-enav-rotulo\">Início</span>\n        </a>\n        <a class=\"";
__o+="pz-enav-item "+__esc(ehCadastro ? "ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Create","Anuncios",{}));
__o+="\">\n            <span class=\"pz-enav-caixa\"><span class=\"pz-enav-icone\"";
__o+=__attr("style",IconeNav("nav-cadastro.svg"));
__o+="></span></span>\n            <span class=\"pz-enav-rotulo\">Cadastro</span>\n        </a>\n        <a class=\"";
__o+="pz-enav-item "+__esc(ehDoacao ? "ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Index","Doacao",{}));
__o+="\">\n            <span class=\"pz-enav-caixa\"><span class=\"pz-enav-icone\"";
__o+=__attr("style",IconeNav("nav-doacao.svg"));
__o+="></span></span>\n            <span class=\"pz-enav-rotulo\">Doação</span>\n        </a>\n        <a class=\"";
__o+="pz-enav-item "+__esc(ehMeus ? "ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Index","Anuncios",{}));
__o+="\">\n            <span class=\"pz-enav-caixa\"><span class=\"pz-enav-icone\"";
__o+=__attr("style",IconeNav("nav-anuncios.svg"));
__o+="></span></span>\n            <span class=\"pz-enav-rotulo\">Anúncios</span>\n        </a>\n        <a class=\"";
__o+="pz-enav-item "+__esc(ehAjustes ? "ativo" : "");
__o+="\" href=\"";
__o+=__esc(Url.Action("Ajustes","Estabelecimentos",{}));
__o+="\">\n            <span class=\"pz-enav-caixa\"><span class=\"pz-enav-icone\"";
__o+=__attr("style",IconeNav("nav-ajustes.svg"));
__o+="></span></span>\n            <span class=\"pz-enav-rotulo\">Ajustes</span>\n        </a>\n    </nav>\n\n    <script src=\"";
__o+=__esc(BASE)+"lib/jquery/dist/jquery.min.js";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"lib/bootstrap/dist/js/bootstrap.bundle.min.js";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/site.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/carrinho.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/painel.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/painel-retrato.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/rolagem.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/notas.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/confirmar-limpar.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/avaliacoes.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/denuncias.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/instalar.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/tour.js"+"?v=1";
__o+="\"></script>\n    <script src=\"";
__o+=__esc(BASE)+"js/tema-barra.js"+"?v=1";
__o+="\"></script>\n    ";
__o+=(RenderSection("Scripts"));
__o+="\n</body>\n</html>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_Menu"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var autenticado = User.Identity?.IsAuthenticated ?? false;
var beneficiario = User.IsInRole("Beneficiario");
var consultaPerfil = Context.Request.Query["categoriaEstabelecimento"].ToString();
var perfilAtual = consultaPerfil == "1" || consultaPerfil == "Drogaria" ? "1" : "0";
function IconeNav(arquivo) { return "--pz-icone:url('" + Url.Content("~/img/ico/icones-estaticos/icones-abas/" + arquivo) + "')"; }

__o+="\n\n<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/menu-retrato.css"+"?v=1";
__o+="\" />\n\n<header class=\"pz-topo\">\n    <div class=\"pz-marca\">\n        <button type=\"button\" class=\"pz-logo\" id=\"btnLogo\" aria-label=\"Início\"";
__o+=__attr("data-inicio",Url.Content("~/"));
__o+=">\n            <img src=\"";
__o+=__esc(BASE)+"img/logo-pague-zero-animado.svg";
__o+="\" alt=\"Logo Pague Zero\" />\n            <span>Pague Zero</span>\n        </button>\n    </div>\n\n    <div class=\"pz-pilula pz-topo-busca\">\n        <input type=\"text\" class=\"pz-busca-topo\" placeholder=\"Buscar produtos e lojas\" maxlength=\"80\" autocomplete=\"off\" enterkeyhint=\"search\" />\n        <button type=\"button\" class=\"pz-busca-topo-botao\" aria-label=\"Pesquisar\">\n            <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n            </svg>\n        </button>\n    </div>\n\n    ";
if (beneficiario) {
__o+="<div class=\"pz-pilula pz-topo-filtros\" role=\"group\" aria-label=\"Filtros\">\n            <button type=\"button\" class=\"pz-filtro-opcao ativo\" data-filtro=\"\">Todos</button>\n            <button type=\"button\" class=\"pz-filtro-opcao\" data-filtro=\"0\">Mercados</button>\n            <button type=\"button\" class=\"pz-filtro-opcao\" data-filtro=\"1\">Drogarias</button>\n        </div>";
__o+="\n";
__o+="<button type=\"button\" class=\"pz-pilula pz-topo-sino\" aria-label=\"Notificações\">\n            <span class=\"pz-nav-icone\"";
__o+=__attr("style",IconeNav("nav-notificacoes.svg"));
__o+="></span>\n            <svg class=\"pz-sino-filtro\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path d=\"M1.5 1.5A.5.5 0 0 1 2 1h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.128.334L10 8.692V13.5a.5.5 0 0 1-.342.474l-3 1A.5.5 0 0 1 6 14.5V8.692L1.628 3.834A.5.5 0 0 1 1.5 3.5zm1 .5v1.308l4.372 4.858A.5.5 0 0 1 7 8.5v5.306l2-.666V8.5a.5.5 0 0 1 .128-.334L13.5 3.308V2z\" />\n            </svg>\n            <svg class=\"pz-sino-fechar\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\" />\n            </svg>\n            <span class=\"pz-selo d-none\"></span>\n        </button>";
__o+="\n";
}
__o+="\n\n    <div class=\"pz-pilula pz-pilula-central\">\n        <div class=\"pz-barra pz-barra-normal\">\n            ";
if (beneficiario) {
__o+="<button type=\"button\" class=\"pz-circulo\" id=\"btnCarrinho\" aria-label=\"Carrinho\">\n                    <svg class=\"pz-icone-carrinho\" xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l1.313 7h8.17l1.313-7zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2\" />\n                    </svg>\n                    <svg class=\"pz-icone-x\" xmlns=\"http://www.w3.org/2000/svg\" width=\"20\" height=\"20\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z\" />\n                    </svg>\n                </button>";
__o+="\n";
}
__o+="\n\n            <div class=\"pz-toggle\">\n                <input type=\"radio\" name=\"filtroPerfil\" value=\"0\" id=\"filtro_mercado\" class=\"pz-radio pz-radio-mercado\"";
__o+=__attr("checked",perfilAtual == "0");
__o+=" />\n                <label for=\"filtro_mercado\" class=\"pz-label\">Mercados</label>\n                <input type=\"radio\" name=\"filtroPerfil\" value=\"1\" id=\"filtro_drogaria\" class=\"pz-radio pz-radio-drogaria\"";
__o+=__attr("checked",perfilAtual == "1");
__o+=" />\n                <label for=\"filtro_drogaria\" class=\"pz-label\">Drogarias</label>\n            </div>\n\n            ";
if (beneficiario) {
__o+="<div class=\"menu-carrinho\" id=\"menuCarrinho\">\n                    <span class=\"menu-indicador\"></span>\n                    <button type=\"button\" class=\"menu-opcao ativo\" data-tela=\"carrinho\">Carrinho</button>\n                    <button type=\"button\" class=\"menu-opcao\" data-tela=\"historico\">Doações</button>\n                </div>";
__o+="\n";
}
__o+="\n\n            <button type=\"button\" class=\"pz-circulo pz-lupa\" aria-label=\"Pesquisar\">\n                <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                    <path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\" />\n                </svg>\n            </button>\n        </div>\n\n        ";
__o+=__partial("_BarraBusca",undefined,ctx);
__o+="\n\n        ";
if (beneficiario) {
__o+="<div class=\"pz-painel pz-painel-carrinho\">\n                <div class=\"pz-painel-interno\">\n                    <div id=\"carrinhoConteudo\" class=\"pz-carrinho-corpo\"></div>\n                </div>\n            </div>";
__o+="\n";
}
__o+="\n    </div>\n\n    <div class=\"";
__o+="pz-usuario "+__esc(beneficiario ? "" : "pz-usuario-simples")+" "+__esc(autenticado ? "" : "pz-usuario-login");
__o+="\">\n        <div class=\"pz-barra pz-barra-usuario\">\n            ";
if (beneficiario) {
__o+="<span class=\"pz-titulo pz-titulo-perfil\">Meu perfil</span>";
__o+="\n";
__o+="<span class=\"pz-titulo pz-titulo-notificacoes\">Notificações</span>";
__o+="\n";
__o+="<button type=\"button\" class=\"pz-limpar\">Limpar</button>";
__o+="\n";
__o+="<div class=\"pz-grupo-icones\">\n                    <button type=\"button\" class=\"pz-icone pz-sino\" aria-label=\"Notificações\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6\" />\n                        </svg>\n                        <span class=\"pz-selo d-none\"></span>\n                    </button>\n                    <a class=\"pz-icone pz-abrir-perfil\" aria-label=\"Perfil\" href=\"";
__o+=__esc(Url.Action("Index","Perfil",{}));
__o+="\">\n                        <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                            <path d=\"M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z\" />\n                        </svg>\n                    </a>\n                </div>";
__o+="\n";
}
else if (autenticado) {
__o+="<a class=\"pz-icone pz-sair\" aria-label=\"Sair\" data-confirmar data-confirmar-titulo=\"Sair da conta?\" data-confirmar-texto=\"Deseja realmente sair?\" data-confirmar-botao=\"Sair\" href=\"";
__o+=__esc(Url.Action("Sair","Conta",{}));
__o+="\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path fill-rule=\"evenodd\" d=\"M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z\" />\n                        <path fill-rule=\"evenodd\" d=\"M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z\" />\n                    </svg>\n                </a>";
__o+="\n";
}
else {
__o+="<button type=\"button\" class=\"pz-icone pz-abrir-acesso\" aria-label=\"Entrar\">\n                    <span class=\"pz-texto-login\">Login</span>\n                </button>";
__o+="\n";
}
__o+="\n        </div>\n\n        ";
if (beneficiario) {
__o+=__partial("_PainelNotificacoes",undefined,ctx);
__o+="\n";
__o+=__partial("_PainelPerfil",undefined,ctx);
__o+="\n";
__o+="<div class=\"pz-sair-rodape\">\n                <button type=\"button\" class=\"pz-baixar\" data-instalar>\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path d=\"M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5\" />\n                        <path d=\"M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z\" />\n                    </svg>\n                    Baixar Pague Zero\n                </button>\n                <a data-confirmar data-confirmar-titulo=\"Sair da conta?\" data-confirmar-texto=\"Deseja realmente sair?\" data-confirmar-botao=\"Sair\" href=\"";
__o+=__esc(Url.Action("Sair","Conta",{}));
__o+="\">\n                    <svg xmlns=\"http://www.w3.org/2000/svg\" width=\"18\" height=\"18\" fill=\"currentColor\" viewBox=\"0 0 16 16\">\n                        <path fill-rule=\"evenodd\" d=\"M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z\" />\n                        <path fill-rule=\"evenodd\" d=\"M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z\" />\n                    </svg>\n                    Sair\n                </a>\n            </div>";
__o+="\n";
}
else if (!autenticado) {
__o+=__partial("_PainelAcesso",undefined,ctx);
__o+="\n";
}
__o+="\n    </div>\n</header>\n\n<nav class=\"";
__o+="pz-pilula pz-nav "+__esc(beneficiario ? "" : "pz-nav-compacto");
__o+="\" aria-label=\"Navegação principal\">\n    <button type=\"button\" class=\"pz-nav-item\" data-nav=\"inicio\">\n        <span class=\"pz-nav-caixa\"><span class=\"pz-nav-icone\"";
__o+=__attr("style",IconeNav("nav-inicio.svg"));
__o+="></span></span>\n        <span class=\"pz-nav-rotulo\">Início</span>\n    </button>\n\n    ";
if (beneficiario) {
__o+="<button type=\"button\" class=\"pz-nav-item\" data-nav=\"carrinho\">\n            <span class=\"pz-nav-caixa\"><span class=\"pz-nav-icone\"";
__o+=__attr("style",IconeNav("nav-carrinho.svg"));
__o+="></span></span>\n            <span class=\"pz-nav-rotulo\">Carrinho</span>\n        </button>";
__o+="\n";
__o+="<button type=\"button\" class=\"pz-nav-item\" data-nav=\"recebidos\">\n            <span class=\"pz-nav-caixa\"><span class=\"pz-nav-icone\"";
__o+=__attr("style",IconeNav("nav-recebidos.svg"));
__o+="></span></span>\n            <span class=\"pz-nav-rotulo\">Recebidos</span>\n        </button>";
__o+="\n";
}
__o+="\n\n    ";
if (beneficiario || !autenticado) {
__o+="<button type=\"button\" class=\"pz-nav-item\" data-nav=\"voce\">\n            <span class=\"pz-nav-caixa\"><span class=\"pz-nav-icone\"";
__o+=__attr("style",IconeNav("nav-voce.svg"));
__o+="></span></span>\n            <span class=\"pz-nav-rotulo\">";
__o+=__esc(autenticado ? "Você" : "Entrar");
__o+="</span>\n        </button>";
__o+="\n";
}
else {
__o+="<a class=\"pz-nav-item\" data-confirmar data-confirmar-titulo=\"Sair da conta?\" data-confirmar-texto=\"Deseja realmente sair?\" data-confirmar-botao=\"Sair\" href=\"";
__o+=__esc(Url.Action("Sair","Conta",{}));
__o+="\">\n            <span class=\"pz-nav-caixa\"><span class=\"pz-nav-icone\"";
__o+=__attr("style",IconeNav("nav-voce.svg"));
__o+="></span></span>\n            <span class=\"pz-nav-rotulo\">Sair</span>\n        </a>";
__o+="\n";
}
__o+="\n</nav>\n\n<script src=\"";
__o+=__esc(BASE)+"js/menu-retrato.js"+"?v=1";
__o+="\"></script>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_Notificacoes"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var ultimoDia = null;
function NomeDia(d) { var dif = Math.round((Hoje() - ParseData(d)) / 86400000); return dif === 0 ? "Hoje" : dif === 1 ? "Ontem" : FormatarData(d); }

__o+="\n\n<style>\n    .pz-lista {\n        gap: 4px;\n    }\n\n    .pz-lista .pz-dia {\n        align-self: center;\n        margin: 10px 0 4px;\n        color: #777777;\n        font-size: 0.75rem;\n        font-weight: 600;\n    }\n\n    .pz-lista .pz-notificacao {\n        display: flex;\n        flex-direction: column;\n        align-self: center;\n        max-width: 90%;\n        padding: 8px 12px 5px;\n        border-radius: 16px;\n        background-color: #ffffff;\n        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);\n        text-align: left;\n    }\n\n    .pz-lista .pz-notificacao-detalhe {\n        align-self: flex-end;\n        margin-top: 2px;\n        font-size: 0.68rem;\n        color: #888888;\n    }\n\n    body.dark-mode .pz-lista .pz-notificacao {\n        background-color: #2b2b2b;\n        box-shadow: none;\n    }\n\n    body.dark-mode .pz-lista .pz-dia {\n        color: #bbbbbb;\n    }\n</style>\n\n<div class=\"pz-lista\"";
__o+=__attr("data-nao-lidas",Model.filter(function (n) { return !n.Visualizada; }).length);
__o+=">\n    ";
for (const notificacao of Model) {
var dia = String(notificacao.DataNotificacao).slice(0, 10);
if (ultimoDia != dia) {
__o+="<div class=\"pz-dia\">";
__o+=__esc(NomeDia(dia));
__o+="</div>";
__o+="\n";
ultimoDia = dia;
}
__o+="<div class=\"";
__o+="pz-notificacao "+__esc(notificacao.Visualizada ? "" : "nao-lida");
__o+="\"";
__o+=__attr("data-destino",notificacao.TipoDestino);
__o+=__attr("data-referencia",notificacao.IdReferencia);
__o+=">\n            <div>";
__o+=__esc(notificacao.Titulo);
__o+="</div>\n            <div class=\"pz-notificacao-detalhe\">";
__o+=__esc(String(notificacao.DataNotificacao).slice(11, 16));
__o+="</div>\n        </div>";
__o+="\n";
}
__o+="\n</div>\n\n";
if (Model.length === 0) {
__o+="<p class=\"pz-vazio\">Nenhuma notificação</p>";
__o+="\n";
}
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_PainelAcesso"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<style>\n    .pz-boasvindas-nome,\n    .pz-boasvindas-titulo,\n    .pz-boasvindas-texto,\n    .pz-boasvindas-botao {\n        font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\n    }\n\n    @media (min-width: 768px) {\n        .pz-usuario.ver-acesso .pz-barra-usuario {\n            height: 44px;\n            padding-top: 2px;\n            padding-bottom: 2px;\n        }\n\n        .pz-acesso-corpo {\n            max-height: calc(100vh - 80px);\n            max-height: calc(100dvh - 80px);\n            padding: 0 8px 10px;\n        }\n\n        .pz-acesso-corpo .pane-conta > div,\n        .pz-acesso-corpo .login-conteudo {\n            padding-top: 0 !important;\n            padding-bottom: 0.5rem !important;\n        }\n\n        .pz-acesso-corpo .text-center.mb-4,\n        .pz-acesso-corpo .text-center.mb-3 {\n            margin-bottom: 0.5rem !important;\n        }\n\n        .pz-acesso-corpo img[alt=\"Logo Pague Zero\"] {\n            width: 32px !important;\n            height: 32px !important;\n        }\n\n        .pz-acesso-corpo h2 {\n            margin: 2px 0 0 !important;\n            font-size: 1.5rem;\n        }\n\n        .pz-acesso-corpo h4 {\n            margin-bottom: 0;\n            font-size: 1.1rem;\n        }\n\n        .pz-acesso-corpo hr {\n            margin: 0.5rem 0;\n        }\n\n        .pz-acesso-corpo form .form-group.mt-3 {\n            margin-top: 0.25rem !important;\n        }\n\n        .pz-acesso-corpo form .BotaoVerde {\n            margin-top: 0.5rem !important;\n        }\n\n        .pz-acesso-corpo form ~ .mt-3 {\n            margin-top: 0.5rem !important;\n        }\n\n        .pz-acesso-corpo .text-center.mt-2.mb-4 {\n            margin-top: 0.25rem !important;\n            margin-bottom: 0.5rem !important;\n        }\n    }\n\n    @media (max-width: 767.98px) {\n        body.pz-acesso-inicial .pz-usuario.aberto.ver-acesso {\n            animation: none;\n        }\n\n        body.pz-acesso-inicial .pz-boasvindas-topo,\n        body.pz-acesso-inicial .pz-boasvindas-topo * {\n            animation: none !important;\n        }\n\n        body.pz-acesso-inicial .pz-boasvindas-base {\n            transform-origin: var(--pz-origem-x, 50%) 100%;\n            animation: pz-surgir 0.18s ease-out;\n        }\n    }\n</style>\n\n<div class=\"pz-painel pz-painel-acesso\">\n    <div class=\"pz-painel-interno\">\n        <div class=\"pz-acesso-corpo\" data-etapa=\"boasvindas\">\n            <div class=\"pz-boasvindas\">\n                <div class=\"pz-boasvindas-topo\">\n                    <img src=\"";
__o+=__esc(BASE)+"img/logo-pague-zero-animado.svg";
__o+="\" alt=\"Pague Zero\" />\n                    <div class=\"pz-boasvindas-nome\">Pague Zero</div>\n                </div>\n                <div class=\"pz-boasvindas-base\">\n                    <h2 class=\"pz-boasvindas-titulo\">Doe antes de vencer, receba sem pagar</h2>\n                    <p class=\"pz-boasvindas-texto\">Crie sua conta ou entre para ajudar a zerar o desperdício.</p>\n                    <button type=\"button\" class=\"pz-boasvindas-botao\" data-abrir-cadastro-inicial>Cadastrar</button>\n                    <button type=\"button\" class=\"pz-boasvindas-botao contorno\" data-abrir-login-inicial>Acessar minha conta</button>\n                </div>\n            </div>\n\n            <button type=\"button\" class=\"pz-acesso-voltar\" data-mostrar-boasvindas>\n                <svg class=\"pz-acesso-seta\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n                    <path d=\"M15 5l-7 7 7 7\" />\n                </svg>\n                Voltar\n            </button>\n\n            <div id=\"vistaLogin\" class=\"w-100\">\n                ";
__o+=__partial("_Acesso",{},ctx);
__o+="\n            </div>\n            <div id=\"vistaCadastro\" class=\"w-100 d-none\">\n                <div class=\"grupo-conta\" data-grupo=\"beneficiario\">\n                    <div class=\"pane-conta\">\n                        ";
__o+=__partial("~/Views/Beneficiarios/Create.cshtml",{},ctx);
__o+="\n                    </div>\n                    <div class=\"text-center mt-2 mb-4\">\n                        <a href=\"#\" class=\"Link_Cinza\" data-trocar-conta=\"estabelecimento\">Sou estabelecimento</a>\n                    </div>\n                </div>\n                <div class=\"grupo-conta d-none\" data-grupo=\"estabelecimento\">\n                    <div class=\"pane-conta\">\n                        ";
__o+=__partial("~/Views/Estabelecimentos/Create.cshtml",{},ctx);
__o+="\n                    </div>\n                    <div class=\"text-center mt-2 mb-4\">\n                        <a href=\"#\" class=\"Link_Cinza\" data-trocar-conta=\"beneficiario\">Sou beneficiário</a>\n                    </div>\n                </div>\n            </div>\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_PainelNotificacoes"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<div class=\"pz-painel pz-painel-notificacoes\">\n    <div class=\"pz-painel-interno\">\n        <div class=\"pz-notif-corpo\"></div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_PainelPerfil"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<div class=\"pz-painel pz-painel-perfil\">\n    <div class=\"pz-painel-interno\">\n        <div class=\"pz-perfil-corpo\"></div>\n\n        <div class=\"pz-ajuste-menu\">\n            <label class=\"form-label d-block fw-semibold mb-2\">Menu</label>\n            <div class=\"d-inline-flex bg-light border p-1 rounded-pill\" role=\"group\" aria-label=\"Posição do menu\">\n                <button type=\"button\" class=\"btn btn-theme-toggle rounded-pill px-4 py-2 fw-medium border-0 bg-transparent\" data-menu-modo=\"flutuante\">Flutuante</button>\n                <button type=\"button\" class=\"btn btn-theme-toggle rounded-pill px-4 py-2 fw-medium border-0 bg-transparent\" data-menu-modo=\"fixo\">Fixo</button>\n            </div>\n        </div>\n\n        <div class=\"pz-painel-rodape\">\n            <a href=\"";
__o+=__esc(Url.Action("Termos","Home",{}));
__o+="\">Termos de uso</a>\n            <span aria-hidden=\"true\" class=\"mx-1\">&bull;</span>\n            <a href=\"";
__o+=__esc(Url.Action("Privacy","Home",{}));
__o+="\">Privacidade</a>\n        </div>\n    </div>\n</div>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_Privacidade"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var controlador = ViewContext.RouteData.Values["controller"];
var mostrarPrazo = User.IsInRole("Estabelecimento") && controlador == "Estabelecimentos";
var prazoMeses = 12;
if (mostrarPrazo) {
var linha = Dados.inatividades.find(function (i) { return i.Tipo == "Estabelecimento" && i.PerfilId == User.Id; });
if (linha != null) {
prazoMeses = linha.PrazoMeses;
}
}
__o+="\n\n<p>O Pague Zero é um projeto acadêmico que conecta estabelecimentos a pessoas que precisam de doações. Esta página explica de forma simples como os dados são tratados.</p>\n\n<h5 class=\"mt-4\">📋 Dados que coletamos</h5>\n<p>No cadastro, guardamos nome, e-mail, senha (protegida por criptografia) e, para estabelecimentos, CNPJ, telefone, endereço e foto. Durante o uso, guardamos carrinhos, doações, avaliações, comentários, notificações e notas.</p>\n\n<h5 class=\"mt-4\">⚙️ Como utilizamos os dados</h5>\n<p>Os dados servem para o funcionamento do sistema: entrar na conta, anunciar produtos, confirmar doações, avaliar estabelecimentos e enviar avisos.</p>\n\n<h5 class=\"mt-4\">🤝 Compartilhamento</h5>\n<p>Os dados do estabelecimento (nome, endereço, telefone e foto) aparecem nos anúncios. Os comentários mostram o nome completo de quem os escreveu. As notas dadas aos estabelecimentos aparecem apenas como contagem por estrela. As notas pessoais de cada estabelecimento são privadas.</p>\n\n<h5 class=\"mt-4\">✅ Seus direitos</h5>\n<p>Você pode editar seus dados, alterar a senha e excluir a conta a qualquer momento. Ao excluir a conta, os dados são apagados.</p>\n\n<h5 class=\"mt-4\">⏳ Exclusão por inatividade</h5>\n<p>Perfis sem uso por 1 ano são excluídos automaticamente, junto com todos os dados. Estabelecimentos podem reduzir esse prazo para 6 ou 3 meses em Ajustes &gt; Privacidade.</p>\n\n";
if (mostrarPrazo) {
__o+="<form method=\"post\" class=\"pz-p-form\" data-habilitar-ao-mudar action=\"";
__o+=__esc(Url.Action("SalvarPrazo","Inatividade",{}));
__o+="\"><input name=\"__RequestVerificationToken\" type=\"hidden\" value=\"demo\" />\n        <div class=\"pz-a-grupo-opcoes\">\n            <label class=\"pz-a-radio\">\n                <input type=\"radio\" name=\"meses\" value=\"3\"";
__o+=__attr("checked",prazoMeses == 3);
__o+=" />\n                Excluir após 3 meses de inatividade\n            </label>\n            <label class=\"pz-a-radio\">\n                <input type=\"radio\" name=\"meses\" value=\"6\"";
__o+=__attr("checked",prazoMeses == 6);
__o+=" />\n                Excluir após 6 meses de inatividade\n            </label>\n            <label class=\"pz-a-radio\">\n                <input type=\"radio\" name=\"meses\" value=\"12\"";
__o+=__attr("checked",prazoMeses != 3 && prazoMeses != 6);
__o+=" />\n                Excluir após 1 ano de inatividade (padrão)\n            </label>\n        </div>\n\n        <div class=\"pz-a-botoes\">\n            <button type=\"submit\" class=\"btn btn-success BotaoVerde\" data-salvar disabled>Salvar</button>\n        </div>\n    </form>";
__o+="\n";
}
__o+="\n\n<h5 class=\"mt-4\">📞 Contato</h5>\n<p>Dúvidas: suporte@paguezero.com | (31) 98765-4321.</p>";
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_TermoAdesao"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
var termoPendente = false;
var mestrePendente = false;
if (User.IsInRole("Estabelecimento")) {
var dados = Dados.estabelecimentos.find(function (e) { return e.Id == User.Id; });
if (dados != null) {
termoPendente = dados.TermoAceitoVersao != TermoAdesao.Versao;
mestrePendente = !dados.CodigoMestreDefinido;
}
}
__o+="\n\n";
__o+=__partial("_AvisoInatividade",undefined,ctx);
__o+="\n\n";
if (termoPendente || mestrePendente) {
__o+="<link rel=\"stylesheet\" href=\"";
__o+=__esc(BASE)+"css/denuncias.css"+"?v=1";
__o+="\" />";
__o+="\n";
}
__o+="\n\n";
if (mestrePendente) {
__o+="<div id=\"codigoMestre\" class=\"pz-termo-fundo\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"mestreTitulo\">\n        <div class=\"pz-termo-caixa\">\n            <h4 id=\"mestreTitulo\">Código mestre</h4>\n\n            <div id=\"mestrePasso1\">\n                <p class=\"pz-mestre-texto\">Você pode exigir um código mestre, além da senha atual, para excluir este estabelecimento.</p>\n                <p class=\"pz-mestre-aviso\">O código é único e não poderá ser trocado depois. Se você ativar essa opção, não será possível excluir a conta sem ele.</p>\n\n                <div class=\"pz-termo-botoes\">\n                    <button type=\"button\" id=\"mestreDispensar\" class=\"pz-termo-baixar\">Não usar código mestre</button>\n                    <button type=\"button\" id=\"mestreExigir\" class=\"pz-termo-aceitar\">Exigir código mestre</button>\n                </div>\n            </div>\n\n            <div id=\"mestrePasso2\" hidden>\n                <p class=\"pz-mestre-texto\">Este é o seu código mestre. Guarde-o em um lugar seguro.</p>\n                <div id=\"mestreCodigo\" class=\"pz-mestre-codigo\"></div>\n\n                <div class=\"pz-termo-botoes\">\n                    <button type=\"button\" id=\"mestreCopiar\" class=\"pz-termo-baixar\">Copiar</button>\n                    <button type=\"button\" id=\"mestreMostrar\" class=\"pz-termo-baixar\">Mostrar tudo</button>\n                </div>\n\n                <p class=\"pz-mestre-aviso\">Ele é único, não poderá ser trocado e, sem ele, não é possível excluir a conta. Copie ou mostre o código para continuar.</p>\n\n                <div class=\"pz-termo-botoes\">\n                    <button type=\"button\" id=\"mestreProximo\" class=\"pz-termo-aceitar\" disabled>Próximo</button>\n                </div>\n            </div>\n        </div>\n    </div>";
__o+="\n";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/codigo-mestre.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
}
__o+="\n\n";
if (termoPendente) {
__o+="<div id=\"termoAdesao\" class=\"pz-termo-fundo\"";
__o+=__attr("style",mestrePendente ? "display:none" : "");
__o+=" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"termoTitulo\">\n        <div class=\"pz-termo-caixa\">\n            <h4 id=\"termoTitulo\">Termo de Adesão</h4>\n            <p class=\"pz-termo-data\">Última atualização: ";
__o+=__esc(FormatarData(TermoAdesao.Versao));
__o+="</p>\n\n            <div class=\"pz-termo-texto\">";
__o+=__esc(HtmlString(TERMO_TEXTO));
__o+="</div>\n\n            <div class=\"pz-termo-botoes\">\n                <a class=\"pz-termo-baixar\" href=\"";
__o+=__esc(Url.Action("Baixar","Termo",{}));
__o+="\">Baixar termo</a>\n                <button type=\"button\" id=\"termoAceitar\" class=\"pz-termo-aceitar\">Eu aceito</button>\n            </div>\n        </div>\n    </div>";
__o+="\n";
__o+="<script src=\"";
__o+=__esc(BASE)+"js/termo.js"+"?v=1";
__o+="\"></script>";
__o+="\n";
}
return {html:__o,layout:Layout,secoes};
};
Views["Shared/_ValidationScriptsPartial"]=function(Model,ctx){
const {ViewData,ViewBag,User,Context,Url,Dados,Antiforgery,Component,ViewContext,RenderBody,RenderSection,ModelState,TempData}=ctx;
const secoes={};let Layout;let __o="";
const ModeloTipo="";
__o+="<script src=\"";
__o+=__esc(BASE)+"lib/jquery-validation/dist/jquery.validate.min.js";
__o+="\"></script>\n<script src=\"";
__o+=__esc(BASE)+"lib/jquery-validation-unobtrusive/dist/jquery.validate.unobtrusive.min.js";
__o+="\"></script>\n";
return {html:__o,layout:Layout,secoes};
};
